
import React, { useState } from 'react';
import { authAPI } from '../src/services/api';

interface LoginProps {
  onLogin: (user: { id: string; name: string; coins: number }) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ phone?: string; password?: string }>({});
  const [generalError, setGeneralError] = useState<string | null>(null);

  // 输入验证
  const validateInput = (field: string, value: string) => {
    const newErrors = { ...errors };
    
    if (field === 'phone') {
      if (!value) {
        newErrors.phone = '请输入手机号';
      } else if (!/^1[3-9]\d{9}$/.test(value)) {
        newErrors.phone = '请输入有效的手机号';
      } else {
        delete newErrors.phone;
      }
    }
    
    if (field === 'password') {
      if (!value) {
        newErrors.password = '请输入密码';
      } else if (value.length < 6) {
        newErrors.password = '密码长度不能少于6位';
      } else {
        delete newErrors.password;
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 验证所有字段
    const isPhoneValid = validateInput('phone', phone);
    const isPasswordValid = validateInput('password', password);
    
    if (!isPhoneValid || !isPasswordValid) {
      return;
    }
    
    setLoading(true);
    setGeneralError(null);
    
    try {
      const response = await authAPI.login({ 
        phone: phone, 
        password: password 
      });
      
      // 保存用户信息到localStorage
      localStorage.setItem('user', JSON.stringify({ 
        id: response.data.user.id, 
        name: response.data.user.username, 
        coins: response.data.user.coins 
      }));
      
      // 调用登录回调函数
      onLogin({
        id: response.data.user.id, 
        name: response.data.user.username, 
        coins: response.data.user.coins 
      });
    } catch (error: any) {
      setGeneralError(error.message || '登录失败，请检查账号密码');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white p-8 animate-in slide-in-from-bottom duration-500">
      <div className="pt-12 mb-12">
        <h2 className="text-3xl font-black text-slate-800 tracking-tight">欢迎回来</h2>
        <p className="text-slate-400 mt-2 font-medium">请登录您的博雅学号账号</p>
      </div>

      <form onSubmit={handleLoginSubmit} className="space-y-6 flex-1">
        {/* 通用错误信息 */}
        {generalError && (
          <div className="bg-red-50 border border-red-100 rounded-xl p-3 text-sm text-red-600 font-medium">
            {generalError}
          </div>
        )}
        
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 px-1 uppercase tracking-wider">手机号 / 学籍号</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">phone_iphone</span>
              <input 
                type="tel" 
                placeholder="请输入您的学籍号"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  validateInput('phone', e.target.value);
                }}
                onBlur={(e) => validateInput('phone', e.target.value)}
                className={`w-full h-14 pl-12 pr-4 bg-gray-50 border ${errors.phone ? 'border-red-200' : 'border-transparent'} rounded-2xl focus:ring-2 focus:ring-primary/20 font-bold text-slate-800 transition-all`}
              />
            </div>
            {errors.phone && (
              <p className="text-xs text-red-500 font-medium px-1">{errors.phone}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 px-1 uppercase tracking-wider">登录密码</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">lock</span>
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="请输入密码"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  validateInput('password', e.target.value);
                }}
                onBlur={(e) => validateInput('password', e.target.value)}
                className={`w-full h-14 pl-12 pr-14 bg-gray-50 border ${errors.password ? 'border-red-200' : 'border-transparent'} rounded-2xl focus:ring-2 focus:ring-primary/20 font-bold text-slate-800 transition-all`}
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-sm">
                  {showPassword ? "visibility_off" : "visibility"}
                </span>
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-500 font-medium px-1">{errors.password}</p>
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <button type="button" className="text-xs font-bold text-primary hover:text-primary/80 transition-colors">忘记密码？</button>
        </div>

        <button 
          type="submit"
          disabled={loading || Object.keys(errors).length > 0}
          className="w-full h-14 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 active:scale-95 transition-all flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : "登 录"}
        </button>
      </form>
    </div>
  );
};

export default Login;
