
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ConsultationRecords: React.FC = () => {
  const navigate = useNavigate();
  
  const records = [
    { date: '2024-05-20', type: '生涯测评', mentor: 'AI 智习助理', result: '建议关注 STEM 类专业', status: '已完成' },
    { date: '2024-03-12', type: '1对1规划', mentor: '李博士 (博雅专家)', result: '建立数学竞赛学习路线图', status: '已完成' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-4 py-4 flex items-center gap-3 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-slate-600">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">生涯咨询记录</h1>
      </header>

      <main className="p-4">
        <div className="relative border-l-2 border-primary/20 ml-2 py-4 space-y-8">
          {records.map((record, idx) => (
            <div key={idx} className="relative pl-6">
              <div className="absolute -left-[9px] top-1 w-4 h-4 bg-primary rounded-full border-4 border-white shadow-sm"></div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-emerald-50">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-bold text-primary px-2 py-0.5 bg-primary/10 rounded-full">{record.type}</span>
                  <span className="text-[10px] text-slate-400">{record.date}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-800">咨询导师：{record.mentor}</h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">结论：{record.result}</p>
                <button className="mt-4 text-[10px] font-bold text-primary flex items-center gap-1 active:scale-95 transition-transform">
                  查看详细纪要 <span className="material-symbols-outlined text-sm">chevron_right</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ConsultationRecords;
