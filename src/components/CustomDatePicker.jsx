import { useState, useRef, useEffect, useMemo } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CustomDatePicker({ value, onChange, label }) {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(value ? new Date(value + 'T12:00:00') : new Date());
  const containerRef = useRef(null);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const dayNames = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

  const days = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const arr = [];
    for (let i = 0; i < firstDay; i++) arr.push(null);
    for (let d = 1; d <= daysInMonth; d++) arr.push(d);
    return arr;
  }, [year, month]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (day) => {
    const selected = new Date(year, month, day);
    // Format to YYYY-MM-DD local
    const y = selected.getFullYear();
    const m = String(selected.getMonth() + 1).padStart(2, '0');
    const d = String(selected.getDate()).padStart(2, '0');
    onChange(`${y}-${m}-${d}`);
    setIsOpen(false);
  };

  const clearDate = (e) => {
    e.stopPropagation();
    onChange('');
  };

  return (
    <div className="relative flex-1 min-w-[140px]" ref={containerRef}>
      <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.1em] text-white/60">
        {label}
      </label>
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex w-full items-center justify-between rounded-lg border border-white/[0.12] bg-white/[0.05] px-3 py-2.5 text-[13px] transition-all focus:border-neon-blue/50 ${
          value ? 'text-white' : 'text-white/30'
        }`}
      >
        <div className="flex items-center gap-2">
          <CalendarIcon className="h-3.5 w-3.5 opacity-50" />
          <span>{value ? new Date(value + 'T12:00:00').toLocaleDateString('pt-BR') : 'dd/mm/aaaa'}</span>
        </div>
        {value && (
          <X onClick={clearDate} className="h-3 w-3 hover:text-white transition-colors" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute left-0 top-full z-50 mt-2 w-[260px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0A0D14] p-4 shadow-2xl shadow-black/50 backdrop-blur-xl"
          >
            {/* Calendar Header */}
            <div className="mb-4 flex items-center justify-between">
              <button 
                type="button"
                onClick={() => setViewDate(new Date(year, month - 1, 1))}
                className="rounded-lg p-1.5 text-white/40 hover:bg-white/[0.06] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-[12px] font-bold text-white/90">
                {monthNames[month]} {year}
              </span>
              <button 
                type="button"
                onClick={() => setViewDate(new Date(year, month + 1, 1))}
                className="rounded-lg p-1.5 text-white/40 hover:bg-white/[0.06] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Weekdays */}
            <div className="mb-2 grid grid-cols-7 gap-1">
              {dayNames.map(d => (
                <div key={d} className="text-center text-[10px] font-bold text-white/20">{d}</div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1">
              {days.map((day, i) => {
                const selDate = value ? new Date(value + 'T12:00:00') : null;
                const isSelected = selDate && selDate.getDate() === day && selDate.getMonth() === month && selDate.getFullYear() === year;
                const isToday = new Date().getDate() === day && new Date().getMonth() === month && new Date().getFullYear() === year;
                
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => day && handleSelect(day)}
                    disabled={!day}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg text-[11px] transition-all ${
                      !day ? '' :
                      isSelected ? 'bg-neon-blue text-white font-bold' :
                      isToday ? 'bg-white/10 text-white font-semibold ring-1 ring-white/20' :
                      'text-white/60 hover:bg-white/[0.08] hover:text-white'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
