
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const EditProfile: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('博雅学子');
  const [bio, setBio] = useState('格物致知，博采众长。');

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-4 py-4 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-1 active:scale-90 transition-transform">
            <span className="material-symbols-outlined text-slate-600">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold">个人资料</h1>
        </div>
        <button 
          onClick={() => navigate(-1)}
          className="text-primary font-bold text-sm px-4 py-1 active:opacity-70"
        >
          保存
        </button>
      </header>

      <main className="p-6 space-y-6">
        <div className="flex flex-col items-center py-6">
          <div className="relative group">
            <img src="https://picsum.photos/seed/user1/200/200" className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover" />
            <div className="absolute inset-0 bg-black/30 rounded-full flex items-center justify-center opacity-0 group-active:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-white text-3xl">photo_camera</span>
            </div>
          </div>
          <p className="text-[11px] text-primary font-bold mt-3">点击更换头像</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5 px-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">用户昵称</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-12 bg-white rounded-xl border-none shadow-sm focus:ring-2 focus:ring-primary/20 text-sm font-bold text-slate-800"
            />
          </div>
          <div className="space-y-1.5 px-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">博雅学籍号</label>
            <div className="w-full h-12 bg-gray-50 rounded-xl flex items-center px-4 text-sm font-bold text-slate-400 border border-slate-100">
              ID: 8829103
            </div>
          </div>
          <div className="space-y-1.5 px-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">个人简介</label>
            <textarea 
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full h-32 bg-white rounded-xl border-none shadow-sm focus:ring-2 focus:ring-primary/20 text-sm font-medium text-slate-600 p-4 resize-none"
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default EditProfile;
