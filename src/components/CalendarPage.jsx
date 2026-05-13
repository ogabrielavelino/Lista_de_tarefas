import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTaskContext } from '../context/TaskContext';
import { CATEGORIES, PRIORITIES } from '../utils/constants';

export default function CalendarPage() {
  const { tasks } = useTaskContext();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];
    
    // Previous month days for padding
    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({ day: prevMonthDays - i, currentMonth: false });
    }
    
    // Current month days
    for (let d = 1; d <= daysInMonth; d++) {
      days.push({ day: d, currentMonth: true });
    }
    
    // Next month days for padding
    const remaining = 42 - days.length;
    for (let d = 1; d <= remaining; d++) {
      days.push({ day: d, currentMonth: false });
    }
    
    return days;
  }, [year, month]);

  const getTasksForDay = (dayObj) => {
    if (!dayObj || !dayObj.currentMonth) return [];
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayObj.day).padStart(2, '0')}`;
    return tasks.filter(t => t.dueDate === dateStr);
  };

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const today = new Date();
  const isToday = (dayObj) => 
    dayObj.currentMonth && 
    today.getFullYear() === year && 
    today.getMonth() === month && 
    today.getDate() === dayObj.day;

  const selectedTasks = selectedDate ? getTasksForDay({ day: selectedDate, currentMonth: true }) : [];

  const getDayStatus = (dayTasks) => {
    if (dayTasks.length === 0) return null;
    const allCompleted = dayTasks.every(t => t.completed);
    if (allCompleted) return 'completed';
    const hasHigh = dayTasks.some(t => t.priority === 'alta');
    if (hasHigh) return 'high';
    return 'pending';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Calendário Estelar</h2>
          <p className="text-[14px] text-white/40 mt-1">Sincronize suas metas com o tempo.</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neon-blue/10 border border-neon-blue/20">
          <CalendarIcon className="h-5 w-5 text-neon-blue-light" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Calendar Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0A0D14]/60 p-6"
        >
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neon-blue-light/60">Orbital</span>
              <h3 className="text-xl font-bold text-white">{monthNames[month]} <span className="text-white/30 font-medium">{year}</span></h3>
            </div>
            <div className="flex gap-2">
              <button onClick={prevMonth} className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-white/40 transition-all hover:bg-white/[0.05] hover:text-white/80 active:scale-95">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={nextMonth} className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-white/40 transition-all hover:bg-white/[0.05] hover:text-white/80 active:scale-95">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-7 gap-2">
            {dayNames.map(d => (
              <div key={d} className="mb-2 text-center text-[10px] font-bold uppercase tracking-[0.15em] text-white/20">{d}</div>
            ))}
            
            {calendarDays.map((dayObj, i) => {
              const dayTasks = getTasksForDay(dayObj);
              const status = getDayStatus(dayTasks);
              const isSel = selectedDate === dayObj.day && dayObj.currentMonth;
              const isT = isToday(dayObj);

              return (
                <button
                  key={i}
                  onClick={() => dayObj.currentMonth && setSelectedDate(dayObj.day === selectedDate ? null : dayObj.day)}
                  disabled={!dayObj.currentMonth}
                  className={`group relative flex h-14 flex-col items-center justify-center rounded-2xl transition-all duration-300 ${
                    !dayObj.currentMonth ? 'opacity-10 cursor-default' :
                    isSel ? 'bg-neon-blue text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]' :
                    isT ? 'bg-white/[0.08] text-white ring-1 ring-white/20' :
                    'text-white/60 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <span className={`text-[15px] font-medium ${isSel ? 'font-bold' : ''}`}>{dayObj.day}</span>
                  
                  {/* Indicators */}
                  {dayObj.currentMonth && dayTasks.length > 0 && (
                    <div className="absolute bottom-2 flex gap-0.5">
                      {status === 'completed' ? (
                        <div className={`h-1 w-3 rounded-full ${isSel ? 'bg-white/60' : 'bg-success/50'}`} />
                      ) : status === 'high' ? (
                        <div className={`h-1 w-1 rounded-full shadow-[0_0_5px_rgba(239,68,68,0.5)] ${isSel ? 'bg-white' : 'bg-danger'}`} />
                      ) : (
                        <div className={`h-1 w-1 rounded-full ${isSel ? 'bg-white' : 'bg-neon-blue-light'}`} />
                      )}
                    </div>
                  )}

                  {/* Hover effect highlight */}
                  {!isSel && dayObj.currentMonth && (
                    <div className="absolute inset-0 rounded-2xl border border-neon-blue/0 transition-all group-hover:border-neon-blue/20" />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Info Panel */}
        <div className="flex flex-col gap-4">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card rounded-3xl border border-white/[0.08] bg-[#0A0D14]/40 p-5 flex-1"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white/80">
                {selectedDate 
                  ? `${selectedDate} de ${monthNames[month]}` 
                  : "Programação"
                }
              </h3>
              {selectedDate && selectedTasks.length > 0 && (
                <span className="rounded-lg bg-neon-blue/10 px-2 py-1 text-[10px] font-bold text-neon-blue-light uppercase">
                  {selectedTasks.length} {selectedTasks.length === 1 ? 'Tarefa' : 'Tarefas'}
                </span>
              )}
            </div>

            <div className="space-y-3">
              {!selectedDate ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.02] text-white/10">
                    <Star className="h-6 w-6" />
                  </div>
                  <p className="text-[13px] text-white/20">Selecione uma data para<br/>ver suas missões.</p>
                </div>
              ) : selectedTasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.02] text-white/10">
                    <Clock className="h-6 w-6" />
                  </div>
                  <p className="text-[13px] text-white/20">Céu limpo.<br/>Nenhuma tarefa pendente.</p>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {selectedTasks.map((task, idx) => {
                    const cat = CATEGORIES.find(c => c.id === task.category);
                    const pri = PRIORITIES.find(p => p.id === task.priority);
                    return (
                      <motion.div 
                        key={task.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className={`group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-all hover:bg-white/[0.04] ${
                          task.completed ? 'opacity-40' : ''
                        }`}
                      >
                        <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                          task.priority === 'alta' ? 'bg-danger' : 
                          task.priority === 'media' ? 'bg-warning' : 'bg-success'
                        }`} />
                        
                        <div className="flex flex-col gap-2">
                          <p className={`text-[13px] font-semibold leading-relaxed ${task.completed ? 'line-through text-white/30' : 'text-white/90'}`}>
                            {task.title}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {cat && (
                              <span className="flex items-center gap-1 rounded-md px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider" style={{ backgroundColor: `${cat.bg}22`, color: cat.color, border: `1px solid ${cat.bg}44` }}>
                                {cat.label}
                              </span>
                            )}
                            {pri && (
                              <span className="flex items-center gap-1 rounded-md px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider" style={{ backgroundColor: `${pri.bg}22`, color: pri.color, border: `1px solid ${pri.bg}44` }}>
                                {pri.label}
                              </span>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              )}
            </div>
          </motion.div>

          {/* Quick Stats or Decoration */}
          <div className="glass-card rounded-3xl border border-white/[0.08] bg-neon-blue/5 p-5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-neon-blue-light/60">Dica Estelar</h4>
            <p className="mt-2 text-[12px] leading-relaxed text-white/50">
              Tarefas com data limite aparecem aqui automaticamente. Mantenha seu calendário limpo para ganhar bônus de foco!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
