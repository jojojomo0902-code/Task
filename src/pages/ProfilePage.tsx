import { Settings, LogOut, Bell, Shield, HelpCircle, ChevronRight, Award, Edit3, Target } from 'lucide-react';
import { UserProfile } from '../types';
import { cn } from '../lib/utils';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ProfilePageProps {
  user: UserProfile;
  onUpdateUser: (updates: Partial<UserProfile>) => void;
  onLogout: () => void;
}

export default function ProfilePage({ user, onUpdateUser, onLogout }: ProfilePageProps) {
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [tempGoal, setTempGoal] = useState(user.goal);

  const menuItems = [
    { icon: Bell, label: 'Notifications', color: 'text-brand bg-brand/10', desc: 'Manage your alerts' },
    { icon: Shield, label: 'Security & Privacy', color: 'text-blue-500 bg-blue-50', desc: 'Secure your study data' },
    { icon: HelpCircle, label: 'Help Center', color: 'text-orange-500 bg-orange-50', desc: 'FAQ and Support' },
  ];

  const handleGoalSave = () => {
    onUpdateUser({ goal: tempGoal });
    setIsEditingGoal(false);
  };

  return (
    <div className="space-y-8 pb-16">
      <header className="flex flex-col items-center text-center">
        <div className="relative group">
          <div className="absolute inset-0 bg-brand/20 blur-2xl rounded-full scale-125 opacity-0 group-hover:opacity-100 transition-all duration-500" />
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="relative w-28 h-28 rounded-[3rem] object-cover border-4 border-white shadow-2xl transition-transform group-hover:scale-105"
          />
          <div className="absolute -bottom-2 -right-2 p-3 bg-brand text-white rounded-2xl shadow-xl ring-4 ring-white animate-bounce-subtle">
            <Award size={20} />
          </div>
        </div>
        <h1 className="text-3xl text-heading mt-6">{user.name}</h1>
        <p className="text-gray-900 font-bold text-sm tracking-wide mt-1">{user.school}</p>
        
        <div className="mt-8 w-full soft-card bg-brand border-brand shadow-xl shadow-brand/10 flex items-center justify-between p-6">
           <div className="text-left flex-1 mr-4">
              <span className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em]">Primary Focus</span>
              <p className="text-white text-lg font-display font-bold mt-1 break-words">{user.goal}</p>
           </div>
           <button 
             onClick={() => { setTempGoal(user.goal); setIsEditingGoal(true); }}
             className="flex-shrink-0 bg-white/20 text-white font-black px-4 py-2 rounded-xl border border-white/30 hover:bg-white/30 transition-all active:scale-95 text-xs flex items-center gap-2"
           >
             <Edit3 size={14} /> Edit
           </button>
        </div>
      </header>

      {/* Settings Sections */}
      <div className="space-y-4">
        <h3 className="text-caption ml-1">Daily Setup</h3>
        
        <div className="space-y-3">
          {/* Other Menus */}
          {menuItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button 
                key={idx}
                className="w-full soft-card flex items-center justify-between group active:scale-98 transition-all p-5 border-white/60 hover:border-brand/10"
              >
                <div className="flex items-center gap-4 text-left">
                  <div className={`p-3 rounded-2xl shadow-sm ${item.color}`}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <p className="text-base font-bold text-black">{item.label}</p>
                    <p className="text-[11px] font-bold text-gray-900 uppercase tracking-tight">{item.desc}</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-gray-300 group-hover:text-brand transition-colors" />
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-caption ml-1">App Integrity</h3>
        <button 
          onClick={onLogout}
          className="w-full soft-card flex items-center gap-4 text-red-500 group active:scale-98 transition-all p-5 border-white/60 hover:bg-red-50/50"
        >
          <div className="p-3 bg-red-50 rounded-2xl group-hover:bg-red-100 transition-colors shadow-sm">
            <LogOut size={22} />
          </div>
          <div className="text-left">
             <p className="text-base font-bold">Good Bye!</p>
             <p className="text-[11px] font-bold text-red-300 uppercase">Save & Sign Out</p>
          </div>
        </button>
      </div>

      <div className="text-center py-6">
        <p className="text-[10px] text-gray-900 font-black uppercase tracking-[0.3em]">
          StudySync v1.0.0
        </p>
        <p className="text-[9px] text-brand/30 font-bold mt-2 uppercase tracking-widest">
          The ultimate academia companion
        </p>
      </div>

      {/* Goal Edit Modal */}
      <AnimatePresence>
        {isEditingGoal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl space-y-6"
            >
              <div className="text-center space-y-2">
                <div className="mx-auto w-16 h-16 bg-brand/10 text-brand rounded-2xl flex items-center justify-center mb-4">
                  <Target size={32} />
                </div>
                <h3 className="text-2xl font-display font-black text-black">Set Your Focus</h3>
                <p className="text-sm text-gray-600">What's your main objective right now?</p>
              </div>
              <textarea 
                value={tempGoal}
                onChange={(e) => setTempGoal(e.target.value)}
                placeholder="e.g., Crack the Bio exam with an A+"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-5 text-black font-bold h-32 outline-none focus:ring-4 focus:ring-brand/10 resize-none"
                autoFocus
              />
              <div className="flex gap-4">
                <button 
                  onClick={() => setIsEditingGoal(false)}
                  className="flex-1 py-4 bg-gray-100 text-gray-900 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-gray-200 transition-all"
                >
                  Discard
                </button>
                <button 
                  onClick={handleGoalSave}
                  className="flex-1 py-4 bg-brand text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-brand/20 hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Save Focus
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
