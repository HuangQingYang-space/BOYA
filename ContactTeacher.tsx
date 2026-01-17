import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface ContactTeacherProps {
  courseId?: string;
}

const ContactTeacher: React.FC<ContactTeacherProps> = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Extract course information from location state
  const courseId = location.state?.courseId;
  const courseName = location.state?.courseName || '';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.phone || !formData.message) {
      setError('请填写必填项');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      // Simulate API call to submit form
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Handle success
      setSuccess(true);
      
      // Reset form after delay
      setTimeout(() => {
        setSuccess(false);
        navigate(-1);
      }, 2000);
    } catch (err) {
      setError('提交失败，请稍后重试');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white animate-in fade-in duration-300">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 nav-blur px-4 py-4 flex items-center justify-between border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-2xl text-primary font-bold">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight">联系老师</h1>
        <div className="w-10"></div> {/* 占位，保持标题居中 */}
      </header>

      {/* Main Content */}
      <main className="flex-1 p-5 overflow-auto">
        <div className="max-w-md mx-auto">
          <h2 className="text-xl font-bold text-slate-800 mb-5">填写咨询信息</h2>
          
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
              {error}
            </div>
          )}
          
          {success && (
            <div className="mb-4 p-3 bg-green-50 text-green-600 rounded-xl text-sm">
              提交成功！我们会尽快与您联系。
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                姓名 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                placeholder="请输入您的姓名"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                手机号 <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                placeholder="请输入您的手机号"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                邮箱
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                placeholder="请输入您的邮箱"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                咨询课程
              </label>
              <input
                type="text"
                name="course"
                value={formData.course || courseName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                placeholder="请输入您要咨询的课程"
                disabled={!!courseName}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                咨询内容 <span className="text-red-500">*</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                rows={5}
                placeholder="请详细描述您的咨询内容"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className={`w-full py-3 rounded-xl font-bold shadow-md transition-all ${submitting ? 'bg-primary/70 cursor-not-allowed' : 'bg-primary text-white hover:bg-primary-accent active:scale-95'}`}
            >
              {submitting ? '提交中...' : '提交咨询'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default ContactTeacher;