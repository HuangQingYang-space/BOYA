
import React from 'react';
import { useNavigate } from 'react-router-dom';

const AboutUs: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-white animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-4 py-4 flex items-center gap-3 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-slate-600">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">关于我们</h1>
      </header>

      <main className="p-8 flex flex-col items-center flex-1">
        <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20 mb-4">
          <span className="material-symbols-outlined text-white text-4xl">school</span>
        </div>
        <h2 className="text-xl font-black text-slate-800">博雅智习商城</h2>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Version 2.4.0 (Stable)</p>
        
        <div className="mt-12 space-y-6 text-center max-w-xs">
          <p className="text-sm text-slate-600 leading-relaxed">
            博雅智习（Boya Scholar）是领先的 AI 驱动型 K12 教育生态平台。我们通过大数据模型与学科知识图谱的深度结合，为每一位学子量身定制提分路径。
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            秉承“格物致知，学以成人”的博雅精神，我们致力于让优质教育资源触手可及。
          </p>
        </div>

        <div className="mt-auto pb-12 w-full space-y-4">
          <div className="bg-scholar-light p-4 rounded-2xl border border-emerald-50">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">官方网站</span>
              <span className="text-primary font-bold">www.boyascholars.edu</span>
            </div>
            <div className="h-px bg-emerald-100 my-3"></div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">官方微信</span>
              <span className="text-primary font-bold">博雅智学官微</span>
            </div>
          </div>
          <p className="text-center text-[10px] text-slate-300">© 2024 博雅智学（北京）教育科技有限公司</p>
        </div>
      </main>
    </div>
  );
};

export default AboutUs;
