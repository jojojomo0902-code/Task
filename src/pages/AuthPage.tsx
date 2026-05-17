import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Mail, Lock, ArrowRight, Globe } from 'lucide-react';

interface AuthPageProps {
  onLogin: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-transparent relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#8b5cf6 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-brand/5 to-transparent pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-12">
          <div className="w-16 h-16 bg-brand rounded-2xl flex items-center justify-center shadow-xl shadow-brand/20 mb-4">
            <BookOpen size={32} className="text-white" />
          </div>
          <h1 className="text-4xl font-display font-black text-heading tracking-tight">StudySync</h1>
          <p className="text-gray-500 font-medium mt-2 text-center">Master your schedule, synchronize your success.</p>
        </div>

        {/* Auth Card */}
        <div className="bg-white/40 backdrop-blur-2xl rounded-3xl p-8 border border-white/40 shadow-2xl shadow-brand/10">
          <div className="flex gap-4 mb-8">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 pb-4 text-sm font-black transition-all border-b-2 ${isLogin ? 'text-brand border-brand' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
            >
              LOGIN
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 pb-4 text-sm font-black transition-all border-b-2 ${!isLogin ? 'text-brand border-brand' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
            >
              SIGN UP
            </button>
          </div>

          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                <input 
                  type="email" 
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 focus:ring-brand/10 transition-all font-bold text-gray-900"
                  placeholder="jojo@studysync.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                <input 
                  type="password" 
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 focus:ring-brand/10 transition-all font-bold text-gray-900"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <button type="button" className="text-[10px] font-black uppercase tracking-widest text-brand hover:underline">Forgot Password?</button>
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-brand text-white font-black py-4 rounded-2xl shadow-xl shadow-brand/20 flex items-center justify-center gap-2 group active:scale-95 transition-all mt-4"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>

          </form>
        </div>

        <p className="mt-8 text-center text-sm text-gray-400 font-medium px-8">
          By continuing, you agree to StudySync's <span className="text-gray-600 underline">Terms of Service</span> and <span className="text-gray-600 underline">Privacy Policy</span>.
        </p>
      </motion.div>
    </div>
  );
};
