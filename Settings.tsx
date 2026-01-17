
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const [toggles, setToggles] = useState({ study: true, news: false, ai: true });

  const toggle = (key: keyof typeof toggles) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-4 py-4 flex items-center gap-3 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-slate-600">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">设置中心</h1>
      </header>

      <main className="p-6 space-y-6">
        <section className="space-y-3">
          <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">通知设置</h3>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            {[
              { id: 'study', label: '学习进度提醒', desc: '每日定时推送课程进度' },
              { id: 'news', label: '博雅资讯推送', desc: '新课上线与官方活动通知' },
              { id: 'ai', label: 'AI智能学情预警', desc: '发现学习薄弱点时及时反馈' },
            ].map((item, idx) => (
              <div key={item.id} className={`flex items-center justify-between p-4 ${idx !== 2 ? 'border-b border-slate-50' : ''}`}>
                <div>
                  <p className="text-sm font-bold text-slate-800">{item.label}</p>
                  <p className="text-[10px] text-slate-400">{item.desc}</p>
                </div>
                <button 
                  onClick={() => toggle(item.id as keyof typeof toggles)}
                  className={`w-12 h-6 rounded-full transition-all flex items-center px-1 ${toggles[item.id as keyof typeof toggles] ? 'bg-primary' : 'bg-slate-200'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform ${toggles[item.id as keyof typeof toggles] ? 'translate-x-6' : 'translate-x-0'}`}></div>
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">账号安全</h3>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            {['修改登录密码', '绑定手机号', '隐私偏好设置'].map((label, idx) => (
              <button key={idx} className={`w-full flex items-center justify-between p-4 active:bg-slate-50 ${idx !== 2 ? 'border-b border-slate-50' : ''}`}>
                <span className="text-sm font-bold text-slate-800">{label}</span>
                <span className="material-symbols-outlined text-gray-300">chevron_right</span>
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">通用</h3>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between p-4">
              <span className="text-sm font-bold text-slate-800">清除缓存数据</span>
              <span className="text-xs text-slate-400 font-medium">124 MB</span>
            </div>
            <div className="flex items-center justify-between p-4 border-t border-slate-50">
              <span className="text-sm font-bold text-slate-800">当前版本</span>
              <span className="text-xs text-slate-400 font-medium">v 2.4.0</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Settings;
