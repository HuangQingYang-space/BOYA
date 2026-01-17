import React from 'react';

interface EmptyStateProps {
  icon: string;
  title: string;
  description?: string;
  actionButton?: { 
    text: string;
    onClick: () => void;
  };
  variant?: 'default' | 'course' | 'order' | 'record' | 'message';
}

const EmptyState: React.FC<EmptyStateProps> = ({ 
  icon, 
  title, 
  description = '',
  actionButton,
  variant = 'default'
}) => {
  const iconVariants = {
    default: 'text-5xl text-slate-300',
    course: 'text-6xl text-primary/20',
    order: 'text-6xl text-blue-200',
    record: 'text-6xl text-green-200',
    message: 'text-6xl text-purple-200'
  };

  const containerVariants = {
    default: 'bg-white rounded-2xl p-8',
    course: 'bg-primary/5 rounded-2xl p-8 border border-primary/10',
    order: 'bg-blue-50 rounded-2xl p-8 border border-blue-100',
    record: 'bg-green-50 rounded-2xl p-8 border border-green-100',
    message: 'bg-purple-50 rounded-2xl p-8 border border-purple-100'
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
      <div className={`${containerVariants[variant]} w-full max-w-sm flex flex-col items-center text-center`}>
        <div className="mb-6">
          <span className={`material-symbols-outlined ${iconVariants[variant]} animate-pulse-slow`}>
            {icon}
          </span>
        </div>
        <h3 className="text-xl font-bold text-slate-700 mb-2">{title}</h3>
        {description && <p className="text-slate-400 text-sm font-medium mb-6 leading-relaxed">{description}</p>}
        {actionButton && (
          <button
            onClick={actionButton.onClick}
            className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all"
          >
            {actionButton.text}
          </button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;