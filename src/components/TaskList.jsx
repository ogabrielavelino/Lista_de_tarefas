import { AnimatePresence } from 'framer-motion';
import { Inbox } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';
import TaskItem from './TaskItem';

export default function TaskList() {
  const { filteredTasks, filter } = useTaskContext();

  if (filteredTasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-space-800/50">
          <Inbox className="h-8 w-8 text-space-500" />
        </div>
        <h3 className="mb-1 text-base font-semibold text-space-300">
          {filter === 'todas' && 'Nenhuma tarefa ainda'}
          {filter === 'pendentes' && 'Nenhuma tarefa pendente'}
          {filter === 'concluidas' && 'Nenhuma tarefa concluída'}
        </h3>
        <p className="text-sm text-space-500">
          {filter === 'todas'
            ? 'Clique em "Adicionar nova tarefa" para começar! 🚀'
            : 'Altere o filtro para ver outras tarefas.'}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <AnimatePresence mode="popLayout">
        {filteredTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </AnimatePresence>
    </div>
  );
}
