
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-between min-h-screen bg-white p-8 animate-in fade-in duration-700">
      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary-accent rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/30 animate-bounce">
          <span className="material-symbols-outlined text-white text-5xl">school</span>
        </div>
        <div className="text-center">
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">博雅智习商城</h1>
          <p className="text-primary font-bold tracking-[0.2em] uppercase text-xs mt-2">Scholar Intelligence Mall</p>
        </div>
        <div className="max-w-[240px] text-center">
          <p className="text-slate-400 text-sm leading-relaxed">
            格物致知 · 博采众长<br />
            开启您的 AI 智慧提分学径
          </p>
        </div>
      </div>

      <div className="w-full space-y-4 pb-8">
        <button 
          onClick={() => navigate('/login')}
          className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 active:scale-95 transition-all"
        >
          立即登录
        </button>
        <button 
          onClick={() => navigate('/register')}
          className="w-full py-4 border border-primary text-primary rounded-2xl font-bold active:scale-95 transition-all"
        >
          注册新账号
        </button>
        <p className="text-center text-[10px] text-slate-400">
          继续即代表您同意《用户协议》与《隐私政策》
        </p>
      </div>
    </div>
  );
};

export default Welcome;
