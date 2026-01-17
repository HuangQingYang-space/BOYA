import React, { ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(error: Error) {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // 可以在这里记录错误到错误追踪服务
    console.error('React Error:', error);
    console.error('Error Info:', errorInfo);
    this.setState({ errorInfo });
  }

  resetError = () => {
    this.setState({
      hasError: false,
      error: undefined,
      errorInfo: undefined,
    });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white p-6">
          <div className="max-w-md w-full text-center">
            <div className="text-8xl text-red-200 mb-4">
              <span className="material-symbols-outlined">error_outline</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-3">页面出错了</h2>
            <p className="text-slate-500 mb-6 leading-relaxed">
              很抱歉，页面发生了一些意外。请尝试刷新页面或返回首页。
            </p>
            <div className="space-y-3">
              <button
                onClick={this.resetError}
                className="w-full bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all"
              >
                重试
              </button>
              <button
                onClick={() => {
                  window.location.href = '/';
                }}
                className="w-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-6 py-3 rounded-xl font-bold active:scale-95 transition-all"
              >
                返回首页
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;