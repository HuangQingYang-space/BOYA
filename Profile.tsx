import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile: React.FC<{ onLogout?: () => void }> = ({ onLogout }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>({
    name: '博雅学子',
    avatar: 'https://picsum.photos/seed/user1/200/200',
    level: 5,
    id: '20230001',
    coins: 1280
  });

  useEffect(() => {
    // 模拟API请求
    const fetchUserProfile = async () => {
      try {
        setLoading(true);
        // 这里应该调用API获取用户信息
        // const response = await userAPI.getUserInfo(userId);
        // setUser(response.data);
        
        // 模拟延迟
        await new Promise(resolve => setTimeout(resolve, 1000));
        setUser({
          name: '博雅学子0000',
          avatar: 'https://picsum.photos/seed/user1/200/200',
          level: 5,
          id: '20230001',
          coins: 1280
        });
      } catch (error) {
        console.error('Failed to fetch user profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  const menuSections = [
    {
      title: '我的学习',
      items: [
        { label: '我的课程', icon: 'school', path: '/my-courses' },
        { label: '学习报告', icon: 'analytics', path: '/reports' },
        { label: '任务中心', icon: 'checklist', path: '/tasks' },
        { label: '学习记录', icon: 'history_edu', path: '/learning-records' }
      ]
    },
    {
      title: '账户管理',
      items: [
        { label: '充值中心', icon: 'payment', path: '/recharge' },
        { label: '我的订单', icon: 'receipt', path: '/orders' },
        { label: '账单明细', icon: 'receipt_long', path: '/billing' },
        { label: '优惠券', icon: 'sell', path: '/coupons' }
      ]
    },
    {
      title: '支持与帮助',
      items: [
        { label: '帮助中心', icon: 'help_center', path: '/help' },
        { label: '关于我们', icon: 'info', path: '/about' },
        { label: '隐私政策', icon: 'security', path: '/privacy' }
      ]
    }
  ];

  const handleMenuClick = (item: any) => {
    if (item.path) {
      navigate(item.path);
    }
  };

  const handleLogout = () => {
    // 处理退出登录逻辑
    if (onLogout) {
      onLogout();
    }
    navigate('/login');
  };

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light animate-in fade-in duration-300 relative pb-24">
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-6 py-4 flex items-center justify-between border-b border-gray-100">
        <button onClick={() => navigate('/settings')} className="active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-2xl text-primary font-bold">settings</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight">个人中心</h1>
        <button onClick={() => navigate('/messages')} className="relative active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-2xl text-primary font-bold">notifications</span>
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
      </header>

      <main className="px-5 space-y-6 mt-6 pb-12">
        {/* User Info */}
        <div className="flex items-center gap-5">
          {loading ? (
            <div className="w-20 h-20 rounded-full bg-slate-200 animate-pulse"></div>
          ) : (
            <div className="relative">
              <div className="w-20 h-20 rounded-full border-4 border-white shadow-xl overflow-hidden bg-gray-200">
                <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1 right-0 bg-gradient-to-br from-primary to-primary-dark text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-white">
                Lv.{user.level}
              </div>
            </div>
          )}
          <div className="flex-1">
            {loading ? (
              <div>
                <div className="h-6 bg-slate-200 rounded w-24 mb-2 animate-pulse"></div>
                <div className="h-4 bg-slate-200 rounded w-32 mb-2 animate-pulse"></div>
                <div className="h-4 bg-slate-200 rounded w-36 animate-pulse"></div>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold leading-tight text-slate-800">{user.name}</h2>
                  <span className="material-symbols-outlined text-primary-accent text-lg font-fill" style={{fontVariationSettings: "'FILL' 1"}}>verified</span>
                </div>
                <p className="text-gray-500 text-xs mt-0.5 tracking-wide">ID: {user.id}</p>
                <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold">
                  AI 学习合伙人 已激活
                </div>
              </div>
            )}
          </div>
          <button 
            onClick={() => navigate('/edit-profile')}
            className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-xl text-gray-400">edit</span>
          </button>
        </div>

        {/* Balance Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary-dark p-6 shadow-xl shadow-primary/20 text-white">
          <div className="absolute -right-4 -bottom-6 opacity-10">
            <span className="material-symbols-outlined text-9xl">school</span>
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary-light text-xl">monetization_on</span>
              <p className="text-sm font-medium text-primary-light/90">博雅币余额</p>
            </div>
            <div className="flex items-baseline gap-2 mb-6">
              {loading ? (
                <div className="w-24 h-10 bg-primary-light/30 rounded animate-pulse"></div>
              ) : (
                <span className="text-5xl font-bold tracking-tight">{user.coins}</span>
              )}
              <span className="text-xs text-primary-light/80 ml-1">可用币</span>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => navigate('/recharge')}
                className="flex-1 bg-white text-primary px-4 py-2.5 rounded-xl text-sm font-bold active:scale-95 transition-transform shadow-lg shadow-black/10">
                立即充值
              </button>
              <button 
                onClick={() => navigate('/billing')}
                className="flex-1 bg-primary-accent/40 backdrop-blur-sm border border-primary-light/30 text-white px-4 py-2.5 rounded-xl text-sm font-medium active:scale-95 transition-transform">
                账单明细
              </button>
            </div>
          </div>
        </div>

        {/* Menu Sections */}
        {menuSections.map((section, sIdx) => (
          <section key={sIdx} className="space-y-4">
            <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">{section.title}</h3>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              {section.items.map((item, idx) => (
                <button 
                  key={idx} 
                  onClick={() => handleMenuClick(item)}
                  className={`w-full flex items-center gap-4 p-4 hover:bg-emerald-50/30 transition-colors text-left ${idx !== section.items.length - 1 ? 'border-b border-gray-50' : ''}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/5 text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">{item.icon}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-800">{item.label}</p>
                    {item.desc && <p className="text-[11px] text-gray-400">{item.desc}</p>}
                  </div>
                  {item.badge && (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full mr-2">{item.badge}</span>
                  )}
                  <span className="material-symbols-outlined text-gray-300">chevron_right</span>
                </button>
              ))}
            </div>
          </section>
        ))}

        <button 
          onClick={handleLogout}
          className="w-full py-4 text-center text-red-500 text-sm font-bold bg-white rounded-2xl shadow-sm border border-gray-100 mb-8 active:scale-[0.98] transition-all"
        >
          退出登录
        </button>
      </main>


    </div>
  );
};

export default Profile;