
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DetailedReport: React.FC = () => {
  const navigate = useNavigate();

  const skillData = [
    { name: '代数推演', score: 92 },
    { name: '几何想象', score: 78 },
    { name: '阅读理解', score: 85 },
    { name: '口语表达', score: 88 },
    { name: '物理建模', score: 94 },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-4 py-4 flex items-center gap-3 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-slate-600">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">深度学情分析</h1>
      </header>

      <main className="p-4 space-y-6">
        <section className="bg-white p-5 rounded-3xl border border-emerald-50 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">bar_chart</span>
            知识点掌握分布
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={60} tick={{ fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} 
                  cursor={{ fill: '#F1F5F9' }}
                />
                <Bar dataKey="score" fill="#2D6A4F" radius={[0, 10, 10, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-white p-5 rounded-3xl border border-emerald-50 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">lightbulb</span>
            AI 提分策略建议
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-primary/5 rounded-2xl border-l-4 border-primary">
              <p className="text-xs font-bold text-primary mb-1">数学：突破空间图形思维</p>
              <p className="text-[11px] text-slate-600 leading-relaxed">当前几何板块得分率为78%，建议通过博雅AI+物理的辅助建模课程，加强对三维坐标系的理解。</p>
            </div>
            <div className="p-4 bg-amber-50 rounded-2xl border-l-4 border-amber-400">
              <p className="text-xs font-bold text-amber-700 mb-1">语文：提升文学常识广度</p>
              <p className="text-[11px] text-slate-600 leading-relaxed">现代文阅读理解表现稳定，但诗歌鉴赏存在背景知识缺失，推荐每日阅读博雅推送的“文化常识”微课。</p>
            </div>
          </div>
        </section>

        <button 
          onClick={() => window.print()}
          className="w-full py-4 flex items-center justify-center gap-2 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined">download</span>
          下载 PDF 完整报告
        </button>
      </main>
    </div>
  );
};

export default DetailedReport;
