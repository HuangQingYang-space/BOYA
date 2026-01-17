
import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { coursesAPI } from '../src/services/api';

const CourseList: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('AI+ K12课程');
  const [activeCategory, setActiveCategory] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState<null | {title: string}>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setActiveCategory(cat);
      if (['职业规划', '生涯规划'].includes(cat)) {
        setActiveTab('职业规划');
      } else {
        setActiveTab('AI+ K12课程');
      }
    }
  }, [searchParams]);

  const tabs = ['AI+ K12课程', '素质拓展', '职业规划', '大师课'];
  const categories = ['全部', '小学', '初中', '高中', '语文', '数学', '英语', '物理'];
  
  // 从API获取课程列表
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError('');
        const result = await coursesAPI.getCourses({ tab: activeTab, category: activeCategory });
        setCourses(result.data);
      } catch (err) {
        console.error('获取课程列表失败:', err);
        // 出错时使用模拟数据
        setCourses([
          {
            id: '1',
            title: 'AI + 数学：几何奥秘探索',
            desc: 'AR辅助教学，让立体几何不再抽象。通过AI技术，将抽象的几何图形转化为直观的3D模型，帮助学生更好地理解几何概念。',
            price: 450,
            lessons: 18,
            image_url: 'https://picsum.photos/seed/math2/400/400',
            tag: 'AI精品',
            category: '数学',
            tab: 'AI+ K12课程',
            hot: true,
            redeemed: 1250,
            views: 3500
          },
          {
            id: '2',
            title: 'AI + 英语：地道口语陪练',
            desc: 'AI智能口语陪练系统，模拟真实对话场景，帮助学生提升英语口语表达能力和听力理解能力。',
            price: 600,
            lessons: 24,
            image_url: 'https://picsum.photos/seed/english/400/400',
            tag: '热门课程',
            category: '英语',
            tab: 'AI+ K12课程',
            hot: true,
            redeemed: 1850,
            views: 4200
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [activeTab, activeCategory]);

  // 使用从API获取的课程数据
  const allCourses = useMemo(() => courses, [courses]);

  const filteredCourses = useMemo(() => {
    return allCourses.filter(course => {
      const tabMatch = course.tab === activeTab;
      const catMatch = activeCategory === '全部' || course.category === activeCategory || activeCategory === course.tab;
      const searchMatch = searchQuery.trim() === '' || 
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.desc.toLowerCase().includes(searchQuery.toLowerCase());
      
      return tabMatch && catMatch && searchMatch;
    });
  }, [activeTab, activeCategory, searchQuery, allCourses]);

  const handleExchange = (course: {title: string}) => {
    setShowModal(course);
    setTimeout(() => setShowModal(null), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white animate-in slide-in-from-right duration-300 overflow-hidden">
      <header className="sticky top-0 z-40 bg-white/95 nav-blur px-4 pt-4 pb-3 border-b border-gray-100 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-2xl font-bold">school</span>
            <h1 className="text-lg font-bold tracking-tight">课程库</h1>
          </div>

        </div>
        
        {/* Search Bar */}
        <div className="relative group">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">search</span>
          <input 
            type="text" 
            placeholder="搜索您感兴趣的AI课程..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-gray-400"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              <span className="material-symbols-outlined text-sm">cancel</span>
            </button>
          )}
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white px-4 border-b border-gray-100">
        <div className="flex gap-8 overflow-x-auto hide-scrollbar">
          {tabs.map((tab) => (
            <button 
              key={tab} 
              onClick={() => {
                setActiveTab(tab);
                setActiveCategory('全部');
              }}
              className={`flex flex-col items-center justify-center pb-3 pt-4 shrink-0 border-b-2 transition-colors whitespace-nowrap ${activeTab === tab ? 'text-primary font-bold border-primary' : 'text-gray-400 border-transparent'}`}
            >
              <span className="text-sm">{tab}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chips */}
      {activeTab === 'AI+ K12课程' && (
        <div className="px-4 py-4 flex gap-2 overflow-x-auto hide-scrollbar">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap border ${activeCategory === cat ? 'bg-primary text-white border-primary shadow-sm' : 'bg-white text-gray-600 border-gray-100 active:bg-gray-50'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Course List - Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-4 flex flex-col gap-4 pb-12 mt-2">
        {loading ? (
        <div className="flex flex-col gap-4 pt-4">
          {/* 加载状态 */}
          {Array(3).fill(0).map((_, idx) => (
            <div key={idx} className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm border border-emerald-50 animate-pulse">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 flex flex-col">
                  <div className="h-4 bg-slate-200 rounded w-32 mb-2"></div>
                  <div className="h-6 bg-slate-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-slate-200 rounded w-1/2 mb-4"></div>
                  <div className="flex items-center gap-3">
                    <div className="h-3 bg-slate-200 rounded w-24"></div>
                    <div className="h-3 bg-slate-200 rounded w-24"></div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="h-4 bg-slate-200 rounded w-16"></div>
                    <div className="h-9 bg-slate-200 rounded-full w-24"></div>
                  </div>
                </div>
                <div className="w-24 h-24 bg-slate-200 rounded-xl shrink-0"></div>
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <span className="material-symbols-outlined text-5xl mb-2 opacity-20">error_outline</span>
          <p className="text-sm font-medium">{error}</p>
        </div>
      ) : filteredCourses.length > 0 ? (
          filteredCourses.map(course => (
            <div key={course.id} className="relative flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm border border-emerald-50 transition-all hover:border-primary/20 active:scale-[0.98] cursor-pointer" onClick={() => navigate(`/course/${course.id}`)}>
              {course.hot && (
                <div className="absolute top-0 right-0 px-3 py-1 bg-primary text-white text-[10px] font-bold rounded-bl-xl rounded-tr-xl z-10">
                  HOT
                </div>
              )}
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 flex flex-col">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="w-1 h-3 bg-primary rounded-full"></span>
                    <span className="text-primary text-[10px] font-bold tracking-wider">{course.tab}</span>
                  </div>
                  <h3 className="text-[#1A1C1B] text-base font-bold leading-tight">{course.title}</h3>
                  <p className="text-[11px] text-gray-500 mt-1 line-clamp-1">{course.desc}</p>
                  <div className="flex items-center gap-3 text-gray-400 text-[11px] mt-3">
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span>{course.lessons} 课时</span>
                    {course.redeemed ? (
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">group</span>{course.redeemed} 已兑</span>
                    ) : (
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">visibility</span>{course.views}</span>
                    )}
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1 text-primary font-bold">
                        <span className="material-symbols-outlined text-base">generating_tokens</span>
                        <span className="text-lg">{course.price}</span>
                        <span className="text-[10px] font-medium text-gray-400 ml-0.5">博雅币</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/course/${course.id}`);
                        }}
                        className="flex-1 px-5 py-1.5 rounded-full text-xs font-bold shadow-md transition-all active:scale-95 bg-primary/5 border border-primary/30 text-primary hover:bg-primary/10">
                        查看详情
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleExchange(course);
                        }}
                        className={`flex-1 px-5 py-1.5 rounded-full text-xs font-bold shadow-md transition-all active:scale-95 ${course.hot ? 'bg-primary text-white shadow-primary/20' : 'border border-primary/30 text-primary bg-primary/5 hover:bg-primary hover:text-white'}`}>
                        立即兑换
                      </button>
                    </div>
                  </div>
                </div>
                <div className="w-24 h-24 bg-center bg-no-repeat bg-cover rounded-xl shrink-0 border border-gray-100 shadow-sm" style={{ backgroundImage: `url(${course.image_url || 'https://picsum.photos/seed/course/400/300'})` }}></div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <span className="material-symbols-outlined text-5xl mb-2 opacity-20">search_off</span>
            <p className="text-sm font-medium">未找到符合条件的课程</p>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 pointer-events-none">
          <div className="bg-slate-900/90 text-white px-6 py-4 rounded-2xl shadow-2xl flex flex-col items-center gap-2 animate-in zoom-in fade-in duration-300">
            <span className="material-symbols-outlined text-primary-light text-3xl">check_circle</span>
            <p className="font-bold">兑换成功!</p>
            <p className="text-xs opacity-80">已成功兑换: {showModal.title}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseList;
