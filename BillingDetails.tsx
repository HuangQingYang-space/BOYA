
import React from 'react';
import { useNavigate } from 'react-router-dom';

const BillingDetails: React.FC = () => {
  const navigate = useNavigate();

  const history = [
    { type: 'consume', title: '兑换课程：AI 提分数学', amount: -500, date: '2024-05-21 14:20' },
    { type: 'recharge', title: '余额充值', amount: 1000, date: '2024-05-21 10:15' },
    { type: 'task', title: '每日签到奖励', amount: 5, date: '2024-05-20 08:30' },
    { type: 'task', title: '完成学科测评', amount: 20, date: '2024-05-19 21:45' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-4 py-4 flex items-center gap-3 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-slate-600">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">账单明细</h1>
      </header>

      <main className="p-4 space-y-3">
        {history.map((item, idx) => (
          <div key={idx} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                item.type === 'consume' ? 'bg-red-50 text-red-500' : 
                item.type === 'recharge' ? 'bg-emerald-50 text-emerald-500' : 'bg-amber-50 text-amber-500'
              }`}>
                <span className="material-symbols-outlined">
                  {item.type === 'consume' ? 'shopping_cart' : 
                   item.type === 'recharge' ? 'payments' : 'auto_awesome'}
                </span>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{item.title}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{item.date}</p>
              </div>
            </div>
            <span className={`text-base font-bold ${item.amount < 0 ? 'text-slate-800' : 'text-primary'}`}>
              {item.amount > 0 ? '+' : ''}{item.amount}
            </span>
          </div>
        ))}
      </main>
    </div>
  );
};

export default BillingDetails;
