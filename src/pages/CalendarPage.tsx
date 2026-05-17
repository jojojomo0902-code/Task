import { useState } from 'react';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays, 
  eachDayOfInterval,
  parseISO
} from 'date-fns';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { cn } from '../lib/utils';
import { Task } from '../types';

interface CalendarPageProps {
  tasks: Task[];
}

export default function CalendarPage({ tasks }: CalendarPageProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const onDateClick = (day: Date) => {
    setSelectedDate(day);
  };

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = eachDayOfInterval({ start: startDate, end: endDate });
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const selectedTasks = tasks.filter(task => isSameDay(parseISO(task.dueDate), selectedDate));

  const getTaskDots = (day: Date) => {
    const dayTasks = tasks.filter(task => isSameDay(parseISO(task.dueDate), day));
    return dayTasks.slice(0, 3).map(task => {
      let color = "bg-brand ring-1 ring-white";
      if (task.priority === 'High') color = "bg-priority-high ring-1 ring-white";
      if (task.priority === 'Medium') color = "bg-priority-medium ring-1 ring-white";
      if (task.priority === 'Low') color = "bg-priority-low ring-1 ring-white";
      return <div key={task.id} className={cn("w-1.5 h-1.5 rounded-full shadow-sm", color)} />;
    });
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl text-heading">Calendar</h1>
        <p className="text-gray-900 text-sm font-medium mt-1">Organize your study schedule</p>
      </header>

      {/* Calendar Header */}
      <div className="soft-card p-6 shadow-xl shadow-brand/5">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-display font-black text-black uppercase tracking-tight">{format(currentMonth, 'MMMM yyyy')}</h2>
          <div className="flex gap-3">
            <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-xl transition-all active:scale-90 bg-gray-50 text-gray-600">
              <ChevronLeft size={20} />
            </button>
            <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-xl transition-all active:scale-90 bg-gray-50 text-gray-600">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Days Header */}
        <div className="grid grid-cols-7 mb-4">
          {dayLabels.map(day => (
            <div key={day} className="text-center text-[10px] uppercase font-black text-gray-900 tracking-[0.2em]">
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-y-3 gap-x-1">
          {days.map((day, idx) => {
            const isSelected = isSameDay(day, selectedDate);
            const isCurrentMonth = isSameMonth(day, monthStart);
            const isTodayDate = isSameDay(day, new Date());

            return (
              <div 
                key={idx}
                onClick={() => onDateClick(day)}
                className={cn(
                  "relative h-14 flex flex-col items-center justify-center cursor-pointer rounded-2xl transition-all duration-300",
                  isSelected ? "bg-brand text-white shadow-xl shadow-brand/30 scale-105 z-10 font-bold" : "hover:bg-brand/5 text-gray-700",
                  !isCurrentMonth && !isSelected && "opacity-20 translate-y-0.5"
                )}
              >
                <span className={cn(
                  "text-sm font-bold transition-all",
                  isTodayDate && !isSelected && "text-brand underline decoration-brand/50 underline-offset-4"
                )}>
                  {format(day, 'd')}
                </span>
                
                <div className="flex gap-0.5 mt-2 h-1.5 items-center justify-center">
                  {!isSelected && getTaskDots(day)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Day View */}
      <section className="space-y-4">
        <h3 className="text-xl text-heading">
          {isSameDay(selectedDate, new Date()) ? "Today's Schedule" : format(selectedDate, 'MMMM d')}
        </h3>
        
        <div className="space-y-4 pb-12">
          {selectedTasks.length > 0 ? (
            selectedTasks.map(task => (
              <div key={task.id} className="soft-card flex items-center justify-between group hover:shadow-xl transition-all">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-3 h-3 rounded-full ring-4 ring-white shadow-sm",
                    task.priority === 'High' ? "bg-priority-high" : 
                    task.priority === 'Medium' ? "bg-priority-medium" : "bg-priority-low"
                  )} />
                  <div>
                    <h4 className="text-base font-bold text-black leading-tight">{task.title}</h4>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-900 mt-1">
                      <Clock size={12} className="text-brand" />
                      {format(parseISO(task.dueDate), 'h:mm a')} • {task.subject}
                    </div>
                  </div>
                </div>
                <div className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm",
                  task.completed ? "bg-gray-100 text-gray-900" : "bg-brand/10 text-brand"
                )}>
                  {task.completed ? "Done" : "Pending"}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 soft-card bg-white/20 border-dashed">
              <p className="text-gray-900 font-bold italic tracking-wide">No study sessions planned for this day.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
