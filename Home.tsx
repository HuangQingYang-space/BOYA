import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { coursesAPI } from '../src/services/api';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const handleSubjectClick = (category: string) => {
    navigate(`/courses?category=${encodeURIComponent(category)}`);
  };

  // 从API获取推荐课程
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await coursesAPI.getFeaturedCourses();
        setCourses(response.data || []);
      } catch (error) {
        console.error('获取推荐课程失败:', error);
        // 出错时使用模拟数据
        setCourses([
          {
            id: '1',
            title: 'AI + 数学：几何奥秘探索',
            price: 450,
            image: 'https://picsum.photos/seed/math2/400/300',
            tag: 'AI精品',
            category: '数学',
            tab: 'AI+ K12课程',
            hot: true
          },
          {
            id: '2',
            title: 'AI + 英语：地道口语陪练',
            price: 600,
            image: 'https://picsum.photos/seed/english/400/300',
            tag: '热门课程',
            category: '英语',
            tab: 'AI+ K12课程',
            hot: true
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const subjects = [
    { icon: 'calculate', title: 'AI+ 数学', desc: '逻辑思维 · 深度精讲', color: 'emerald', cat: '数学' },
    { icon: 'translate', title: 'AI+ 英语', desc: '语感塑造 · 场景实战', color: 'teal', cat: '英语' },
    { icon: 'science', title: 'AI+ 物理', desc: '格物致知 · 模型解析', color: 'green', cat: '物理' },
    { icon: 'explore', title: '生涯规划', desc: '未来路径 · 潜能探索', color: 'emerald', cat: '职业规划' },
  ];

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500 pb-24">
      {/* Simplified Header */}
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-6 py-5 flex items-center justify-between border-b border-emerald-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-accent rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200/50">
            <span className="material-symbols-outlined text-white text-[24px]">school</span>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight leading-none text-slate-800">博雅智习商城</h1>
            <span className="text-[10px] text-primary font-bold uppercase tracking-widest mt-1 block">Scholar Intelligence</span>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="px-4">
        <div className="relative w-full aspect-[21/10] rounded-3xl overflow-hidden shadow-xl shadow-emerald-100 group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/70 to-transparent z-10"></div>
          <div className="relative z-20 p-6 h-full flex flex-col justify-center text-white">
            <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-white/20 backdrop-blur-md rounded-lg w-fit mb-3">
              <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
              <span className="text-[10px] font-bold tracking-widest uppercase">Premium AI</span>
            </div>
            <h2 className="text-2xl font-extrabold leading-tight mb-1">AI+ 智慧伴学</h2>
            <p className="text-xs opacity-90 mb-5 font-medium max-w-[180px]">博雅匠心定制课程，开启智慧提分学径</p>
            <button 
              onClick={() => navigate('/courses')}
              className="bg-white text-primary px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-emerald-900/20 active:scale-95 transition-transform w-fit"
            >
              立即探索
            </button>
          </div>
          <img 
            src="https://picsum.photos/seed/edu1/800/400" 
            alt="Hero Background"
            className="absolute right-0 top-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      </section>

      {/* Subject Grid */}
      <section className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-slate-800">AI+ 学科智习</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {subjects.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => handleSubjectClick(item.cat)}
              className="cursor-pointer group flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm border border-emerald-50 active:scale-95 active:bg-emerald-50/50 transition-all"
            >
              <div className={`w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-primary`}>
                <span className="material-symbols-outlined text-[28px]">{item.icon}</span>
              </div>
              <div className="flex flex-col">
                <h3 className="font-bold text-sm text-slate-800">{item.title}</h3>
                <p className="text-[11px] text-slate-500 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="pb-8">
        <div className="px-4 flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-slate-800">精品 AI 课程推荐</h2>
          <Link to="/courses" className="text-xs text-primary font-bold flex items-center gap-0.5">
            全部 <span className="material-symbols-outlined text-sm">chevron_right</span>
          </Link>
        </div>
        <div className="flex overflow-x-auto hide-scrollbar px-4 gap-4">
          {loading ? (
            // 加载状态
            Array(2).fill(0).map((_, idx) => (
              <div key={idx} className="cursor-pointer flex-none w-64 rounded-2xl bg-white border border-emerald-50 shadow-md shadow-emerald-100/50 overflow-hidden animate-pulse">
                <div className="aspect-[16/9] bg-slate-200 w-full"></div>
                <div className="p-4">
                  <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-slate-200 rounded w-1/2 mb-3"></div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <div className="w-4 h-4 bg-slate-200 rounded-full"></div>
                      <div className="h-4 bg-slate-200 rounded w-16"></div>
                    </div>
                    <div className="w-10 h-10 bg-slate-200 rounded-lg"></div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            courses.map((course, idx) => (
              <div 
                key={idx} 
                onClick={() => handleSubjectClick(course.cat)}
                className="cursor-pointer flex-none w-64 rounded-2xl bg-white border border-emerald-50 shadow-md shadow-emerald-100/50 overflow-hidden"
              >
                <div className="relative aspect-[16/9] w-full">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <span className="absolute top-3 left-3 bg-primary/90 text-white text-[10px] px-2.5 py-1 rounded-lg font-bold backdrop-blur-sm">
                    {course.tag}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-slate-800 leading-snug mb-3 line-clamp-1">{course.title}</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-primary">
                      <span className="material-symbols-outlined text-[16px] fill-current" style={{fontVariationSettings: "'FILL' 1"}}>token</span>
                      <span className="font-extrabold text-base">{course.price}</span>
                      <span className="text-[10px] text-slate-400 font-medium ml-0.5">博雅币</span>
                    </div>
                    <button className="bg-emerald-50 p-2 rounded-lg text-primary active:scale-90 transition-transform">
                      <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;