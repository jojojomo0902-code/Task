import { useState, useEffect } from 'react';
import { Home, Calendar as CalendarIcon, Plus, BarChart2, User, Play, Pause, RotateCcw, Smartphone, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { Page, Task, UserProfile } from './types';

// Pages
import HomePage from './pages/HomePage';
import CalendarPage from './pages/CalendarPage';
import AddTaskPage from './pages/AddTaskPage';
import ProgressPage from './pages/ProgressPage';
import ProfilePage from './pages/ProfilePage';
import { AuthPage } from './pages/AuthPage';

const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Biology Chapter 4 Summary',
    subject: 'Biology',
    dueDate: new Date().toISOString(),
    priority: 'High',
    completed: false,
    reminder: true,
    notes: 'Focus on cell membranes'
  },
  {
    id: '2',
    title: 'Math Assignment 3',
    subject: 'Math',
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    priority: 'Medium',
    completed: false,
    reminder: false
  },
  {
    id: '3',
    title: 'History Essay Draft',
    subject: 'History',
    dueDate: new Date(Date.now() - 86400000).toISOString(),
    priority: 'High',
    completed: true,
    reminder: true
  }
];

const INITIAL_USER: UserProfile = {
  name: 'Sarah',
  school: 'Stanford University',
  goal: 'Finish 20 tasks this week',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop'
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('studysync_auth') === 'true';
  });
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('studysync_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [subjects, setSubjects] = useState<string[]>(['Math', 'Biology', 'History', 'Physics', 'Chemistry', 'Linguistics', 'Art']);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');

  const addSubject = (newSubject: string) => {
    if (newSubject && !subjects.includes(newSubject)) {
      setSubjects(prev => [...prev, newSubject]);
    }
  };

  const updateUser = (updates: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  // Pomodoro State
  const [timer, setTimer] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((timer) => timer - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsActive(false);
      // Optional: Add notification or sound
    }
    return () => clearInterval(interval);
  }, [isActive, timer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    localStorage.setItem('studysync_auth', String(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('studysync_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const login = () => setIsAuthenticated(true);
  const logout = () => {
    setIsAuthenticated(false);
    setCurrentPage('home');
  };

  const addTask = (task: Task) => {
    setTasks(prev => [task, ...prev]);
    setCurrentPage('home');
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const editTask = (updatedTask: Task) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return (
        <HomePage 
          tasks={tasks} 
          user={user} 
          onToggleTask={toggleTask} 
          onDeleteTask={deleteTask}
          onEditTask={(task) => {
            setEditingTask(task);
            setCurrentPage('add');
          }}
          onAddTask={() => {
            setEditingTask(null);
            setCurrentPage('add');
          }} 
        />
      );
      case 'calendar': return <CalendarPage tasks={tasks} />;
      case 'add': return (
        <AddTaskPage 
          onAddTask={(task) => {
            if (editingTask) {
              editTask(task);
            } else {
              addTask(task);
            }
            setEditingTask(null);
          }} 
          onCancel={() => {
            setEditingTask(null);
            setCurrentPage('home');
          }}
          initialTask={editingTask || undefined}
          subjects={subjects}
          onAddSubject={addSubject}
        />
      );
      case 'progress': return <ProgressPage tasks={tasks} />;
      case 'profile': return <ProfilePage user={user} onUpdateUser={updateUser} onLogout={logout} />;
      default: return (
        <HomePage 
          tasks={tasks} 
          user={user} 
          onToggleTask={toggleTask} 
          onDeleteTask={deleteTask}
          onEditTask={(task) => {
            setEditingTask(task);
            setCurrentPage('add');
          }}
          onAddTask={() => {
            setEditingTask(null);
            setCurrentPage('add');
          }} 
        />
      );
    }
  };

  const navItems = [
    { id: 'home' as Page, icon: Home, label: 'Home' },
    { id: 'calendar' as Page, icon: CalendarIcon, label: 'Calendar' },
    { id: 'add' as Page, icon: Plus, label: 'Add', isCenter: true },
    { id: 'progress' as Page, icon: BarChart2, label: 'Progress' },
    { id: 'profile' as Page, icon: User, label: 'Profile' },
  ];

  if (!isAuthenticated) {
    return <AuthPage onLogin={login} />;
  }

  const activeTasks = tasks.filter(t => !t.completed).length;

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col">
      {/* View Switcher - Top Bar */}
      <div className="sticky top-0 z-[100] w-full flex justify-center py-2 px-4 pointer-events-none">
        <div className="bg-black/90 backdrop-blur-md rounded-full p-1.5 flex gap-1.5 pointer-events-auto shadow-2xl border border-white/10">
          <button 
            onClick={() => setViewMode('desktop')}
            className={cn(
              "px-3 py-1.5 rounded-full transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest",
              viewMode === 'desktop' ? "bg-white text-black" : "text-gray-500 hover:text-white"
            )}
          >
            <Monitor size={14} />
            <span className="hidden sm:inline">Desktop</span>
          </button>
          <button 
            onClick={() => setViewMode('mobile')}
            className={cn(
              "px-3 py-1.5 rounded-full transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest",
              viewMode === 'mobile' ? "bg-white text-black" : "text-gray-500 hover:text-white"
            )}
          >
            <Smartphone size={14} />
            <span className="hidden sm:inline">Mobile App</span>
          </button>
        </div>
      </div>

      <div className={cn(
        "flex-1 flex",
        viewMode === 'mobile' ? "items-center justify-center py-10" : "bg-transparent"
      )}>
        {viewMode === 'mobile' ? (
          /* Mobile Frame Wrapper */
          <div className="relative mx-auto w-[375px] h-[750px] bg-white rounded-[3rem] shadow-[0_0_0_12px_#000,0_0_0_15px_#111,0_30px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden border-[8px] border-black">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-50 flex items-end justify-center pb-1">
              <div className="w-12 h-1 bg-gray-800 rounded-full mb-1"></div>
            </div>
            
            {/* App Content inside Frame */}
            <div className="h-full w-full overflow-y-auto overflow-x-hidden bg-white pt-6 pb-24">
              <main className="px-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPage}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {renderPage()}
                  </motion.div>
                </AnimatePresence>
              </main>

              {/* Mobile Floating Bottom Nav (Inside Frame) */}
              <nav className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] bg-white/70 backdrop-blur-xl border border-gray-100 rounded-2xl h-20 px-8 flex items-center justify-between shadow-2xl z-40">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;

                  if (item.isCenter) {
                    return (
                      <button
                        key={item.id}
                        onClick={() => setCurrentPage('add')}
                        className={cn(
                          "w-12 h-12 rounded-full bg-brand flex items-center justify-center text-white shadow-lg shadow-brand/30 -mt-8 transition-transform active:scale-95",
                          isActive && "ring-4 ring-brand/20"
                        )}
                      >
                        <Plus size={28} />
                      </button>
                    );
                  }

                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentPage(item.id)}
                      className={cn(
                        "flex flex-col items-center gap-1 transition-all duration-200",
                        isActive ? "text-brand" : "text-gray-400"
                      )}
                    >
                      <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                    </button>
                  );
                })}
              </nav>
              
              {/* Home Indicator */}
              <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-28 h-1 bg-gray-200 rounded-full z-50"></div>
            </div>
          </div>
        ) : (
          /* Desktop Original Layout */
          <div className="flex w-full">
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex w-72 bg-white/70 backdrop-blur-xl border-r border-gray-200 flex-col py-10 px-6 sticky top-0 h-screen">
              <div className="flex items-center justify-between mb-12 px-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center shadow-lg shadow-brand/20">
                    <Plus size={20} className="text-white" />
                  </div>
                  <span className="text-xl font-display font-black text-heading uppercase tracking-tighter">StudySync</span>
                </div>
              </div>

              <nav className="space-y-2 flex-1">
                {navItems.filter(item => !item.isCenter).map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentPage(item.id)}
                      className={cn(
                        "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all font-bold text-sm",
                        isActive 
                          ? "bg-brand text-white shadow-xl shadow-brand/20" 
                          : "text-gray-400 hover:bg-gray-50 hover:text-gray-600"
                      )}
                    >
                      <Icon size={20} />
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              {/* Sidebar Power Features */}
              <div className="space-y-4">
                <div className="p-5 bg-brand-soft/50 rounded-3xl border border-brand/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-black text-brand uppercase tracking-widest">Focus Mode</span>
                    <span className="text-xs font-mono font-bold text-brand">{formatTime(timer)}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <button 
                      onClick={() => setIsActive(!isActive)}
                      className="p-2 bg-brand text-white rounded-lg shadow-md hover:scale-105 active:scale-95 transition-all"
                    >
                      {isActive ? <Pause size={14} /> : <Play size={14} />}
                    </button>
                    <button 
                      onClick={() => { setTimer(25 * 60); setIsActive(false); }}
                      className="p-2 bg-white text-brand rounded-lg shadow-sm hover:scale-105 active:scale-95 transition-all"
                    >
                      <RotateCcw size={14} />
                    </button>
                  </div>
                </div>

                <div className="px-4 py-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Status: Ready</span>
                  </div>
                  <p className="text-sm font-bold text-gray-900">{activeTasks} tasks pending</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <button 
                  onClick={() => setCurrentPage('add')}
                  className="w-full bg-brand text-white font-black py-4 rounded-2xl hover:bg-brand-dark transition-all flex items-center justify-center gap-2 shadow-xl shadow-brand/10"
                >
                  <Plus size={20} />
                  New Goal
                </button>
              </div>
            </aside>

            <main className="flex-1 max-w-5xl mx-auto w-full px-6 pt-10 pb-32 md:pb-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPage}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {renderPage()}
                </motion.div>
              </AnimatePresence>
            </main>

            {/* Mobile Floating Bottom Nav (Original Desktop View) */}
            <nav className="floating-nav md:hidden">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;

                if (item.isCenter) {
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentPage('add')}
                      className={cn(
                        "w-12 h-12 rounded-full bg-brand flex items-center justify-center text-white shadow-lg shadow-brand/30 -mt-8 transition-transform active:scale-95",
                        isActive && "ring-4 ring-brand/20"
                      )}
                    >
                      <Plus size={28} />
                    </button>
                  );
                }

                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={cn(
                      "flex flex-col items-center gap-1 transition-colors relative transition-all duration-200",
                      isActive ? "text-brand" : "text-gray-400 hover:text-gray-600"
                    )}
                  >
                    <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                    {isActive && (
                      <motion.div 
                        layoutId="activeTabDesktop"
                        className="absolute -bottom-1.5 w-1 h-1 rounded-full bg-brand"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}

