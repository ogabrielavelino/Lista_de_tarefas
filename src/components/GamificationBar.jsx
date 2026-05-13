import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Trophy, Star, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTaskContext } from '../context/TaskContext';
import { getCurrentLevel, getNextLevel, getLevelProgress } from '../utils/gamification';
import { BADGES } from '../utils/constants';

export default function GamificationBar() {
  const { gamification, xpGained } = useTaskContext();
  const navigate = useNavigate();
  const currentLevel = getCurrentLevel(gamification.totalXP);
  const nextLevel = getNextLevel(gamification.totalXP);
  const progress = getLevelProgress(gamification.totalXP);
  const isMaxLevel = currentLevel.level === nextLevel.level;

  const earnedBadges = BADGES.filter(b => gamification.badges.includes(b.id));

  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 sm:p-5 backdrop-blur-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* XP e Nível */}
        <div className="flex-1">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">{currentLevel.icon}</span>
              <div>
                <h3 className="text-sm font-semibold text-white/90 tracking-[-0.01em]">
                  {currentLevel.title}
                  <span className="ml-1.5 text-xs font-normal text-white/30">Nv. {currentLevel.level}</span>
                </h3>
                <p className="text-[11px] text-white/35">
                  {isMaxLevel
                    ? `Nível máximo alcançado`
                    : `${gamification.totalXP.toLocaleString()} / ${nextLevel.xpRequired.toLocaleString()} XP`}
                </p>
              </div>
            </div>

            {/* XP Gained Animation */}
            <AnimatePresence>
              {xpGained && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex items-center gap-1 rounded-full bg-neon-blue/10 border border-neon-blue/20 px-3 py-1"
                >
                  <Zap className="h-3 w-3 text-neon-blue-light" />
                  <span className="text-xs font-semibold text-neon-blue-light">+{xpGained}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* XP Bar */}
          <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="xp-bar-fill h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', stiffness: 60, damping: 15 }}
            />
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-2 sm:gap-3 sm:pl-5 sm:border-l sm:border-white/[0.06]">
          {/* Streak */}
          <button 
            onClick={() => navigate('/analises')}
            className="flex flex-col items-center gap-0.5 rounded-xl bg-white/[0.03] border border-white/[0.04] px-3.5 py-2 min-w-[60px] transition-all hover:bg-white/[0.06] active:scale-95"
          >
            <div className="flex items-center gap-1">
              {gamification.streak > 0 ? (
                <span className="streak-icon text-base">🔥</span>
              ) : (
                <Flame className="h-3.5 w-3.5 text-white/20" />
              )}
              <span className="text-base font-bold text-white/90">{gamification.streak}</span>
            </div>
            <span className="text-[9px] font-medium uppercase tracking-wider text-white/25">Streak</span>
          </button>

          {/* Total Completed */}
          <button 
            onClick={() => navigate('/analises')}
            className="flex flex-col items-center gap-0.5 rounded-xl bg-white/[0.03] border border-white/[0.04] px-3.5 py-2 min-w-[60px] transition-all hover:bg-white/[0.06] active:scale-95"
          >
            <div className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 text-warning/70" />
              <span className="text-base font-bold text-white/90">{gamification.totalCompleted}</span>
            </div>
            <span className="text-[9px] font-medium uppercase tracking-wider text-white/25">Feitas</span>
          </button>

          {/* Badges */}
          <button 
            onClick={() => navigate('/analises')}
            className="flex flex-col items-center gap-0.5 rounded-xl bg-white/[0.03] border border-white/[0.04] px-3.5 py-2 min-w-[60px] transition-all hover:bg-white/[0.06] active:scale-95"
          >
            <div className="flex items-center gap-1">
              <Trophy className="h-3.5 w-3.5 text-cat-estudos/70" />
              <span className="text-base font-bold text-white/90">{earnedBadges.length}</span>
            </div>
            <span className="text-[9px] font-medium uppercase tracking-wider text-white/25">Badges</span>
          </button>
        </div>
      </div>

      {/* Earned Badges Row */}
      {earnedBadges.length > 0 && (
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-white/[0.05] pt-3">
          <span className="text-[10px] font-medium uppercase tracking-wider text-white/20 mr-1">Conquistas</span>
          {earnedBadges.map((badge) => (
            <motion.span
              key={badge.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="cursor-default text-base"
              title={`${badge.title}: ${badge.description}`}
            >
              {badge.icon}
            </motion.span>
          ))}
        </div>
      )}
    </div>
  );
}
