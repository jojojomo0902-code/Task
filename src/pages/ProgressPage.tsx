import { useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { motion } from 'motion/react';
import { Target, Trophy, Clock, Zap } from 'lucide-react';
import { Task } from '../types';

interface ProgressPageProps {
  tasks: Task[];
}

export default function ProgressPage({ tasks }: ProgressPageProps) {
  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.length - completedCount;
  const completionRate = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  // Mock data for weekly chart
  const weeklyData = [
    { day: 'Mon', completed: 4 },
    { day: 'Tue', completed: 3 },
    { day: 'Wed', completed: 6 },
    { day: 'Thu', completed: 8 },
    { day: 'Fri', completed: 4 },
    { day: 'Sat', completed: 2 },
    { day: 'Sun', completed: 1 },
  ];

  // Subject distribution
  const subjectData = useMemo(() => {
    const counts: Record<string, number> = {};
    if (tasks.length === 0) return [{ name: 'None', value: 1 }];
    tasks.forEach(t => {
      counts[t.subject] = (counts[t.subject] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [tasks]);

  const COLORS = ['#8B5CF6', '#F472B6', '#F97316', '#10B981', '#EF4444', '#3B82F6'];

  const stats = [
    { label: 'Victory', value: completedCount, color: 'text-brand', bg: 'bg-brand/10', icon: Trophy },
    { label: 'Pending', value: pendingCount, color: 'text-orange-500', bg: 'bg-orange-50', icon: Clock },
    { label: 'Focus', value: '84%', color: 'text-blue-500', bg: 'bg-blue-50', icon: Zap },
  ];

  return (
    <div className="space-y-8 pb-16">
      <header>
        <h1 className="text-3xl text-heading">Your Progress</h1>
        <p className="text-gray-900 text-sm font-medium mt-1">See how much you've achieved</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="soft-card p-4 flex flex-col items-center text-center border-white/60">
              <div className={`p-3 rounded-2xl mb-2 ${stat.bg} ${stat.color} shadow-sm px-4`}>
                <Icon size={20} />
              </div>
              <span className="text-2xl font-display font-black text-black">{stat.value}</span>
              <span className="text-[10px] text-gray-900 font-bold uppercase tracking-widest mt-1">{stat.label}</span>
            </div>
          );
        })}
      </div>

      {/* Main Progress Bar */}
      <div className="soft-card p-8 border-brand/5 shadow-xl shadow-brand/5">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg text-heading flex items-center gap-3">
            <Target size={22} className="text-brand" /> Weekly Goal
          </h3>
          <span className="text-brand text-2xl font-black">{completionRate}%</span>
        </div>
        <div className="h-6 bg-brand-soft/50 rounded-full overflow-hidden p-1 border border-brand/10 shadow-inner">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${completionRate}%` }}
            className="h-full bg-brand rounded-full transition-all duration-1000 shadow-[0_0_12px_rgba(139,92,246,0.3)] relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] animate-[shimmer_2s_infinite]" />
          </motion.div>
        </div>
        <p className="text-sm text-center text-gray-900 mt-6 font-medium italic">
          "{completedCount} of {tasks.length} tasks crushed. {completionRate === 100 ? "Flawless victory!" : "You're doing great!"}"
        </p>
      </div>

      {/* Activity Chart */}
      <div className="soft-card h-[320px] p-6">
        <h3 className="text-lg text-heading mb-8">Performance History</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
            <XAxis 
              dataKey="day" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 11, fill: '#6B7280', fontWeight: 600 }} 
            />
            <YAxis hide />
            <Tooltip 
              cursor={{ fill: '#F8F7FF' }}
              contentStyle={{ border: 'none', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 'bold' }}
            />
            <Bar dataKey="completed" fill="#8B5CF6" radius={[6, 6, 0, 0]} barSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Subject Split */}
      <div className="soft-card p-6">
        <h3 className="text-lg text-heading mb-6">Subject Mastery</h3>
        <div className="flex items-center gap-4">
          <div className="w-1/2 h-[180px]">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={subjectData}
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {subjectData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(255,255,255,0.5)" strokeWidth={2} />
                    ))}
                  </Pie>
                </PieChart>
             </ResponsiveContainer>
          </div>
          <div className="w-1/2 space-y-3">
            {subjectData.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-800 truncate leading-none">{item.name}</span>
                  <span className="text-[10px] font-bold text-gray-900 mt-1 uppercase">{item.value} {item.value === 1 ? 'Task' : 'Tasks'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
