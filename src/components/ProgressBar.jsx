import { motion } from 'framer-motion';
import { useTaskContext } from '../context/TaskContext';
import { getMotivationalMessage } from '../utils/gamification';

export default function ProgressBar() {
  const { progressPercentage, completedCount, totalCount } = useTaskContext();
  const message = getMotivationalMessage(progressPercentage);

  const getProgressColor = () => {
    if (progressPercentage >= 100) return 'from-[#10B981] to-[#34D399]';
    if (progressPercentage >= 75) return 'from-[#06B6D4] to-[#22D3EE]';
    if (progressPercentage >= 50) return 'from-[#3B82F6] to-[#60A5FA]';
    if (progressPercentage >= 25) return 'from-[#F59E0B] to-[#FBBF24]';
    return 'from-[#475569] to-[#64748B]';
  };

  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 backdrop-blur-sm">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-[13px] font-medium text-white/50">{message}</span>
        <div className="flex items-baseline gap-1">
          <span className="text-sm font-semibold text-white/80">{completedCount}</span>
          <span className="text-xs text-white/25">/ {totalCount}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${getProgressColor()}`}
          initial={{ width: 0 }}
          animate={{ width: `${progressPercentage}%` }}
          transition={{ type: 'spring', stiffness: 50, damping: 15 }}
        />
      </div>

      {/* Percentage below */}
      {totalCount > 0 && (
        <div className="mt-1.5 text-right">
          <span className="text-[11px] font-medium text-white/25">{progressPercentage}% concluído</span>
        </div>
      )}
    </div>
  );
}
