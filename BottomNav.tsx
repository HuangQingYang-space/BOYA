
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { TabType } from '../types';

interface BottomNavProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

const BottomNav: React.FC<BottomNavProps> = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveTab = (): TabType => {
    const path = location.pathname;
    if (path === '/') return 'home';
    if (path.startsWith('/courses')) return 'courses';
    if (path.startsWith('/reports')) return 'reports';
    if (path.startsWith('/profile')) return 'profile';
    return 'home';
  };

  const currentTab = getActiveTab();

  const navItems = [
    { id: 'home', icon: 'home', label: '首页', path: '/' },
    { id: 'courses', icon: 'menu_book', label: '课程', path: '/courses' },
    { id: 'reports', icon: 'analytics', label: '报告', path: '/reports' },
    { id: 'profile', icon: 'person', label: '我的', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 nav-blur border-t border-emerald-50 flex justify-around items-center h-20 px-4 z-50 pb-safe shadow-[0_-4px_12px_rgba(0,0,0,0.03)]">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => navigate(item.path)}
          className={`flex flex-col items-center gap-1 transition-all ${currentTab === item.id ? 'text-primary' : 'text-slate-400'} relative group`}
        >
          <div className="relative">
            <span className={`material-symbols-outlined text-[26px] block transition-transform ${currentTab === item.id ? 'font-fill scale-110' : 'scale-100'}`} style={currentTab === item.id ? {fontVariationSettings: "'FILL' 1"} : {}}>
              {item.icon}
            </span>
            {currentTab === item.id && (
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
            )}
          </div>
          <span className={`text-[11px] font-bold ${currentTab === item.id ? 'opacity-100 scale-105' : 'opacity-80 scale-100'}`}>
            {item.label}
          </span>
          {currentTab === item.id && (
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-primary/20 rounded-full transition-all duration-300 scale-100 opacity-100"></div>
          )}
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
