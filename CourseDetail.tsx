import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { coursesAPI } from '../src/services/api';
import { Course, Prerequisite } from '../types';

const CourseDetail: React.FC = () => {
  const navigate = useNavigate();
  const { courseId } = useParams<{ courseId: string }>();
  const [course, setCourse] = useState<(Course & {
    lessonsList?: Array<{
      id: string;
      title: string;
      duration: string;
    }>;
    teacher?: {
      id: string;
      name: string;
      title: string;
      avatar: string;
      bio: string;
      courses_count: number;
      students_count: number;
    };
    contact_info?: {
      wechat: string;
      qq: string;
      email: string;
    };
    prerequisites?: Prerequisite[];
  }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);

  // 获取课程详情
  useEffect(() => {
    const fetchCourseDetail = async () => {
      try {
        setLoading(true);
        if (!courseId) {
          throw new Error('课程ID不存在');
        }
        
        // 这里应该调用API获取课程详情
        // const response = await coursesAPI.getCourseById(courseId);
        // setCourse(response.data);
        
        // 模拟延迟
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // 模拟课程详情数据
        const courseData: { [key: string]: any } = {
          '1': {
            id: '1',
            title: 'AI + 数学：几何奥秘探索',
            description: 'AR辅助教学，让立体几何不再抽象。通过AI技术，将抽象的几何图形转化为直观的3D模型，帮助学生更好地理解几何概念。',
            price: 450,
            lessons: 18,
            image_url: 'https://picsum.photos/seed/math2/400/400',
            tag: '热门课程',
            category: '数学',
            tab: 'AI+ K12课程',
            hot: true,
            redeemed_count: 1250,
            views: 3500,
            lessonsList: [
              { id: '1', title: '第一章：几何基础概念', duration: '25分钟' },
              { id: '2', title: '第二章：立体几何入门', duration: '30分钟' },
              { id: '3', title: '第三章：空间坐标系', duration: '28分钟' },
              { id: '4', title: '第四章：几何变换', duration: '32分钟' }
            ],
            prerequisites: [
              { id: '1', name: '平面几何基础', description: '掌握三角形、四边形、圆等平面图形的基本性质和定理' },
              { id: '2', name: '初中数学基础', description: '理解基本的数学概念、运算和逻辑推理能力' },
              { id: '3', name: '坐标系概念', description: '了解平面直角坐标系的基本原理和应用' }
            ],
            teacher: {
              id: '1',
              name: '张教授',
              title: 'AI数学教育专家',
              avatar: 'https://picsum.photos/seed/teacher1/100/100',
              bio: '拥有15年数学教学经验，专注于AI辅助教育研究，曾获国家级教学成果奖。',
              courses_count: 8,
              students_count: 12500
            },
            contact_info: {
              wechat: 'boya-math-ai',
              qq: '123456789',
              email: 'math-ai@boya.com'
            }
          },
          '2': {
            id: '2',
            title: 'AI + 英语：地道口语陪练',
            description: '本课程采用先进的AI智能口语陪练系统，通过模拟真实对话场景，帮助学生提升英语口语表达能力、听力理解能力和跨文化交流能力。课程融合了语音识别技术、自然语言处理和深度学习算法，为学习者提供个性化的口语练习体验。\n\n【课程特色】\n• AI实时对话陪练：24小时在线，随时随地练习口语\n• 智能语音评估：精准识别发音问题，提供针对性改进建议\n• 场景化学习：覆盖日常、商务、旅行等15+真实场景\n• 个性化学习路径：根据学习者水平定制专属学习计划\n• 文化背景讲解：学习语言的同时了解西方文化\n\n【学习目标】\n• 能够进行流畅的日常英语对话\n• 掌握商务英语核心表达和礼仪\n• 提升英语听力理解速度和准确度\n• 纠正发音问题，拥有地道口语\n• 增强英语沟通自信\n\n课程适合希望提升口语能力的学生、职场人士和英语爱好者，无论你是英语初学者还是有一定基础，都能找到适合自己的学习内容。\n\n本课程由AI技术驱动，结合多年英语教学经验，打造了一套科学有效的口语提升体系。通过系统学习和大量实践，你将能够自信地用英语进行交流，实现口语能力的质的飞跃。',
            price: 600,
            lessons: 24,
            image_url: 'https://picsum.photos/seed/english/400/400',
            tag: '热门课程',
            category: '英语',
            tab: 'AI+ K12课程',
            hot: true,
            redeemed_count: 1850,
            views: 4200,
            lessonsList: [
              { id: '1', title: '第一章：日常口语基础', duration: '20分钟' },
              { id: '2', title: '第二章：商务英语对话', duration: '25分钟' },
              { id: '3', title: '第三章：英语听力训练', duration: '30分钟' },
              { id: '4', title: '第四章：口语发音矫正', duration: '28分钟' },
              { id: '5', title: '第五章：旅行英语实用表达', duration: '22分钟' },
              { id: '6', title: '第六章：跨文化交流技巧', duration: '26分钟' },
              { id: '7', title: '第七章：英语演讲与表达', duration: '28分钟' },
              { id: '8', title: '第八章：AI模拟面试训练', duration: '30分钟' }
            ],
            prerequisites: [
              { id: '1', name: '基础英语词汇', description: '掌握至少1500个常用英语单词' },
              { id: '2', name: '简单英语语法', description: '理解基本的英语语法结构' },
              { id: '3', name: '基础英语听力', description: '能够理解简单的英语对话' }
            ],
            teacher: {
              id: '2',
              name: '李老师',
              title: 'AI英语教育专家',
              avatar: 'https://picsum.photos/seed/teacher2/100/100',
              bio: '拥有10年英语教学经验，专注于AI口语训练研究，曾任知名英语培训机构教学总监。毕业于英国剑桥大学，获得TESOL硕士学位，精通英语教学法和AI教育技术。曾主导开发过多款英语学习APP和AI教学系统，帮助数万名学生提升英语水平。',
              courses_count: 12,
              students_count: 18500
            },
            contact_info: {
              wechat: 'boya-english-ai',
              qq: '987654321',
              email: 'english-ai@boya.com'
            }
          }
        };

        // 根据courseId获取对应课程数据
        const selectedCourse = courseData[courseId] || null;
        if (!selectedCourse) {
          throw new Error('课程不存在');
        }
        setCourse(selectedCourse);
      } catch (err: any) {
        console.error('获取课程详情失败:', err);
        setError(err.message || '获取课程详情失败，请稍后重试');
      } finally {
        setLoading(false);
      }
    };

    fetchCourseDetail();
  }, [courseId]);

  // 处理课程兑换
  const handleExchange = () => {
    setShowModal(true);
    setTimeout(() => setShowModal(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white animate-in fade-in duration-300">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-sm font-bold text-gray-500">加载课程详情中...</p>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
        <div className="bg-primary/5 rounded-2xl p-8 border border-primary/10 w-full max-w-sm flex flex-col items-center text-center">
          <div className="mb-6">
            <span className="material-symbols-outlined text-6xl text-primary/20 animate-pulse-slow">
              error_outline
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-700 mb-2">课程不存在</h3>
          <p className="text-slate-400 text-sm font-medium mb-6 leading-relaxed">
            抱歉，您访问的课程不存在或已被移除。
          </p>
          <button
            onClick={() => navigate(-1)}
            className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all"
          >
            返回课程列表
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white animate-in fade-in duration-300">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 nav-blur px-4 py-4 flex items-center justify-between border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-2xl text-primary font-bold">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight">课程详情</h1>
        <div className="w-10"></div> {/* 占位，保持标题居中 */}
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Course Image */}
        <div className="relative w-full h-64 bg-center bg-cover" style={{ backgroundImage: `url(${course.image_url})` }}>
          {course.hot && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-white text-[10px] font-bold rounded-full">
              HOT
            </div>
          )}
        </div>

        {/* Course Info */}
        <div className="px-5 py-6 space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-primary text-sm font-bold">{course.tab}</span>
              <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
              <span className="text-gray-500 text-sm">{course.category}</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">{course.title}</h2>
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">school</span>
              {course.lessons} 课时
            </div>
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">visibility</span>
              {course.views} 浏览
            </div>
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">person</span>
              {course.redeemed_count} 已兑
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <h3 className="text-lg font-bold text-slate-800 mb-3">课程简介</h3>
            <p className="text-gray-600 leading-relaxed">{course.description}</p>
          </div>

          {/* Contact Teacher */}
          <div className="pt-4 border-t border-gray-100">
            <h3 className="text-lg font-bold text-slate-800 mb-3">联系老师</h3>
            <div className="grid grid-cols-1 gap-3">
              <button 
                onClick={() => navigate('/contact-teacher', { state: { courseId: course.id, courseName: course.title } })} 
                className="flex flex-col items-center justify-center p-5 bg-primary/5 border border-primary/20 rounded-xl text-primary hover:bg-primary/10 transition-all"
              >
                <span className="material-symbols-outlined text-xl mb-2">contact_support</span>
                <span className="text-sm font-medium">填写咨询信息</span>
                <span className="text-xs text-gray-500 mt-1">点击提交您的咨询，老师会尽快回复</span>
              </button>
            </div>
          </div>

          {/* Prerequisites */}
          <div className="pt-4 border-t border-gray-100">
            <h3 className="text-lg font-bold text-slate-800 mb-3">前序学习条件</h3>
            <div className="bg-primary/5 rounded-xl p-5 border border-primary/10">
              {course.prerequisites && course.prerequisites.length > 0 ? (
                <div className="space-y-4">
                  {course.prerequisites.map((prereq: any) => (
                    <div key={prereq.id} className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                      <h4 className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary"></span>
                        {prereq.name}
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {prereq.description}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <span className="material-symbols-outlined text-5xl text-gray-300 mb-3">check_circle_outline</span>
                  <p className="text-sm font-medium text-gray-500">无特殊前序学习条件</p>
                  <p className="text-xs text-gray-400 mt-1">可以直接开始学习本课程</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="sticky bottom-0 z-30 bg-white border-t border-gray-100 px-5 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-primary text-2xl font-bold">{course.price}</span>
            <span className="text-sm text-gray-500">博雅币</span>
          </div>
          <button
            onClick={handleExchange}
            className="px-8 py-3 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/20 transition-all hover:bg-primary-accent active:scale-95"
          >
            立即兑换
          </button>
        </div>
      </footer>

      {/* Exchange Success Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 pointer-events-none">
          <div className="bg-slate-900/90 text-white px-6 py-4 rounded-2xl shadow-2xl flex flex-col items-center gap-2 animate-in zoom-in fade-in duration-300">
            <span className="material-symbols-outlined text-primary-light text-3xl">check_circle</span>
            <p className="font-bold">兑换成功!</p>
            <p className="text-xs opacity-80">已成功兑换课程: {course.title}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseDetail;