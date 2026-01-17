
import React from 'react';
import { useNavigate } from 'react-router-dom';
import EmptyState from './EmptyState';

const MyCourses: React.FC = () => {
  const navigate = useNavigate();
  
  // 模拟空状态，实际项目中这会来自API或状态管理
  const courses: { title: string; progress: number; lastStudy: string; image: string }[] = [];

  return (
    <div className="flex flex-col min-h-screen bg-white animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-4 py-4 flex items-center gap-3 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-slate-600">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">我的兑换课程</h1>
      </header>

      <main className="flex-1">
        {courses.length === 0 ? (
          <EmptyState
            icon="school"
            title="还没有兑换课程"
            description="快去课程库看看有没有喜欢的课程吧，使用博雅币即可兑换优质课程资源！"
            actionButton={{ 
              text: '去课程库', 
              onClick: () => navigate('/courses') 
            }}
            variant="course"
          />
        ) : (
          <div className="p-4 space-y-4">
            {courses.map((course, idx) => (
              <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-white border border-emerald-50 shadow-sm active:bg-emerald-50/30 transition-all hover:shadow-md">
                <img src={course.image} className="w-20 h-20 rounded-xl object-cover" />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">{course.title}</h3>
                    <p className="text-[10px] text-slate-400 mt-1">上次学习：{course.lastStudy}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-bold text-primary">
                      <span>学习进度 {course.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-emerald-50 rounded-full overflow-hidden">
                      <div className="h-full bg-primary transition-all duration-500" style={{ width: `${course.progress}%` }}></div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <button className="bg-primary text-white text-[10px] font-bold px-3 py-1.5 rounded-lg active:scale-95 transition-transform hover:bg-primary/90">
                    继续学习
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyCourses;
