
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Recharge: React.FC = () => {
  const navigate = useNavigate();
  const [selectedAmount, setSelectedAmount] = useState(1);
  const [loading, setLoading] = useState(false);

  const options = [
    { amount: 50, price: 5, label: '轻享包' },
    { amount: 100, price: 9.9, label: '进阶包', hot: true },
    { amount: 500, price: 45, label: '学霸包' },
    { amount: 1200, price: 98, label: '极客包' },
  ];

  const handleRecharge = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate(-1);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-4 py-4 flex items-center gap-3 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-slate-600">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">立即充值</h1>
      </header>

      <main className="p-6 space-y-8 flex-1">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-emerald-50">
          <p className="text-xs text-slate-400 mb-1">当前余额</p>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">generating_tokens</span>
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">500</h2>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-800">选择充值额度</h3>
          <div className="grid grid-cols-2 gap-3">
            {options.map((opt, idx) => (
              <button 
                key={idx}
                onClick={() => setSelectedAmount(idx)}
                className={`relative p-5 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 ${
                  selectedAmount === idx 
                    ? 'border-primary bg-primary/5 shadow-md' 
                    : 'border-slate-100 bg-white hover:border-emerald-100'
                }`}
              >
                {opt.hot && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-amber-400 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">RECOMMENDED</span>
                )}
                <span className="text-lg font-bold text-slate-800">{opt.amount} 币</span>
                <span className="text-xs text-primary font-bold">¥{opt.price}</span>
                <span className="text-[9px] text-slate-400 mt-1 uppercase tracking-wider">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">支付方式</span>
            <div className="flex items-center gap-1 text-primary font-bold">
              <span className="material-symbols-outlined text-sm">account_balance_wallet</span>
              微信支付
            </div>
          </div>
        </div>
      </main>

      <footer className="p-6 bg-white border-t border-slate-100">
        <button 
          onClick={handleRecharge}
          disabled={loading}
          className="w-full h-14 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <>确认支付 ¥{options[selectedAmount].price}</>
          )}
        </button>
      </footer>
    </div>
  );
};

export default Recharge;
