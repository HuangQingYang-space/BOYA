
import React from 'react';
import { useNavigate } from 'react-router-dom';

const MessageCenter: React.FC = () => {
  const navigate = useNavigate();

  const messages = [
    { type: 'study', title: '学习进度更新', content: '您已完成《AI+ 数学》第三章节的学习，继续努力！', time: '10分钟前', read: false },
    { type: 'system', title: '博雅新课上线', content: '全新《AI 大师课：量子物理入门》已开放兑换。', time: '2小时前', read: true },
    { type: 'activity', title: '博雅币到账通知', content: '您领取的每日签到奖励 5 博雅币已入账。', time: '今天 08:30', read: false },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-4 py-4 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-1 active:scale-90 transition-transform">
            <span className="material-symbols-outlined text-slate-600">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold">消息中心</h1>
        </div>
        <button className="text-xs font-bold text-primary px-3 py-1 bg-primary/10 rounded-full active:opacity-70">
          全部已读
        </button>
      </header>

      <main className="p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`relative p-4 rounded-2xl border transition-all ${msg.read ? 'bg-white border-slate-100 grayscale-[0.3]' : 'bg-white border-primary/20 shadow-md shadow-emerald-50'}`}>
            {!msg.read && (
              <span className="absolute top-4 right-4 w-2 h-2 bg-red-500 rounded-full"></span>
            )}
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                msg.type === 'study' ? 'bg-primary/10 text-primary' : 
                msg.type === 'system' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'
              }`}>
                <span className="material-symbols-outlined text-xl">
                  {msg.type === 'study' ? 'school' : msg.type === 'system' ? 'notifications_active' : 'token'}
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-800">{msg.title}</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed pl-11">{msg.content}</p>
            <p className="text-[10px] text-slate-400 mt-3 pl-11">{msg.time}</p>
          </div>
        ))}
      </main>
    </div>
  );
};

export default MessageCenter;
