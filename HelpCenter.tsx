
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HelpCenter: React.FC = () => {
  const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    { q: '如何获得博雅币？', a: '您可以通过每日签到、完成学习任务、参与学科测评以及直接充值等方式获取博雅币。' },
    { q: '兑换的课程有有效期吗？', a: '大部分AI兑换课程为永久有效，部分大师直播课请参考具体课程详情页说明。' },
    { q: '生涯咨询如何预约？', a: '进入“我的-生涯咨询记录”点击开启新咨询，AI助理将根据您的学情报告进行初步匹配。' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-4 py-4 flex items-center gap-3 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-slate-600">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">帮助与反馈</h1>
      </header>

      <main className="p-6 space-y-8">
        <section className="space-y-4">
          <h3 className="text-sm font-black text-slate-800 px-1">常见问题</h3>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-emerald-50 shadow-sm overflow-hidden">
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-4 flex items-center justify-between text-left"
                >
                  <span className="text-sm font-bold text-slate-700">{faq.q}</span>
                  <span className={`material-symbols-outlined text-gray-400 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`}>expand_more</span>
                </button>
                {activeFaq === idx && (
                  <div className="px-4 pb-4 text-xs text-slate-500 leading-relaxed animate-in slide-in-from-top-2">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-black text-slate-800 px-1">意见反馈</h3>
          <div className="bg-white p-5 rounded-2xl border border-emerald-50 shadow-sm space-y-4">
            <textarea 
              placeholder="请描述您遇到的问题或建议..."
              className="w-full h-32 bg-gray-50 border-none rounded-xl text-sm p-4 resize-none focus:ring-2 focus:ring-primary/10"
            />
            <button className="w-full py-3 bg-primary text-white rounded-xl text-sm font-bold active:scale-95 transition-all">提交反馈</button>
          </div>
        </section>

        <div className="pt-4 text-center">
          <p className="text-[10px] text-slate-400 italic">客服热线：400-888-29103 (9:00 - 21:00)</p>
        </div>
      </main>
    </div>
  );
};

export default HelpCenter;
