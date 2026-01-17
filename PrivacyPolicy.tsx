
import React from 'react';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicy: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-4 py-4 flex items-center gap-3 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-slate-600">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">隐私与安全</h1>
      </header>

      <main className="p-6 bg-white flex-1">
        <article className="prose prose-sm prose-emerald mx-auto space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-800">1. 数据收集</h2>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">博雅智习商城仅收集为您提供教育服务所必需的信息，包括学习习惯、测评记录及账号基本信息。我们承诺绝不向任何第三方转让您的隐私数据。</p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">2. AI 分析权</h2>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">您的学情报告由博雅 AI 引擎基于脱敏数据生成。您可以随时在设置中心关闭“AI 智能学情预警”功能。</p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">3. 账号安全</h2>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">建议开启短信双重验证，并定期更换登录密码以保护您的博雅币资产安全。</p>
          </div>
        </article>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
