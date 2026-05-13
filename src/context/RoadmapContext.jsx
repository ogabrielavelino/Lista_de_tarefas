import { createContext, useContext, useCallback, useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import { useAuth } from './AuthContext';

const RoadmapContext = createContext();

export function useRoadmapContext() {
  const context = useContext(RoadmapContext);
  if (!context) throw new Error('useRoadmapContext deve ser usado dentro de RoadmapProvider');
  return context;
}

export function RoadmapProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id;

  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    loadRoadmaps();
  }, [userId]);

  async function loadRoadmaps() {
    try {
      const { data: roadmapsData, error: roadmapsError } = await supabase
        .from('roadmaps')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (roadmapsError) throw roadmapsError;

      const roadmapIds = roadmapsData?.map(r => r.id) || [];
      let stepsData = [];
      if (roadmapIds.length > 0) {
        const { data, error: stepsError } = await supabase
          .from('roadmap_steps')
          .select('*')
          .in('roadmap_id', roadmapIds)
          .order('order', { ascending: true });

        if (stepsError) throw stepsError;
        stepsData = data || [];
      }

      const stepsByRoadmap = {};
      stepsData.forEach(step => {
        if (!stepsByRoadmap[step.roadmap_id]) stepsByRoadmap[step.roadmap_id] = [];
        stepsByRoadmap[step.roadmap_id].push({
          id: step.id,
          roadmapId: step.roadmap_id,
          title: step.title,
          description: step.description,
          order: step.order,
          completed: step.completed,
          completedAt: step.completed_at,
          createdAt: step.created_at,
        });
      });

      const formatted = roadmapsData?.map(r => ({
        id: r.id,
        title: r.title,
        description: r.description,
        createdAt: r.created_at,
        updatedAt: r.updated_at,
        steps: stepsByRoadmap[r.id] || [],
      })) || [];

      setRoadmaps(formatted);
    } catch (error) {
      console.error('Erro ao carregar roadmaps:', error);
    } finally {
      setLoading(false);
    }
  }

  const addRoadmap = useCallback(async ({ title, description }) => {
    if (!userId) return;
    const newRoadmap = {
      id: crypto.randomUUID(),
      user_id: userId,
      title,
      description: description || '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    try {
      const { error } = await supabase.from('roadmaps').insert(newRoadmap);
      if (error) throw error;

      setRoadmaps(prev => [{
        id: newRoadmap.id,
        title,
        description: description || '',
        createdAt: newRoadmap.created_at,
        updatedAt: newRoadmap.updated_at,
        steps: [],
      }, ...prev]);
    } catch (error) {
      console.error('Erro ao criar roadmap:', error);
    }
  }, [userId]);

  const deleteRoadmap = useCallback(async (roadmapId) => {
    try {
      const { error: stepsError } = await supabase
        .from('roadmap_steps')
        .delete()
        .eq('roadmap_id', roadmapId);
      if (stepsError) throw stepsError;

      const { error } = await supabase
        .from('roadmaps')
        .delete()
        .eq('id', roadmapId);
      if (error) throw error;

      setRoadmaps(prev => prev.filter(r => r.id !== roadmapId));
    } catch (error) {
      console.error('Erro ao excluir roadmap:', error);
    }
  }, []);

  const addStep = useCallback(async (roadmapId, { title, description }) => {
    const roadmap = roadmaps.find(r => r.id === roadmapId);
    const nextOrder = roadmap ? roadmap.steps.length : 0;

    const newStep = {
      id: crypto.randomUUID(),
      roadmap_id: roadmapId,
      title,
      description: description || '',
      order: nextOrder,
      completed: false,
      completed_at: null,
      created_at: new Date().toISOString(),
    };

    try {
      const { error } = await supabase.from('roadmap_steps').insert(newStep);
      if (error) throw error;

      await supabase
        .from('roadmaps')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', roadmapId);

      setRoadmaps(prev => prev.map(r =>
        r.id === roadmapId
          ? {
              ...r,
              updatedAt: new Date().toISOString(),
              steps: [...r.steps, {
                id: newStep.id,
                roadmapId,
                title,
                description: description || '',
                order: nextOrder,
                completed: false,
                completedAt: null,
                createdAt: newStep.created_at,
              }],
            }
          : r
      ));
    } catch (error) {
      console.error('Erro ao adicionar passo:', error);
    }
  }, [roadmaps]);

  const deleteStep = useCallback(async (stepId, roadmapId) => {
    try {
      const { error } = await supabase
        .from('roadmap_steps')
        .delete()
        .eq('id', stepId);
      if (error) throw error;

      await supabase
        .from('roadmaps')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', roadmapId);

      setRoadmaps(prev => prev.map(r =>
        r.id === roadmapId
          ? { ...r, updatedAt: new Date().toISOString(), steps: r.steps.filter(s => s.id !== stepId) }
          : r
      ));
    } catch (error) {
      console.error('Erro ao excluir passo:', error);
    }
  }, []);

  const toggleStep = useCallback(async (stepId, roadmapId) => {
    const roadmap = roadmaps.find(r => r.id === roadmapId);
    if (!roadmap) return;
    const step = roadmap.steps.find(s => s.id === stepId);
    if (!step) return;

    const newCompleted = !step.completed;
    const completedAt = newCompleted ? new Date().toISOString() : null;

    try {
      const { error } = await supabase
        .from('roadmap_steps')
        .update({ completed: newCompleted, completed_at: completedAt })
        .eq('id', stepId);
      if (error) throw error;

      await supabase
        .from('roadmaps')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', roadmapId);

      setRoadmaps(prev => prev.map(r =>
        r.id === roadmapId
          ? {
              ...r,
              updatedAt: new Date().toISOString(),
              steps: r.steps.map(s =>
                s.id === stepId ? { ...s, completed: newCompleted, completedAt } : s
              ),
            }
          : r
      ));
    } catch (error) {
      console.error('Erro ao alternar passo:', error);
    }
  }, [roadmaps]);

  const updateStepOrder = useCallback(async (roadmapId, steps) => {
    try {
      const updates = steps.map((step, index) =>
        supabase
          .from('roadmap_steps')
          .update({ order: index })
          .eq('id', step.id)
      );
      await Promise.all(updates);

      await supabase
        .from('roadmaps')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', roadmapId);

      setRoadmaps(prev => prev.map(r =>
        r.id === roadmapId
          ? { ...r, updatedAt: new Date().toISOString(), steps }
          : r
      ));
    } catch (error) {
      console.error('Erro ao reordenar passos:', error);
    }
  }, []);

  const value = {
    roadmaps,
    loading,
    addRoadmap,
    deleteRoadmap,
    addStep,
    deleteStep,
    toggleStep,
    updateStepOrder,
  };

  return (
    <RoadmapContext.Provider value={value}>
      {children}
    </RoadmapContext.Provider>
  );
}
