import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../src/services/api';

interface RegisterProps {
  onRegister: (user: { id: string; name: string; coins: number }) => void;
}

const Register: React.FC<RegisterProps> = ({ onRegister }) => {
  const [phone, setPhone] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (password !== confirmPassword) {
      alert('两次输入的密码不一致');
      return;
    }
    
    if (password.length < 6) {
      alert('密码长度不能少于6位');
      return;
    }
    
    setLoading(true);
    
    try {
      const response = await authAPI.register({ 
        phone: phone, 
        username: username,
        password: password 
      });
      
      // 保存用户信息到localStorage
      localStorage.setItem('user', JSON.stringify({ 
        id: response.data.user.id, 
        name: response.data.user.username, 
        coins: response.data.user.coins 
      }));
      
      // 调用注册回调函数
      onRegister({ 
        id: response.data.user.id, 
        name: response.data.user.username, 
        coins: response.data.user.coins 
      });
    } catch (error: any) {
      alert(error.message || '注册失败，请检查信息');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white p-8 animate-in slide-in-from-bottom duration-500">
      <div className="pt-12 mb-12">
        <h2 className="text-3xl font-black text-slate-800 tracking-tight">注册账号</h2>
        <p className="text-slate-400 mt-2 font-medium">创建您的博雅学号账号</p>
      </div>

      <form onSubmit={handleRegisterSubmit} className="space-y-6 flex-1">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 px-1 uppercase tracking-wider">手机号</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">phone_iphone</span>
              <input 
                type="tel" 
                placeholder="请输入您的手机号"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full h-14 pl-12 pr-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 font-bold text-slate-800"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 px-1 uppercase tracking-wider">用户名</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">person</span>
              <input 
                type="text" 
                placeholder="请输入您的用户名"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full h-14 pl-12 pr-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 font-bold text-slate-800"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 px-1 uppercase tracking-wider">登录密码</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">lock</span>
              <input 
                type="password" 
                placeholder="请输入密码"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-14 pl-12 pr-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 font-bold text-slate-800"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 px-1 uppercase tracking-wider">确认密码</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">lock</span>
              <input 
                type="password" 
                placeholder="请再次输入密码"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full h-14 pl-12 pr-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 font-bold text-slate-800"
              />
            </div>
          </div>
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="w-full h-14 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 active:scale-95 transition-all flex items-center justify-center"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : "注 册"}
        </button>

        <div className="text-center">
          <span className="text-slate-400 text-sm">已有账号？</span>
          <button 
            type="button" 
            onClick={() => navigate('/login')}
            className="text-primary font-bold text-sm ml-1"
          >
            立即登录
          </button>
        </div>
      </form>
    </div>
  );
};

export default Register;