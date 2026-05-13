import { motion } from 'framer-motion';
import { useTaskContext } from '../context/TaskContext';
import { FILTERS } from '../utils/constants';

export default function TaskFilters() {
  const { filter, setFilter, tasks } = useTaskContext();

  const getCounts = (filterId) => {
    switch (filterId) {
      case 'todas': return tasks.length;
      case 'pendentes': return tasks.filter(t => !t.completed).length;
      case 'concluidas': return tasks.filter(t => t.completed).length;
      default: return 0;
    }
  };

  return (
    <div className="flex items-center gap-0.5 rounded-xl bg-white/[0.02] border border-white/[0.04] p-1">
      {FILTERS.map(({ id, label }) => {
        const isActive = filter === id;
        const count = getCounts(id);

        return (
          <button
            key={id}
            onClick={() => setFilter(id)}
            className={`relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-[13px] font-medium transition-all duration-200 ${
              isActive
                ? 'bg-white/[0.08] text-white shadow-sm'
                : 'text-white/60 hover:text-white/90'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activeFilter"
                className="absolute inset-0 rounded-lg bg-white/[0.06] border border-white/[0.06]"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">{label}</span>
            <span
              className={`relative z-10 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[10px] font-semibold ${
                  isActive
                    ? 'bg-neon-blue/25 text-neon-blue-light'
                    : 'bg-white/[0.08] text-white/40'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
