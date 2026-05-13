import { createContext, useContext, useCallback, useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import { calculateTaskXP, getCurrentLevel, calculateStreak, checkBadges } from '../utils/gamification';
import { XP_REWARDS } from '../utils/constants';
import { useAuth } from './AuthContext';

const TaskContext = createContext();

export function useTaskContext() {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTaskContext deve ser usado dentro de TaskProvider');
  return context;
}

export function TaskProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id;

  const [tasks, setTasks] = useState([]);
  const [gamification, setGamification] = useState({
    totalXP: 0,
    streak: 0,
    badges: [],
    completionDates: [],
    totalCompleted: 0,
  });

  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('todas');
  const [newBadge, setNewBadge] = useState(null);
  const [levelUp, setLevelUp] = useState(null);
  const [xpGained, setXpGained] = useState(null);

  useEffect(() => {
    if (!userId) return;

    async function loadData() {
      try {
        const { data: tasksData, error: tasksError } = await supabase
          .from('tasks')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });

        if (tasksError) throw tasksError;

        const formattedTasks = tasksData.map(t => ({
          id: t.id,
          title: t.title,
          category: t.category,
          priority: t.priority,
          dueDate: t.due_date,
          completed: t.completed,
          createdAt: t.created_at,
          completedAt: t.completed_at,
        }));

        setTasks(formattedTasks);

        const { data: gamifData, error: gamifError } = await supabase
          .from('gamification')
          .select('*')
          .eq('user_id', userId)
          .single();

        if (gamifError && gamifError.code !== 'PGRST116') throw gamifError;

        if (gamifData) {
          const formattedGamif = {
            totalXP: gamifData.total_xp,
            streak: gamifData.streak,
            badges: gamifData.badges,
            completionDates: gamifData.completion_dates,
            totalCompleted: gamifData.total_completed,
          };

          const currentStreak = calculateStreak(formattedGamif.completionDates);
          if (currentStreak !== formattedGamif.streak) {
            formattedGamif.streak = currentStreak;
            await saveGamification(formattedGamif);
          }

          setGamification(formattedGamif);
        } else {
          const initial = {
            totalXP: 0,
            streak: 0,
            badges: [],
            completionDates: [],
            totalCompleted: 0,
          };
          setGamification(initial);
          await saveGamification(initial);
        }
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [userId]);

  const saveGamification = async (newData) => {
    if (!userId) return;
    try {
      const { data: existing } = await supabase
        .from('gamification')
        .select('id')
        .eq('user_id', userId)
        .single();

      if (existing) {
        await supabase
          .from('gamification')
          .update({
            total_xp: newData.totalXP,
            streak: newData.streak,
            badges: newData.badges,
            completion_dates: newData.completionDates,
            total_completed: newData.totalCompleted,
            updated_at: new Date().toISOString(),
          })
          .eq('user_id', userId);
      } else {
        await supabase
          .from('gamification')
          .insert({
            id: crypto.randomUUID(),
            user_id: userId,
            total_xp: newData.totalXP,
            streak: newData.streak,
            badges: newData.badges,
            completion_dates: newData.completionDates,
            total_completed: newData.totalCompleted,
          });
      }
    } catch (error) {
      console.error('Erro ao salvar gamificação:', error);
    }
  };

  const addTask = useCallback(async (taskData) => {
    if (!userId) return;
    const newTask = {
      id: crypto.randomUUID(),
      user_id: userId,
      title: taskData.title,
      category: taskData.category,
      priority: taskData.priority,
      due_date: taskData.dueDate,
      completed: false,
      created_at: new Date().toISOString(),
      completed_at: null,
    };

    try {
      const { error } = await supabase.from('tasks').insert(newTask);
      if (error) throw error;

      const localTask = {
        ...taskData,
        id: newTask.id,
        dueDate: taskData.dueDate,
        completed: false,
        createdAt: newTask.created_at,
        completedAt: null,
      };

      setTasks(prev => [localTask, ...prev]);

      const updatedTasks = [localTask, ...tasks];
      const { earned, newBadges } = checkBadges(updatedTasks, gamification);
      if (newBadges.length > 0) {
        const bonusXP = newBadges.length * XP_REWARDS.badge_earned;
        const updatedGamif = {
          ...gamification,
          badges: earned,
          totalXP: gamification.totalXP + bonusXP,
        };
        setGamification(updatedGamif);
        await saveGamification(updatedGamif);

        setNewBadge(newBadges[0]);
        setXpGained(bonusXP);
        setTimeout(() => setXpGained(null), 2500);
      }
    } catch (error) {
      console.error('Erro ao adicionar tarefa:', error);
    }
  }, [userId, tasks, gamification]);

  const toggleTask = useCallback(async (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const newCompletedStatus = !task.completed;
    const completedAt = newCompletedStatus ? new Date().toISOString() : null;

    try {
      const { error } = await supabase
        .from('tasks')
        .update({ completed: newCompletedStatus, completed_at: completedAt })
        .eq('id', taskId);

      if (error) throw error;

      const updatedTasks = tasks.map(t =>
        t.id === taskId ? { ...t, completed: newCompletedStatus, completedAt } : t
      );
      setTasks(updatedTasks);

      if (newCompletedStatus) {
        const xp = calculateTaskXP(task);
        const today = new Date().toISOString().split('T')[0];
        const oldLevel = getCurrentLevel(gamification.totalXP);

        const newCompletionDates = [...gamification.completionDates, today];
        const newStreak = calculateStreak(newCompletionDates);
        let totalNewXP = xp;

        if (newStreak === 3 && gamification.streak < 3) totalNewXP += XP_REWARDS.streak_3;
        if (newStreak === 7 && gamification.streak < 7) totalNewXP += XP_REWARDS.streak_7;

        const newTotalXP = gamification.totalXP + totalNewXP;
        const newLevel = getCurrentLevel(newTotalXP);

        const { earned, newBadges } = checkBadges(updatedTasks, {
          ...gamification,
          streak: newStreak,
          totalXP: newTotalXP,
        });

        if (newBadges.length > 0) {
          totalNewXP += newBadges.length * XP_REWARDS.badge_earned;
          setTimeout(() => setNewBadge(newBadges[0]), 800);
        }

        const updatedGamif = {
          ...gamification,
          totalXP: gamification.totalXP + totalNewXP,
          streak: newStreak,
          completionDates: newCompletionDates,
          totalCompleted: gamification.totalCompleted + 1,
          badges: earned,
        };

        setGamification(updatedGamif);
        await saveGamification(updatedGamif);

        setXpGained(totalNewXP);
        setTimeout(() => setXpGained(null), 2500);

        if (newLevel.level > oldLevel.level) {
          setTimeout(() => setLevelUp(newLevel), 400);
        }
      } else {
        const xp = calculateTaskXP(task);
        const updatedGamif = {
          ...gamification,
          totalXP: Math.max(0, gamification.totalXP - xp),
          totalCompleted: Math.max(0, gamification.totalCompleted - 1),
        };
        setGamification(updatedGamif);
        await saveGamification(updatedGamif);
      }
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error);
    }
  }, [tasks, gamification]);

  const deleteTask = useCallback(async (taskId) => {
    try {
      const { error } = await supabase.from('tasks').delete().eq('id', taskId);
      if (error) throw error;
      setTasks(prev => prev.filter(t => t.id !== taskId));
    } catch (error) {
      console.error('Erro ao excluir tarefa:', error);
    }
  }, []);

  const resetProgress = useCallback(async () => {
    const initialGamif = {
      totalXP: 0,
      streak: 0,
      badges: [],
      completionDates: [],
      totalCompleted: 0,
    };

    try {
      await saveGamification(initialGamif);
      setGamification(initialGamif);
    } catch (error) {
      console.error('Erro ao resetar progresso:', error);
    }
  }, [userId]);

  const filteredTasks = tasks.filter(task => {
    if (filter === 'pendentes') return !task.completed;
    if (filter === 'concluidas') return task.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const progressPercentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const value = {
    tasks,
    filteredTasks,
    gamification,
    filter,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    completedCount,
    totalCount,
    progressPercentage,
    newBadge,
    setNewBadge,
    levelUp,
    setLevelUp,
    xpGained,
    loading,
    resetProgress,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}
