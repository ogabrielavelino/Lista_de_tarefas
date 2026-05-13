import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, CheckCircle2, Clock, Target, Trophy } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';
import { CATEGORIES, PRIORITIES, BADGES } from '../utils/constants';
import { getCurrentLevel } from '../utils/gamification';

export default function AnalyticsPage() {
  const { tasks, gamification } = useTaskContext();
  const currentLevel = getCurrentLevel(gamification.totalXP);

  const stats = useMemo(() => {
    const completed = tasks.filter(t => t.completed);
    const pending = tasks.filter(t => !t.completed);
    const overdue = pending.filter(t => t.dueDate && new Date(t.dueDate + 'T23:59:59') < new Date());
    const rate = tasks.length > 0 ? Math.round((completed.length / tasks.length) * 100) : 0;
    return { total: tasks.length, completed: completed.length, pending: pending.length, overdue: overdue.length, rate };
  }, [tasks]);

  const categoryData = useMemo(() => {
    return CATEGORIES.map(cat => ({
      name: cat.label,
      total: tasks.filter(t => t.category === cat.id).length,
      concluidas: tasks.filter(t => t.category === cat.id && t.completed).length,
      color: cat.color,
    })).filter(d => d.total > 0);
  }, [tasks]);

  const priorityData = useMemo(() => {
    return PRIORITIES.map(pri => ({
      name: pri.label,
      value: tasks.filter(t => t.priority === pri.id).length,
      color: pri.color,
    })).filter(d => d.value > 0);
  }, [tasks]);

  const allBadges = BADGES;
  const earnedBadgeIds = gamification.badges || [];

  const StatCard = ({ icon: Icon, label, value, color, sub }) => (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ backgroundColor: `${color}12` }}>
          <Icon className="h-4.5 w-4.5" style={{ color }} />
        </div>
        <div>
          <p className="text-xl font-bold text-white/90">{value}</p>
          <p className="text-[11px] text-white/30">{label}</p>
          {sub && <p className="text-[10px] text-danger-light/70">{sub}</p>}
        </div>
      </div>
    </div>
  );

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border border-white/[0.08] bg-space-800/95 px-3 py-2 shadow-xl backdrop-blur-sm">
          <p className="text-[11px] font-semibold text-white/80">{label}</p>
          {payload.map((p, i) => (
            <p key={i} className="text-[11px] text-white/40">
              {p.name}: <span className="font-semibold" style={{ color: p.color }}>{p.value}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-white/90 tracking-[-0.01em]">Análises</h2>
        <p className="text-[13px] text-white/30">Acompanhe seu progresso e desempenho.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <StatCard icon={Target} label="Total" value={stats.total} color="#3B82F6" />
        <StatCard icon={CheckCircle2} label="Concluídas" value={stats.completed} color="#10B981" />
        <StatCard icon={Clock} label="Pendentes" value={stats.pending} color="#F59E0B" sub={stats.overdue > 0 ? `${stats.overdue} atrasada(s)` : null} />
        <StatCard icon={TrendingUp} label="Taxa" value={`${stats.rate}%`} color="#06B6D4" />
      </div>

      {/* Charts Row */}
      <div className="grid gap-3 lg:grid-cols-2">
        {/* Category Bar Chart */}
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
          <h3 className="mb-4 text-[13px] font-semibold text-white/60">Por Categoria</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={categoryData}>
                <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.25)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.25)', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="total" name="Total" fill="#3B82F6" radius={[4, 4, 0, 0]} opacity={0.7} />
                <Bar dataKey="concluidas" name="Concluídas" fill="#10B981" radius={[4, 4, 0, 0]} opacity={0.7} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="py-12 text-center text-[13px] text-white/20">Sem dados</p>
          )}
        </div>

        {/* Priority Pie Chart */}
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
          <h3 className="mb-4 text-[13px] font-semibold text-white/60">Por Prioridade</h3>
          {priorityData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={priorityData} cx="50%" cy="50%" innerRadius={50} outerRadius={78} paddingAngle={3} dataKey="value">
                  {priorityData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} stroke="transparent" opacity={0.8} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="py-12 text-center text-[13px] text-white/20">Sem dados</p>
          )}
          {priorityData.length > 0 && (
            <div className="mt-2 flex justify-center gap-4">
              {priorityData.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: d.color, opacity: 0.8 }} />
                  <span className="text-[11px] text-white/30">{d.name} ({d.value})</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Badges Grid */}
      <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
        <h3 className="mb-4 text-[13px] font-semibold text-white/60">Conquistas</h3>
        <div className="mb-4 flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/[0.04] p-3">
          <span className="text-2xl">{currentLevel.icon}</span>
          <div>
            <p className="text-sm font-semibold text-white/80">{currentLevel.title} <span className="text-white/25 font-normal">· Nível {currentLevel.level}</span></p>
            <p className="text-[11px] text-white/25">{gamification.totalXP.toLocaleString()} XP · {gamification.totalCompleted} concluídas · {gamification.streak} dias de streak</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
          {allBadges.map((badge) => {
            const isEarned = earnedBadgeIds.includes(badge.id);
            return (
              <div key={badge.id}
                className={`flex flex-col items-center gap-1.5 rounded-xl p-3 transition-all ${
                  isEarned ? 'bg-neon-blue/8 border border-neon-blue/15' : 'bg-white/[0.02] border border-white/[0.03] opacity-30'
                }`}
                title={badge.description}
              >
                <span className="text-xl">{badge.icon}</span>
                <span className="text-[10px] font-medium text-white/50 text-center leading-tight">{badge.title}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
