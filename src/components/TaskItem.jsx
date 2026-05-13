import { motion } from 'framer-motion';
import { Trash2, CalendarDays, AlertTriangle } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';
import { CATEGORIES, PRIORITIES } from '../utils/constants';

export default function TaskItem({ task }) {
  const { toggleTask, deleteTask } = useTaskContext();

  const category = CATEGORIES.find(c => c.id === task.category);
  const priority = PRIORITIES.find(p => p.id === task.priority);

  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate + 'T23:59:59') < new Date();

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr + 'T12:00:00');
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
  };

  const getPriorityBorder = () => {
    switch (task.priority) {
      case 'alta': return 'border-l-[2px] border-l-danger/70';
      case 'media': return 'border-l-[2px] border-l-warning/70';
      case 'baixa': return 'border-l-[2px] border-l-success/70';
      default: return '';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 60, scale: 0.95 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`group flex items-center gap-3.5 rounded-xl ${getPriorityBorder()} border border-white/[0.04] bg-white/[0.02] px-4 py-3.5 transition-all duration-200 hover:bg-white/[0.04] hover:border-white/[0.08] ${
        task.completed ? 'task-completed' : ''
      }`}
    >
      {/* Custom Checkbox */}
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
        className="custom-checkbox"
        id={`task-${task.id}`}
      />

      {/* Task Content */}
      <div className="flex flex-1 flex-col gap-1.5 min-w-0">
        {/* Title */}
        <span className={`task-title text-[13px] font-medium leading-snug ${
          task.completed ? 'text-white/25' : 'text-white/85'
        }`}>
          {task.title}
        </span>

        {/* Tags Row */}
        <div className="flex flex-wrap items-center gap-1.5">
          {category && (
            <span
              className="inline-flex items-center gap-1 rounded-[5px] px-2 py-[2px] text-[10px] font-semibold uppercase tracking-wide"
              style={{ backgroundColor: category.bg, color: category.color }}
            >
              {category.label}
            </span>
          )}

          {priority && (
            <span
              className="rounded-[5px] px-2 py-[2px] text-[10px] font-semibold uppercase tracking-wide"
              style={{ backgroundColor: priority.bg, color: priority.color }}
            >
              {priority.label}
            </span>
          )}

          {task.dueDate && (
            <span
              className={`inline-flex items-center gap-1 rounded-[5px] px-2 py-[2px] text-[10px] font-medium ${
                isOverdue
                  ? 'bg-danger/10 text-danger-light'
                  : 'bg-white/[0.04] text-white/35'
              }`}
            >
              {isOverdue ? (
                <AlertTriangle className="h-3 w-3" />
              ) : (
                <CalendarDays className="h-3 w-3" />
              )}
              {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      {/* Delete Button */}
      <motion.button
        onClick={() => deleteTask(task.id)}
        className="flex-shrink-0 rounded-lg p-2 text-white/15 opacity-0 transition-all duration-200 group-hover:opacity-100 hover:bg-danger/10 hover:text-danger-light"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Excluir"
      >
        <Trash2 className="h-4 w-4" />
      </motion.button>
    </motion.div>
  );
}
