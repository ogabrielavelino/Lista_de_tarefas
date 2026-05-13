import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';

export default function BadgeModal() {
  const { newBadge, setNewBadge } = useTaskContext();
  if (!newBadge) return null;

  return (
    <AnimatePresence>
      {newBadge && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setNewBadge(null)}
        >
          <motion.div
            className="relative mx-4 w-full max-w-xs rounded-2xl border border-white/[0.08] bg-space-800/95 p-8 text-center shadow-2xl backdrop-blur-xl"
            initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setNewBadge(null)} className="absolute right-3 top-3 rounded-lg p-1.5 text-white/20 hover:bg-white/[0.06] hover:text-white/40">
              <X className="h-4 w-4" />
            </button>

            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-neon-blue/8 via-transparent to-transparent" />

            <div className="relative">
              <div className="mb-3 flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-neon-blue-light/70">
                <Sparkles className="h-3 w-3" /> Nova Conquista <Sparkles className="h-3 w-3" />
              </div>

              <motion.div className="my-5 text-5xl"
                initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 150, damping: 10, delay: 0.2 }}>
                {newBadge.icon}
              </motion.div>

              <h3 className="mb-1 text-lg font-semibold text-white/90">{newBadge.title}</h3>
              <p className="text-[13px] text-white/40">{newBadge.description}</p>

              <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-neon-blue/10 border border-neon-blue/15 px-3 py-1 text-[11px] font-semibold text-neon-blue-light/70">
                +100 XP
              </div>
            </div>

            <motion.button onClick={() => setNewBadge(null)}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-neon-blue to-cyan-accent py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-neon-blue/15"
              whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }}>
              Continuar
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
