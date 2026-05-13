import { LEVELS, XP_REWARDS, BADGES } from './constants';

/**
 * Calcula o XP ganho ao completar uma tarefa
 */
export function calculateTaskXP(task) {
  let xp = 0;

  // XP por prioridade
  switch (task.priority) {
    case 'alta': xp += XP_REWARDS.complete_high; break;
    case 'media': xp += XP_REWARDS.complete_medium; break;
    case 'baixa': xp += XP_REWARDS.complete_low; break;
    default: xp += XP_REWARDS.complete_low;
  }

  // Bônus se concluiu antes do prazo
  if (task.dueDate) {
    const today = new Date().toISOString().split('T')[0];
    if (today <= task.dueDate) {
      xp += XP_REWARDS.before_deadline;
    }
  }

  return xp;
}

/**
 * Retorna o nível atual baseado no XP total
 */
export function getCurrentLevel(totalXP) {
  let currentLevel = LEVELS[0];
  for (const level of LEVELS) {
    if (totalXP >= level.xpRequired) {
      currentLevel = level;
    } else {
      break;
    }
  }
  return currentLevel;
}

/**
 * Retorna o próximo nível
 */
export function getNextLevel(totalXP) {
  for (const level of LEVELS) {
    if (totalXP < level.xpRequired) {
      return level;
    }
  }
  return LEVELS[LEVELS.length - 1]; // Nível máximo
}

/**
 * Calcula a porcentagem de progresso para o próximo nível
 */
export function getLevelProgress(totalXP) {
  const current = getCurrentLevel(totalXP);
  const next = getNextLevel(totalXP);

  if (current.level === next.level) return 100; // Nível máximo

  const xpInLevel = totalXP - current.xpRequired;
  const xpNeeded = next.xpRequired - current.xpRequired;

  return Math.min(100, Math.round((xpInLevel / xpNeeded) * 100));
}

/**
 * Calcula o streak de dias consecutivos
 */
export function calculateStreak(completionDates) {
  if (!completionDates || completionDates.length === 0) return 0;

  const uniqueDates = [...new Set(completionDates)].sort().reverse();
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  // Se não completou nada hoje nem ontem, streak é 0
  if (uniqueDates[0] !== today && uniqueDates[0] !== yesterday) return 0;

  let streak = 1;
  for (let i = 0; i < uniqueDates.length - 1; i++) {
    const current = new Date(uniqueDates[i]);
    const prev = new Date(uniqueDates[i + 1]);
    const diffDays = (current - prev) / 86400000;

    if (diffDays === 1) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

/**
 * Verifica quais badges foram conquistados
 */
export function checkBadges(tasks, gamificationData) {
  const earned = [...(gamificationData.badges || [])];
  const newBadges = [];
  const today = new Date().toISOString().split('T')[0];

  const completedTasks = tasks.filter(t => t.completed);
  const completedToday = completedTasks.filter(t => t.completedAt?.split('T')[0] === today);
  const totalTasks = tasks.length;
  const pendingToday = tasks.filter(t => !t.completed).length;

  for (const badge of BADGES) {
    if (earned.includes(badge.id)) continue;

    let shouldEarn = false;

    switch (badge.condition) {
      case 'first_task':
        shouldEarn = tasks.length >= 1;
        break;
      case 'five_in_day':
        shouldEarn = completedToday.length >= 5;
        break;
      case 'ten_in_day':
        shouldEarn = completedToday.length >= 10;
        break;
      case 'streak_3':
        shouldEarn = (gamificationData.streak || 0) >= 3;
        break;
      case 'streak_7':
        shouldEarn = (gamificationData.streak || 0) >= 7;
        break;
      case 'same_day': {
        shouldEarn = completedTasks.some(t => {
          const created = t.createdAt?.split('T')[0];
          const completed = t.completedAt?.split('T')[0];
          return created && completed && created === completed;
        });
        break;
      }
      case 'all_categories': {
        const usedCategories = new Set(tasks.map(t => t.category));
        shouldEarn = usedCategories.size >= 5;
        break;
      }
      case 'ten_high':
        shouldEarn = completedTasks.filter(t => t.priority === 'alta').length >= 10;
        break;
      case 'hundred_tasks':
        shouldEarn = completedTasks.length >= 100;
        break;
      case 'all_daily':
        shouldEarn = totalTasks > 0 && pendingToday === 0 && completedToday.length > 0;
        break;
    }

    if (shouldEarn) {
      earned.push(badge.id);
      newBadges.push(badge);
    }
  }

  return { earned, newBadges };
}

/**
 * Retorna a mensagem motivacional baseada na porcentagem
 */
export function getMotivationalMessage(percentage) {
  if (percentage >= 100) return '🎉 Perfeito! Todas as tarefas concluídas!';
  if (percentage >= 75) return '⚡ Quase lá! Você é incrível!';
  if (percentage >= 50) return '🔥 Metade do caminho! Não pare agora!';
  if (percentage >= 25) return '💪 Bom começo! Continue assim!';
  return '🚀 Vamos começar! Você consegue!';
}
