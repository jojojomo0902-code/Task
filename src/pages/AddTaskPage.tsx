import { useState } from 'react';
import React from 'react';
import { X, Calendar, Book, Flag, StickyNote, Bell, Plus } from 'lucide-react';
import { Priority, Task } from '../types';
import { cn } from '../lib/utils';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';

interface AddTaskPageProps {
  onAddTask: (task: Task) => void;
  onCancel: () => void;
  initialTask?: Task;
  subjects: string[];
  onAddSubject: (s: string) => void;
}

const PRIORITIES: Priority[] = ['High', 'Medium', 'Low'];

export default function AddTaskPage({ onAddTask, onCancel, initialTask, subjects, onAddSubject }: AddTaskPageProps) {
  const [title, setTitle] = useState(initialTask?.title || '');
  const [subject, setSubject] = useState(initialTask?.subject || (subjects.includes('Math') ? 'Math' : subjects[0]));
  const [dueDate, setDueDate] = useState(initialTask?.dueDate || format(new Date(), "yyyy-MM-dd'T'HH:mm"));
  const [priority, setPriority] = useState<Priority>(initialTask?.priority || 'Medium');
  const [notes, setNotes] = useState(initialTask?.notes || '');
  const [reminder, setReminder] = useState(initialTask?.reminder ?? true);
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [customSubject, setCustomSubject] = useState('');

  const handleAddCustomSubject = () => {
    if (customSubject.trim()) {
      onAddSubject(customSubject.trim());
      setSubject(customSubject.trim());
      setCustomSubject('');
      setShowOtherInput(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const taskData: Task = {
      id: initialTask?.id || Math.random().toString(36).substring(7),
      title,
      subject,
      dueDate,
      priority,
      notes,
      completed: initialTask?.completed || false,
      reminder
    };

    onAddTask(taskData);
  };

  const getPriorityStyle = (p: Priority) => {
    switch (p) {
      case 'High': return 'bg-priority-high text-white shadow-lg shadow-priority-high/30 ring-2 ring-white';
      case 'Medium': return 'bg-priority-medium text-white shadow-lg shadow-priority-medium/30 ring-2 ring-white';
      case 'Low': return 'bg-priority-low text-white shadow-lg shadow-priority-low/30 ring-2 ring-white';
    }
  };

  return (
    <div className="space-y-8 pb-16">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl text-heading">{initialTask ? 'Update Goal' : 'New Goal'}</h1>
        <button onClick={onCancel} className="p-2.5 bg-white shadow-sm rounded-2xl hover:bg-gray-50 transition-all active:scale-90 border border-gray-100 text-gray-900 hover:text-black">
          <X size={20} />
        </button>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Title Input */}
        <div className="space-y-3">
          <label className="text-caption ml-1 tracking-widest">Task Title</label>
          <input
            type="text"
            placeholder="e.g., Biology Lab Report"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-[1.5rem] p-5 text-black font-bold placeholder:text-gray-300 focus:ring-4 focus:ring-brand/10 outline-none transition-all shadow-sm"
            required
            autoFocus
          />
        </div>

        {/* Subject Select */}
        <div className="space-y-3">
          <label className="text-caption ml-1 flex items-center gap-2 tracking-widest text-gray-900 border-b border-gray-100 pb-2">
            <Book size={14} className="text-brand" /> Subject
          </label>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {subjects.map(s => (
              <button
                key={s}
                type="button"
                onClick={() => setSubject(s)}
                className={cn(
                  "px-5 py-2.5 rounded-2xl text-xs font-black border transition-all uppercase tracking-widest",
                  subject === s 
                    ? "bg-brand text-white border-brand shadow-xl shadow-brand/20 scale-105" 
                    : "bg-white border-gray-200 text-gray-900 hover:bg-gray-50 hover:text-brand"
                )}
              >
                {s}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowOtherInput(true)}
              className={cn(
                "px-5 py-2.5 rounded-2xl text-xs font-black border border-dashed transition-all uppercase tracking-widest bg-white border-gray-200 text-brand hover:bg-brand/5 flex items-center gap-2"
              )}
            >
              <Plus size={14} /> Other
            </button>
          </div>
        </div>

        {/* Custom Subject Modal */}
        <AnimatePresence>
          {showOtherInput && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl space-y-6"
              >
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-display font-black text-black">New Subject</h3>
                  <p className="text-sm text-gray-600">What's the course name?</p>
                </div>
                <input 
                  type="text" 
                  value={customSubject}
                  onChange={(e) => setCustomSubject(e.target.value)}
                  placeholder="e.g., Programming"
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-5 text-black font-bold focus:ring-4 focus:ring-brand/10 outline-none"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleAddCustomSubject()}
                />
                <div className="flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setShowOtherInput(false)}
                    className="flex-1 py-4 bg-gray-100 text-gray-900 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-gray-200 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="button"
                    onClick={handleAddCustomSubject}
                    className="flex-1 py-4 bg-brand text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-brand/20 hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    Add
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 gap-8">
          {/* Date & Time */}
          <div className="space-y-3">
            <label className="text-caption ml-1 flex items-center gap-2 tracking-widest">
              <Calendar size={14} className="text-brand" /> Due Date
            </label>
            <input
              type="datetime-local"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-black font-bold outline-none focus:ring-4 focus:ring-brand/10 shadow-sm"
            />
          </div>

          {/* Priority */}
          <div className="space-y-3">
            <label className="text-caption ml-1 flex items-center gap-2 tracking-widest">
              <Flag size={14} className="text-brand" /> Priority Level
            </label>
            <div className="grid grid-cols-3 gap-3">
              {PRIORITIES.map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={cn(
                    "py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all flex flex-col items-center justify-center gap-2",
                    priority === p 
                      ? getPriorityStyle(p) + " border-transparent" 
                      : "bg-white border-gray-100 text-gray-900 hover:border-brand/20"
                  )}
                >
                   {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-3">
          <label className="text-caption ml-1 flex items-center gap-2 tracking-widest">
            <StickyNote size={14} className="text-brand" /> Additional Notes
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Steps to complete or useful links..."
            className="w-full bg-white border border-gray-200 rounded-[1.5rem] p-5 text-black font-medium placeholder:text-gray-300 focus:ring-4 focus:ring-brand/10 outline-none h-32 resize-none shadow-sm"
          />
        </div>

        {/* Reminder Toggle */}
        <div className="flex items-center justify-between soft-card p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-brand/10 text-brand rounded-2xl">
              <Bell size={24} />
            </div>
            <div>
              <p className="text-base font-black text-black uppercase tracking-tight">Notification</p>
              <p className="text-[10px] font-black text-gray-900 tracking-widest uppercase">Get alerted before deadline</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setReminder(!reminder)}
            className={cn(
              "w-14 h-7 rounded-full transition-all relative border-2",
              reminder ? "bg-brand border-brand" : "bg-gray-100 border-gray-100"
            )}
          >
            <div className={cn(
              "absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-md",
              reminder ? "left-8 scale-110" : "left-1"
            )} />
          </button>
        </div>

        {/* Action Button */}
        <button
          type="submit"
          className="w-full bg-brand text-white font-black py-5 rounded-[2rem] shadow-2xl shadow-brand/30 transition-all active:scale-95 text-lg uppercase tracking-widest"
        >
          Schedule Study
        </button>
      </form>
    </div>
  );
}
