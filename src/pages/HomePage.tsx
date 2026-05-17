import { useState } from 'react';
import { format, isToday, parseISO } from 'date-fns';
import { CheckCircle2, Circle, Clock, Plus, Edit2, Trash2, StickyNote } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Task, UserProfile } from '../types';

interface HomePageProps {
  tasks: Task[];
  user: UserProfile;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onEditTask: (task: Task) => void;
  onAddTask: () => void;
}

export default function HomePage({ tasks, user, onToggleTask, onDeleteTask, onEditTask, onAddTask }: HomePageProps) {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed'>('upcoming');
  const todayTasks = tasks.filter(t => isToday(parseISO(t.dueDate)) && !t.completed);
  
  const upcomingTasks = tasks
    .filter(t => !t.completed)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  
  const completedTasks = tasks
    .filter(t => t.completed)
    .sort((a, b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime());

  const currentTasks = activeTab === 'upcoming' ? upcomingTasks : completedTasks;
  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-priority-high bg-priority-high/10 border-priority-high/20';
      case 'Medium': return 'text-priority-medium bg-priority-medium/10 border-priority-medium/20';
      case 'Low': return 'text-priority-low bg-priority-low/10 border-priority-low/20';
      default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-heading">
            Good Morning, {user.name}
          </h1>
          <p className="text-gray-900 text-sm font-medium mt-1">Ready for your study session?</p>
        </div>
        <img 
          src={user.avatar} 
          alt={user.name} 
          className="w-14 h-14 rounded-2xl object-cover border-4 border-white shadow-xl"
        />
      </header>

      {/* Progress Card */}
      <div className="bg-brand rounded-[2.5rem] p-8 text-white shadow-2xl shadow-brand/30 relative overflow-hidden group">
        <div className="relative z-10">
          <span className="text-caption text-white/70">Weekly Mastery</span>
          <h2 className="text-3xl font-display font-bold mt-2">{completedCount}/{totalCount} Tasks</h2>
          <div className="mt-5 h-2.5 bg-white/20 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              className="h-full bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.7)]"
            />
          </div>
          <div className="flex justify-between items-end mt-4">
            <p className="text-sm font-medium opacity-90">{progressPercent === 100 ? "Amazing work!" : "Keep pushing forward!"}</p>
            <span className="text-2xl font-display font-bold">{Math.round(progressPercent)}%</span>
          </div>
        </div>
        {/* Animated Decor */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" 
        />
      </div>

      {/* Today's Tasks */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl text-heading">Today's Schedule</h3>
          <button 
            onClick={onAddTask}
            className="text-brand text-sm font-bold hover:underline flex items-center gap-1.5 px-3 py-1.5 bg-brand/5 rounded-xl transition-all hover:bg-brand/10"
          >
            <Plus size={16} /> New Goal
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {todayTasks.length > 0 ? (
            todayTasks.map((task, idx) => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onToggle={() => onToggleTask(task.id)} 
                onEdit={() => onEditTask(task)}
                onDelete={() => onDeleteTask(task.id)}
                index={idx} 
              />
            ))
          ) : (
            <div className="md:col-span-2 text-center py-10 soft-card border-dashed">
              <p className="text-gray-900 font-medium italic">No goals set for today. Add one to get started!</p>
            </div>
          )}
        </div>
      </section>

      {/* All Tasks */}
      <section className="space-y-4 pb-12">
        <div className="flex items-center justify-between">
          <h3 className="text-xl text-heading">All Study Goals</h3>
          <div className="flex bg-gray-100 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('upcoming')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === 'upcoming' ? "bg-white text-brand shadow-sm" : "text-gray-400 hover:text-gray-600"
              )}
            >
              Upcoming
            </button>
            <button 
              onClick={() => setActiveTab('completed')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === 'completed' ? "bg-white text-brand shadow-sm" : "text-gray-400 hover:text-gray-600"
              )}
            >
              Completed
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {currentTasks.length > 0 ? (
            currentTasks.map((task, idx) => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onToggle={() => onToggleTask(task.id)} 
                onEdit={() => onEditTask(task)}
                onDelete={() => onDeleteTask(task.id)}
                index={idx} 
              />
            ))
          ) : (
            <div className="text-center py-10 soft-card border-dashed">
              <p className="text-gray-900 font-medium italic">
                {activeTab === 'upcoming' ? "No upcoming goals." : "No completed goals yet."}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

interface TaskItemProps {
  task: Task;
  onToggle: () => void;
  onEdit: (e: React.MouseEvent) => void;
  onDelete: (e: React.MouseEvent) => void;
  index: number;
}

function TaskItem({ task, onToggle, onEdit, onDelete, index }: TaskItemProps) {
  const getBadgeColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-priority-high/10 text-priority-high border-priority-high/20';
      case 'Medium': return 'bg-priority-medium/10 text-priority-medium border-priority-medium/20';
      case 'Low': return 'bg-priority-low/10 text-priority-low border-priority-low/20';
      default: return 'bg-gray-100 text-gray-500 border-gray-200';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.08 }}
      className="soft-card flex items-center gap-4 group cursor-pointer hover:border-brand/30 transition-all shadow-sm hover:shadow-lg"
      onClick={onToggle}
    >
      <button 
        className="text-brand transition-all transform active:scale-75 flex-shrink-0"
        onClick={(e) => { e.stopPropagation(); onToggle(); }}
      >
        {task.completed ? (
          <CheckCircle2 size={28} className="fill-brand text-white shadow-lg shadow-brand/20 rounded-full" />
        ) : (
          <Circle size={28} className="text-gray-300 group-hover:text-brand transition-colors stroke-[1.5]" />
        )}
      </button>
      <div className={cn("flex-1", task.completed && "opacity-40 grayscale")}>
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <span className={cn("text-[9px] font-black uppercase tracking-[0.15em] px-2 py-0.5 rounded-full border", getBadgeColor(task.priority))}>
              {task.priority}
            </span>
            <span className="text-[10px] font-black text-brand uppercase tracking-widest">{task.subject}</span>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={(e) => { e.stopPropagation(); onEdit(e); }}
              className="p-1.5 text-gray-400 hover:text-brand hover:bg-brand/5 rounded-lg transition-colors"
            >
              <Edit2 size={14} />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete(e); }}
              className="p-1.5 text-gray-400 hover:text-priority-high hover:bg-priority-high/5 rounded-lg transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
        <h4 className={cn("text-base font-bold text-black transition-all leading-tight mb-1", task.completed && "line-through")}>
          {task.title}
        </h4>
        {task.notes && (
          <p className="text-[11px] text-gray-600 mb-2 bg-gray-50 p-2 rounded-lg border border-gray-100 flex items-start gap-1.5 break-words">
            <StickyNote size={12} className="text-brand shrink-0 mt-0.5" />
            {task.notes}
          </p>
        )}
        <div className="flex items-center gap-1.5 text-[9px] font-black text-gray-900 uppercase tracking-widest">
          <Clock size={10} className="text-brand" />
          {format(parseISO(task.dueDate), 'MMM d • h:mm a')}
        </div>
      </div>
    </motion.div>
  );
}
