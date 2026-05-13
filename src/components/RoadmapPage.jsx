import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Route, MapPin, Plus, Trash2, ChevronDown, ChevronUp,
  Target, CheckCircle2, Circle,
} from 'lucide-react';
import { useRoadmapContext } from '../context/RoadmapContext';

export default function RoadmapPage() {
  const { roadmaps, loading, addRoadmap, deleteRoadmap, addStep, deleteStep, toggleStep } = useRoadmapContext();
  const [expandedId, setExpandedId] = useState(null);
  const [showNewRoadmap, setShowNewRoadmap] = useState(false);
  const [newRoadmapTitle, setNewRoadmapTitle] = useState('');
  const [newRoadmapDesc, setNewRoadmapDesc] = useState('');
  const [stepInputs, setStepInputs] = useState({});

  const toggleExpand = (id) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  const handleCreateRoadmap = async (e) => {
    e.preventDefault();
    if (!newRoadmapTitle.trim()) return;
    await addRoadmap({ title: newRoadmapTitle.trim(), description: newRoadmapDesc.trim() });
    setNewRoadmapTitle('');
    setNewRoadmapDesc('');
    setShowNewRoadmap(false);
  };

  const handleAddStep = async (roadmapId) => {
    const input = stepInputs[roadmapId] || '';
    if (!input.trim()) return;
    await addStep(roadmapId, { title: input.trim() });
    setStepInputs(prev => ({ ...prev, [roadmapId]: '' }));
  };

  const getProgress = (steps) => {
    if (steps.length === 0) return 0;
    const completed = steps.filter(s => s.completed).length;
    return Math.round((completed / steps.length) * 100);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-neon-blue border-t-transparent" />
          <p className="text-[13px] text-white/30">Carregando roadmaps...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Roadmaps</h2>
          <p className="text-[14px] text-white/40 mt-1">Planeje sua jornada passo a passo.</p>
        </div>
        <button
          onClick={() => setShowNewRoadmap(!showNewRoadmap)}
          className="flex items-center gap-2 rounded-xl bg-neon-blue/10 border border-neon-blue/20 px-4 py-2.5 text-[13px] font-semibold text-neon-blue-light transition-all hover:bg-neon-blue/20 active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Novo Roadmap
        </button>
      </div>

      <AnimatePresence>
        {showNewRoadmap && (
          <motion.form
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            onSubmit={handleCreateRoadmap}
            className="glass-card rounded-2xl border border-white/[0.08] bg-[#0A0D14]/60 p-5 space-y-4"
          >
            <input
              autoFocus
              placeholder="Título do roadmap"
              value={newRoadmapTitle}
              onChange={e => setNewRoadmapTitle(e.target.value)}
              className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-[14px] text-white/90 placeholder-white/20 outline-none transition-all focus:border-neon-blue/40 focus:bg-white/[0.05]"
            />
            <textarea
              placeholder="Descrição (opcional)"
              value={newRoadmapDesc}
              onChange={e => setNewRoadmapDesc(e.target.value)}
              rows={2}
              className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-[13px] text-white/70 placeholder-white/20 outline-none transition-all focus:border-neon-blue/40 focus:bg-white/[0.05] resize-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowNewRoadmap(false)}
                className="rounded-xl px-4 py-2 text-[13px] text-white/40 transition-all hover:bg-white/[0.04] hover:text-white/70"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-xl bg-neon-blue px-5 py-2 text-[13px] font-semibold text-white transition-all hover:bg-neon-blue-light active:scale-95"
              >
                Criar
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {roadmaps.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-24 text-center"
        >
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <Route className="h-7 w-7 text-white/15" />
          </div>
          <p className="text-[15px] font-medium text-white/30">Nenhum roadmap ainda</p>
          <p className="mt-1 text-[13px] text-white/20">Crie seu primeiro roadmap para traçar seus objetivos.</p>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {roadmaps.map((roadmap, idx) => {
            const isExpanded = expandedId === roadmap.id;
            const progress = getProgress(roadmap.steps);
            const completedSteps = roadmap.steps.filter(s => s.completed).length;

            return (
              <motion.div
                key={roadmap.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                className="glass-card rounded-2xl border border-white/[0.08] bg-[#0A0D14]/60 overflow-hidden"
              >
                <button
                  onClick={() => toggleExpand(roadmap.id)}
                  className="flex w-full items-center gap-4 p-5 text-left transition-all hover:bg-white/[0.02]"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-neon-blue/10 border border-neon-blue/20">
                    <MapPin className="h-5 w-5 text-neon-blue-light" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-[15px] font-semibold text-white/90 truncate">{roadmap.title}</h3>
                    {roadmap.description && (
                      <p className="text-[12px] text-white/30 mt-0.5 truncate">{roadmap.description}</p>
                    )}
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex-1 max-w-[240px] h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-neon-blue to-cyan-accent transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-medium text-white/40 whitespace-nowrap">
                        {completedSteps}/{roadmap.steps.length} {roadmap.steps.length === 1 ? 'passo' : 'passos'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-[15px] font-bold text-white/30 tabular-nums">{progress}%</span>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-white/20" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-white/20" />
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/[0.06] px-5 py-4 space-y-3">
                        {roadmap.steps.length === 0 ? (
                          <div className="flex flex-col items-center py-8 text-center">
                            <Target className="h-6 w-6 text-white/10 mb-2" />
                            <p className="text-[13px] text-white/20">Nenhum passo ainda. Adicione o primeiro!</p>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            {roadmap.steps.map((step, sIdx) => (
                              <div
                                key={step.id}
                                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all hover:bg-white/[0.03]"
                              >
                                <button
                                  onClick={() => toggleStep(step.id, roadmap.id)}
                                  className="flex-shrink-0 transition-all hover:scale-110 active:scale-95"
                                >
                                  {step.completed ? (
                                    <CheckCircle2 className="h-5 w-5 text-success" />
                                  ) : (
                                    <Circle className="h-5 w-5 text-white/15 group-hover:text-white/30" />
                                  )}
                                </button>

                                <span className={`flex-1 text-[13px] transition-all ${
                                  step.completed
                                    ? 'text-white/25 line-through'
                                    : 'text-white/70'
                                }`}>
                                  {step.title}
                                </span>

                                <span className="text-[10px] text-white/15 font-mono tabular-nums">
                                  {String(sIdx + 1).padStart(2, '0')}
                                </span>

                                <button
                                  onClick={() => deleteStep(step.id, roadmap.id)}
                                  className="flex-shrink-0 rounded-lg p-1.5 text-white/10 opacity-0 transition-all group-hover:opacity-100 hover:bg-danger/10 hover:text-danger-light"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex gap-2 pt-1">
                          <input
                            placeholder="Adicionar passo..."
                            value={stepInputs[roadmap.id] || ''}
                            onChange={e => setStepInputs(prev => ({ ...prev, [roadmap.id]: e.target.value }))}
                            onKeyDown={e => e.key === 'Enter' && handleAddStep(roadmap.id)}
                            className="flex-1 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2 text-[13px] text-white/70 placeholder-white/20 outline-none transition-all focus:border-neon-blue/30 focus:bg-white/[0.04]"
                          />
                          <button
                            onClick={() => handleAddStep(roadmap.id)}
                            className="flex items-center gap-1.5 rounded-xl bg-neon-blue/10 border border-neon-blue/20 px-3.5 py-2 text-[12px] font-medium text-neon-blue-light transition-all hover:bg-neon-blue/20 active:scale-95"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Passo
                          </button>
                        </div>

                        <div className="flex justify-end pt-1">
                          <button
                            onClick={() => deleteRoadmap(roadmap.id)}
                            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] text-white/20 transition-all hover:bg-danger/10 hover:text-danger-light"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Excluir roadmap
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
