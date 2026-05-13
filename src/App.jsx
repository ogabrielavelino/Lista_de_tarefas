import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import Navbar from './components/Navbar';
import GamificationBar from './components/GamificationBar';
import ProgressBar from './components/ProgressBar';
import TaskForm from './components/TaskForm';
import TaskFilters from './components/TaskFilters';
import TaskList from './components/TaskList';
import BadgeModal from './components/BadgeModal';
import LevelUpModal from './components/LevelUpModal';
import AnalyticsPage from './components/AnalyticsPage';
import CalendarPage from './components/CalendarPage';

function TasksPage() {
  return (
    <div className="space-y-4">
      <GamificationBar />
      <ProgressBar />
      <TaskForm />
      <TaskFilters />
      <TaskList />
    </div>
  );
}

function Starfield() {
  const stars = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 1.5 + 0.5,
    delay: `${Math.random() * 5}s`,
    duration: `${Math.random() * 3 + 3}s`,
    opacity: Math.random() * 0.3 + 0.1,
  }));

  return (
    <div className="starfield">
      {stars.map(star => (
        <span
          key={star.id}
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animation: `pulse-subtle ${star.duration} infinite ease-in-out`,
            animationDelay: star.delay,
            opacity: star.opacity,
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <TaskProvider>
        <div className="relative min-h-screen">
          <Starfield />
          <div className="relative z-10">
            <Navbar />
            <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
              <Routes>
                <Route path="/" element={<TasksPage />} />
                <Route path="/analises" element={<AnalyticsPage />} />
                <Route path="/calendario" element={<CalendarPage />} />
              </Routes>
            </main>
          </div>
          <BadgeModal />
          <LevelUpModal />
        </div>
      </TaskProvider>
    </BrowserRouter>
  );
}
