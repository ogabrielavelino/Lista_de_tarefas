import { NavLink, useLocation } from 'react-router-dom';
import { CheckSquare, BarChart3, Calendar, LogOut, Brain } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';
import { getCurrentLevel } from '../utils/gamification';

export default function Navbar() {
  const { gamification, resetProgress } = useTaskContext();
  const currentLevel = getCurrentLevel(gamification.totalXP);
  const location = useLocation();

  const navItems = [
    { to: '/', label: 'Tarefas', icon: CheckSquare },
    { to: '/analises', label: 'Análises', icon: BarChart3 },
    { to: '/calendario', label: 'Calendário', icon: Calendar },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.06] bg-space-900/70 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-neon-blue/80 to-cyan-accent/80 shadow-lg shadow-neon-blue/20">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-base font-semibold tracking-[-0.01em] text-white/90">
              Second <span className="text-neon-blue-light">Brain</span>
            </h1>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-0.5 rounded-xl bg-white/[0.04] p-1 border border-white/[0.04]">
          {navItems.map(({ to, label, icon: Icon }) => {
            const isActive = location.pathname === to;
            return (
              <NavLink
                key={to}
                to={to}
                className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-[13px] font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white/[0.08] text-white shadow-sm'
                    : 'text-white/40 hover:bg-white/[0.04] hover:text-white/70'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Right Side: Level + Logout */}
        <div className="flex items-center gap-2.5">
          {/* Level Badge */}
          <div className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-1.5">
            <span className="text-base">{currentLevel.icon}</span>
            <div className="hidden sm:block">
              <p className="text-[11px] font-semibold text-white/80">Nv. {currentLevel.level}</p>
              <p className="text-[10px] text-white/30">{currentLevel.title}</p>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={() => {
              if (window.confirm('Deseja realmente zerar todo o seu progresso de gamificação? (As tarefas não serão excluídas)')) {
                resetProgress();
              }
            }}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[13px] text-white/30 transition-all hover:bg-danger/10 hover:text-danger-light"
            title="Zerar Progresso"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Zerar</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
