
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TaskCenter: React.FC = () => {
  const navigate = useNavigate();
  const [claimed, setClaimed] = useState<number[]>([]);
  const [showToast, setShowToast] = useState(false);

  const tasks = [
    { id: 1, title: '每日签到', reward: 5, status: 'ready', icon: 'event_available' },
    { id: 2, title: '观看AI精讲视频', reward: 10, status: 'ready', icon: 'play_circle' },
    { id: 3, title: '完成一次学科测评', reward: 20, status: 'pending', icon: 'quiz' },
    { id: 4, title: '分享学习报告', reward: 15, status: 'ready', icon: 'share' },
  ];

  const handleClaim = (id: number) => {
    setClaimed([...claimed, id]);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-4 py-4 flex items-center gap-3 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-slate-600">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">任务中心</h1>
      </header>

      <main className="p-4 space-y-6">
        <div className="bg-gradient-to-br from-primary to-primary-dark p-6 rounded-3xl text-white shadow-xl">
          <p className="text-xs opacity-80 mb-1">今日已获得博雅币</p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-4xl font-bold">45</h2>
            <span className="text-sm opacity-60">/ 100</span>
          </div>
          <div className="mt-4 h-2 w-full bg-white/20 rounded-full">
            <div className="h-full bg-white rounded-full" style={{ width: '45%' }}></div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-800 px-1">日常任务</h3>
          {tasks.map((task) => {
            const isClaimed = claimed.includes(task.id);
            return (
              <div key={task.id} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-emerald-50 shadow-sm">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isClaimed ? 'bg-slate-100 text-slate-300' : 'bg-primary/10 text-primary'}`}>
                  <span className="material-symbols-outlined text-2xl">{task.icon}</span>
                </div>
                <div className="flex-1">
                  <h4 className={`text-sm font-bold ${isClaimed ? 'text-slate-400' : 'text-slate-800'}`}>{task.title}</h4>
                  <div className="flex items-center gap-1 text-[10px] text-amber-500 font-bold">
                    <span className="material-symbols-outlined text-xs">monetization_on</span>
                    +{task.reward} 博雅币
                  </div>
                </div>
                <button 
                  disabled={isClaimed || task.status === 'pending'}
                  onClick={() => handleClaim(task.id)}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                    isClaimed 
                      ? 'bg-slate-100 text-slate-400' 
                      : task.status === 'pending'
                        ? 'border border-primary/20 text-primary/50'
                        : 'bg-primary text-white active:scale-95 shadow-lg shadow-primary/20'
                  }`}
                >
                  {isClaimed ? '已领取' : task.status === 'pending' ? '进行中' : '领取奖励'}
                </button>
              </div>
            );
          })}
        </div>
      </main>

      {showToast && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] bg-slate-900/90 text-white px-6 py-4 rounded-2xl flex flex-col items-center gap-2 animate-in zoom-in">
          <span className="material-symbols-outlined text-primary-light text-3xl">token</span>
          <p className="font-bold">领取成功!</p>
          <p className="text-xs opacity-70">博雅币已入账</p>
        </div>
      )}
    </div>
  );
};

export default TaskCenter;
