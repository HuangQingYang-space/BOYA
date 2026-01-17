
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const Report: React.FC = () => {
  const [feedback, setFeedback] = useState<string | null>(null);
  const navigate = useNavigate();

  const data = [
    { subject: '数学', value: 85 },
    { subject: '英语', value: 90 },
    { subject: '语文', value: 75 },
    { subject: '物理', value: 95 },
    { subject: '化学', value: 80 },
    { subject: '生物', value: 88 },
  ];

  const triggerAction = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light animate-in slide-in-from-bottom duration-300">
      <header className="sticky top-0 z-50 flex items-center bg-white/80 nav-blur px-4 py-3 justify-between border-b border-green-100">
        <div className="flex size-10 shrink-0 items-center overflow-hidden rounded-full border-2 border-primary/20">
          <img src="https://picsum.photos/seed/user1/100/100" alt="Avatar" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 px-3">
          <h1 className="text-primary-dark text-base font-bold leading-tight tracking-tight">AI 学习报告中心</h1>
          <p className="text-xs text-primary/70">博雅智学 · 绿意智享</p>
        </div>
        <div className="flex items-center gap-1 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
          <span className="material-symbols-outlined text-sm text-amber-600 font-fill">monetization_on</span>
          <p className="text-amber-900 text-xs font-bold leading-none">1,280</p>
        </div>
      </header>

      <main className="flex flex-col gap-4 p-4">
        {/* Core Competency Card */}
        <section className="bg-white rounded-xl border border-green-100 p-5 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm font-medium text-gray-500">核心能力掌握度</p>
              <div className="flex items-baseline gap-2">
                <h2 className="text-4xl font-bold text-primary tracking-tighter">85.4</h2>
                <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                  <span className="material-symbols-outlined text-[10px]">trending_up</span>
                  +12%
                </span>
              </div>
            </div>
            <div className="p-2 bg-primary/10 rounded-lg">
              <span className="material-symbols-outlined text-primary">analytics</span>
            </div>
          </div>

          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748B', fontSize: 12, fontWeight: 700 }} />
                <Radar
                  name="Ability"
                  dataKey="value"
                  stroke="#2D6A4F"
                  fill="#2D6A4F"
                  fillOpacity={0.2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-green-50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary/20 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              </div>
              <span className="text-[10px] text-gray-500">当前水平 (超越 92%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-100 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
              </div>
              <span className="text-[10px] text-gray-500">年级基准线</span>
            </div>
          </div>
        </section>

        {/* Bento Stats */}
        <section className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2 rounded-xl p-5 bg-primary/5 border border-primary/10">
            <p className="text-primary/70 text-xs font-medium">累计获得博雅币</p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-primary-dark">2,450</span>
              <span className="text-[10px] font-bold text-primary-accent">+150</span>
            </div>
            <div className="mt-2 h-1.5 w-full bg-white rounded-full overflow-hidden">
              <div className="h-full bg-amber-400" style={{ width: '75%' }}></div>
            </div>
          </div>
          <div className="flex flex-col gap-2 rounded-xl p-5 bg-white border border-green-100 shadow-sm">
            <p className="text-gray-500 text-xs font-medium">职业倾向匹配</p>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-primary-dark truncate">数据/逻辑</span>
              <span className="text-[10px] font-bold text-primary">92%</span>
            </div>
            <p className="text-[10px] text-gray-500 leading-tight">核心推荐: 算法工程师</p>
          </div>
        </section>

        {/* AI Insights */}
        <div className="flex items-center justify-between pt-2">
          <h2 className="text-primary-dark text-lg font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">psychology</span>
            AI 智能分析
          </h2>
          <button 
            onClick={() => triggerAction("正在生成更深维度的分析报告...")}
            className="text-xs text-primary font-medium flex items-center gap-1 active:scale-95 transition-transform">
            更多维度 <span className="material-symbols-outlined text-sm">chevron_right</span>
          </button>
        </div>

        <div className="space-y-4 pb-12">
          <div className="flex items-stretch gap-4 rounded-xl bg-white p-4 shadow-sm border border-green-50">
            <div className="flex flex-1 flex-col justify-between py-1">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full">优势领域</span>
                </div>
                <h3 className="text-primary-dark text-base font-bold">逻辑大师</h3>
                <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">数学与物理表现优异，逻辑推理能力卓越。建议参加博雅数学竞赛。</p>
              </div>
              <button 
                onClick={() => navigate('/report-detail')}
                className="flex items-center justify-center rounded-lg h-8 px-4 bg-primary text-white text-xs font-medium w-fit mt-3 active:scale-95 transition-all">
                查看详细报告
              </button>
            </div>
            <img src="https://picsum.photos/seed/insight1/200/200" className="w-24 h-24 rounded-lg object-cover" alt="Insight" />
          </div>

          <div className="flex items-stretch gap-4 rounded-xl bg-white p-4 shadow-sm border border-green-50">
            <div className="flex flex-1 flex-col justify-between py-1">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-orange-50 text-orange-600 text-[10px] font-bold px-2 py-0.5 rounded-full">提升路径</span>
                </div>
                <h3 className="text-primary-dark text-base font-bold">词汇量冲刺</h3>
                <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">英语词汇广度有待加强。近期学习曲线放缓，建议每日挑战。</p>
              </div>
              <button 
                onClick={() => triggerAction("挑战已开启！今日词汇挑战任务已发送至桌面。")}
                className="flex items-center justify-center rounded-lg h-8 px-4 border border-orange-500 text-orange-600 text-xs font-medium w-fit mt-3 active:scale-95 transition-all">
                开启挑战 (+20博雅币)
              </button>
            </div>
            <img src="https://picsum.photos/seed/insight2/200/200" className="w-24 h-24 rounded-lg object-cover" alt="Insight" />
          </div>
        </div>
      </main>

      {/* Floating Feedback */}
      {feedback && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] w-[80%] max-w-xs">
          <div className="bg-white border border-emerald-100 p-5 rounded-2xl shadow-2xl flex flex-col items-center gap-3 animate-in zoom-in duration-300">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-2xl animate-pulse">auto_awesome</span>
            </div>
            <p className="text-sm font-bold text-center text-slate-800 leading-relaxed">{feedback}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Report;
