// === CATEGORIAS ===
export const CATEGORIES = [
  { id: 'estudos', label: 'Estudos', emoji: '🎓', color: '#818CF8', bg: 'rgba(129,140,248,0.12)' },
  { id: 'trabalho', label: 'Trabalho', emoji: '💼', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
  { id: 'pessoal', label: 'Pessoal', emoji: '🏠', color: '#EC4899', bg: 'rgba(236,72,153,0.12)' },
  { id: 'saude', label: 'Saúde', emoji: '🏋️', color: '#10B981', bg: 'rgba(16,185,129,0.12)' },
  { id: 'projetos', label: 'Projetos', emoji: '💡', color: '#06B6D4', bg: 'rgba(6,182,212,0.12)' },
];

// === PRIORIDADES ===
export const PRIORITIES = [
  { id: 'alta', label: 'Alta', color: '#F43F5E', bg: 'rgba(244,63,94,0.12)', border: 'border-l-[3px] border-l-[#F43F5E]' },
  { id: 'media', label: 'Média', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', border: 'border-l-[3px] border-l-[#F59E0B]' },
  { id: 'baixa', label: 'Baixa', color: '#10B981', bg: 'rgba(16,185,129,0.12)', border: 'border-l-[3px] border-l-[#10B981]' },
];

// === FILTROS ===
export const FILTERS = [
  { id: 'todas', label: 'Todas' },
  { id: 'pendentes', label: 'Pendentes' },
  { id: 'concluidas', label: 'Concluídas' },
];

// === SISTEMA DE NÍVEIS (Títulos mais refinados) ===
export const LEVELS = [
  { level: 1, title: 'Iniciante', xpRequired: 0, icon: '◇' },
  { level: 2, title: 'Aprendiz', xpRequired: 200, icon: '◆' },
  { level: 3, title: 'Focado', xpRequired: 500, icon: '▲' },
  { level: 4, title: 'Estrategista', xpRequired: 1000, icon: '★' },
  { level: 5, title: 'Visionário', xpRequired: 2000, icon: '✦' },
  { level: 6, title: 'Mentor', xpRequired: 3500, icon: '♛' },
  { level: 7, title: 'Maestro', xpRequired: 5000, icon: '⬡' },
  { level: 8, title: 'Architect', xpRequired: 7500, icon: '◈' },
  { level: 9, title: 'Luminary', xpRequired: 10000, icon: '✧' },
  { level: 10, title: 'Transcendent', xpRequired: 15000, icon: '❖' },
];

// === CONQUISTAS (BADGES) ===
export const BADGES = [
  { id: 'primeiro_passo', title: 'Primeiro Passo', description: 'Crie sua primeira tarefa', icon: '🌱', condition: 'first_task' },
  { id: 'foco_total', title: 'Foco Total', description: 'Conclua 5 tarefas em 1 dia', icon: '🎯', condition: 'five_in_day' },
  { id: 'streak_3', title: 'Trio de Fogo', description: '3 dias consecutivos', icon: '🔥', condition: 'streak_3' },
  { id: 'streak_7', title: 'Consistência', description: '7 dias consecutivos', icon: '💎', condition: 'streak_7' },
  { id: 'velocista', title: 'Velocista', description: 'Conclua tarefa no mesmo dia', icon: '⚡', condition: 'same_day' },
  { id: 'organizador', title: 'Organizador', description: 'Use todas as categorias', icon: '📂', condition: 'all_categories' },
  { id: 'prioridade_max', title: 'Alta Performance', description: 'Conclua 10 tarefas de Alta prioridade', icon: '🏆', condition: 'ten_high' },
  { id: 'centuriao', title: 'Centurião', description: 'Conclua 100 tarefas', icon: '💯', condition: 'hundred_tasks' },
  { id: 'perfeccionista', title: 'Perfeccionista', description: 'Conclua 100% das tarefas do dia', icon: '✨', condition: 'all_daily' },
  { id: 'maratonista', title: 'Maratonista', description: 'Conclua 10 tarefas em 1 dia', icon: '🏅', condition: 'ten_in_day' },
];

// === XP POR AÇÃO ===
export const XP_REWARDS = {
  complete_low: 25,
  complete_medium: 50,
  complete_high: 100,
  before_deadline: 25,
  streak_3: 50,
  streak_7: 150,
  all_daily: 75,
  badge_earned: 100,
};

// === MENSAGENS MOTIVACIONAIS ===
export const MOTIVATIONAL_MESSAGES = {
  0: 'Comece agora — cada passo conta.',
  25: 'Bom ritmo. Continue.',
  50: 'Metade concluída. Mantenha o foco.',
  75: 'Quase lá. Você é imparável.',
  100: 'Missão cumprida. Excelente trabalho.',
};
