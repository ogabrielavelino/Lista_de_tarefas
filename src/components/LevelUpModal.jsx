import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';

export default function LevelUpModal() {
  const { levelUp, setLevelUp } = useTaskContext();
  if (!levelUp) return null;

  return (
    <AnimatePresence>
      {levelUp && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setLevelUp(null)}
        >
          <motion.div
            className="relative mx-4 w-full max-w-xs rounded-2xl border border-neon-blue/15 bg-space-800/95 p-8 text-center shadow-2xl backdrop-blur-xl"
            initial={{ scale: 0.4, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setLevelUp(null)} className="absolute right-3 top-3 rounded-lg p-1.5 text-white/20 hover:bg-white/[0.06]">
              <X className="h-4 w-4" />
            </button>

            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-neon-blue/10 via-cyan-glow/5 to-transparent" />

            <div className="relative">
              <motion.div
                className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-light/60"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              >
                Evolução
              </motion.div>

              <motion.div
                className="my-5 text-5xl"
                initial={{ scale: 0, rotate: -360 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 100, damping: 10, delay: 0.2 }}
              >
                {levelUp.icon}
              </motion.div>

              <motion.h3
                className="mb-1 text-xl font-bold text-white/90"
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              >
                Nível {levelUp.level}
              </motion.h3>
              <motion.p
                className="text-sm font-medium text-neon-blue-light/70"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              >
                {levelUp.title}
              </motion.p>
            </div>

            <motion.button
              onClick={() => setLevelUp(null)}
              className="relative mt-6 w-full rounded-xl bg-gradient-to-r from-neon-blue to-cyan-accent py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-neon-blue/15"
              whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            >
              Continuar
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
