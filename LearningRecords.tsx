import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../src/services/api';

const LearningRecords: React.FC = () => {
  const navigate = useNavigate();
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 获取用户ID
  const getUserId = () => {
    const user = localStorage.getItem('user');
    if (user) {
      const userObj = JSON.parse(user);
      return userObj.id;
    }
    return null;
  };

  // 模拟获取学习记录数据
  useEffect(() => {
    const fetchLearningRecords = async () => {
      try {
        setLoading(true);
        const userId = getUserId();
        if (!userId) {
          throw new Error('用户未登录');
        }
        
        // 这里应该调用API获取学习记录
        // const response = await userAPI.getUserLearningRecords(userId);
        // setRecords(response.data);
        
        // 模拟延迟
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // 模拟学习记录数据
        setRecords([
          {
            id: '1',
            courseTitle: '初中数学函数入门',
            date: '2026-01-17',
            duration: '45分钟',
            progress: '80%',
            status: 'completed'
          },
          {
            id: '2',
            courseTitle: '高中英语词汇突破',
            date: '2026-01-16',
            duration: '30分钟',
            progress: '50%',
            status: 'in_progress'
          },
          {
            id: '3',
            courseTitle: '物理力学实验课',
            date: '2026-01-15',
            duration: '60分钟',
            progress: '100%',
            status: 'completed'
          }
        ]);
      } catch (error) {
        console.error('获取学习记录失败:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLearningRecords();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-6 py-4 flex items-center justify-between border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-2xl text-primary font-bold">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight">学习记录</h1>
        <div className="w-10"></div> {/* 占位，保持标题居中 */}
      </header>

      {/* Main Content */}
      <main className="px-5 space-y-6 mt-6">
        {/* Learning Records */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold text-slate-800">我的学习记录</h2>
            <span className="text-sm font-bold text-primary">
              {records.length} 条记录
            </span>
          </div>
          
          <div className="space-y-4">
            {loading ? (
              // 加载状态
              Array(3).fill(0).map((_, idx) => (
                <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 animate-pulse">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-24 h-6 bg-slate-200 rounded animate-pulse"></div>
                    <div className="w-16 h-4 bg-slate-200 rounded animate-pulse"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-4 bg-slate-200 rounded animate-pulse"></div>
                    <div className="flex justify-between">
                      <div className="w-16 h-3 bg-slate-200 rounded animate-pulse"></div>
                      <div className="w-16 h-3 bg-slate-200 rounded animate-pulse"></div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              records.map((record) => (
                <div 
                  key={record.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-slate-800">{record.courseTitle}</h3>
                    <span className="text-xs font-medium text-primary">{record.status === 'completed' ? '已完成' : '进行中'}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] text-gray-500">
                      <span>{record.date}</span>
                      <span>{record.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-xs text-gray-500">进度</div>
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary" 
                          style={{ 
                            width: record.progress, 
                            backgroundColor: record.status === 'completed' ? '#10B981' : '#3B82F6' 
                          }}
                        ></div>
                      </div>
                      <div className="text-xs font-bold text-slate-800 min-w-[40px] text-right">{record.progress}</div>
                    </div>
                  </div>
                </div>
              ))
            )}
            
            {!loading && records.length === 0 && (
              <div className="text-center py-12">
                <span className="material-symbols-outlined text-6xl text-gray-200">history_edu</span>
                <p className="text-gray-400 mt-3">暂无学习记录</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default LearningRecords;