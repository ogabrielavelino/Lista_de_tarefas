import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ChevronDown, X } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';
import { CATEGORIES, PRIORITIES } from '../utils/constants';
import CustomDatePicker from './CustomDatePicker';

export default function TaskForm() {
  const { addTask } = useTaskContext();
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('estudos');
  const [priority, setPriority] = useState('media');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({ title: title.trim(), category, priority, dueDate: dueDate || null });
    setTitle('');
    setCategory('estudos');
    setPriority('media');
    setDueDate('');
    setIsOpen(false);
  };

  const selectedCategory = CATEGORIES.find(c => c.id === category);
  const selectedPriority = PRIORITIES.find(p => p.id === priority);

  return (
    <div>
      {/* Toggle Button */}
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          className="group flex w-full items-center gap-3 rounded-2xl border border-dashed border-white/[0.08] bg-white/[0.02] px-5 py-4 text-white/30 transition-all duration-300 hover:border-neon-blue/30 hover:bg-white/[0.04] hover:text-white/60"
          whileHover={{ scale: 1.003 }}
          whileTap={{ scale: 0.997 }}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neon-blue/8 transition-colors group-hover:bg-neon-blue/15">
            <Plus className="h-4.5 w-4.5 text-neon-blue-light/70" />
          </div>
          <span className="text-[13px] font-medium">Nova tarefa...</span>
        </motion.button>
      )}

      {/* Form */}
      <AnimatePresence>
        {isOpen && (
          <motion.form
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onSubmit={handleSubmit}
            className="overflow-visible rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-sm"
          >
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[13px] font-semibold text-white/70">Nova Tarefa</h3>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1.5 text-white/25 transition-colors hover:bg-white/[0.06] hover:text-white/50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Title Input */}
            <input
              type="text"
              placeholder="O que você precisa fazer?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
              className="mb-4 w-full rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 text-[13px] text-white/90 placeholder-white/20 outline-none transition-all focus:border-neon-blue/30 focus:bg-white/[0.05]"
            />

            {/* Options Row */}
            <div className="mb-5 flex flex-wrap gap-3">
              {/* Category */}
              <div className="relative flex-1 min-w-[140px]">
                <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.1em] text-white/60">
                  Categoria
                </label>
                <div className="relative">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full appearance-none rounded-lg border border-white/[0.12] bg-white/[0.05] px-3 py-2.5 pr-8 text-[13px] text-white outline-none transition-all focus:border-neon-blue/50"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id} className="bg-[#0A0D14] text-white">
                        {cat.emoji} {cat.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/20" />
                </div>
              </div>

              {/* Priority */}
              <div className="relative flex-1 min-w-[140px]">
                <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.1em] text-white/60">
                  Prioridade
                </label>
                <div className="relative">
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full appearance-none rounded-lg border border-white/[0.12] bg-white/[0.05] px-3 py-2.5 pr-8 text-[13px] text-white outline-none transition-all focus:border-neon-blue/50"
                  >
                    {PRIORITIES.map((pri) => (
                      <option key={pri.id} value={pri.id} className="bg-[#0A0D14] text-white">
                        {pri.id === 'alta' ? '🔴' : pri.id === 'media' ? '🟡' : '🟢'} {pri.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/20" />
                </div>
              </div>

              <CustomDatePicker
                label="Data Limite"
                value={dueDate}
                onChange={setDueDate}
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <motion.button
                type="submit"
                disabled={!title.trim()}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-neon-blue to-cyan-accent px-5 py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-neon-blue/15 transition-all hover:shadow-neon-blue/25 disabled:opacity-30 disabled:shadow-none disabled:cursor-not-allowed"
                whileHover={{ scale: title.trim() ? 1.015 : 1 }}
                whileTap={{ scale: title.trim() ? 0.985 : 1 }}
              >
                <Plus className="h-4 w-4" />
                Criar
              </motion.button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-4 py-2.5 text-[13px] font-medium text-white/30 transition-colors hover:bg-white/[0.04] hover:text-white/50"
              >
                Cancelar
              </button>

              {/* Preview Tags */}
              {title.trim() && (
                <div className="ml-auto hidden items-center gap-2 sm:flex">
                  <span
                    className="rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                    style={{ backgroundColor: selectedCategory?.bg, color: selectedCategory?.color }}
                  >
                    {selectedCategory?.label}
                  </span>
                  <span
                    className="rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                    style={{ backgroundColor: selectedPriority?.bg, color: selectedPriority?.color }}
                  >
                    {selectedPriority?.label}
                  </span>
                </div>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
