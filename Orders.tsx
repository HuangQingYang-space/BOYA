import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Orders: React.FC = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  // 模拟获取订单数据
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        // 这里应该调用API获取订单列表
        // const response = await orderAPI.getOrders(userId, activeTab);
        // setOrders(response.data);
        
        // 模拟延迟
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // 模拟订单数据
        setOrders([
          {
            id: '1',
            courseTitle: '初中数学函数入门',
            orderDate: '2026-01-17',
            coins: 150,
            status: 'completed',
            orderNumber: 'BOYA202601170001'
          },
          {
            id: '2',
            courseTitle: '高中英语词汇突破',
            orderDate: '2026-01-16',
            coins: 120,
            status: 'processing',
            orderNumber: 'BOYA202601160002'
          },
          {
            id: '3',
            courseTitle: '物理力学实验课',
            orderDate: '2026-01-15',
            coins: 200,
            status: 'completed',
            orderNumber: 'BOYA202601150003'
          }
        ]);
      } catch (error) {
        console.error('获取订单失败:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [activeTab]);

  // 根据当前标签过滤订单
  const filteredOrders = orders.filter(order => {
    if (activeTab === 'all') return true;
    return order.status === activeTab;
  });

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return '已完成';
      case 'processing': return '处理中';
      case 'cancelled': return '已取消';
      default: return status;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-6 py-4 flex items-center justify-between border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-2xl text-primary font-bold">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight">我的订单</h1>
        <div className="w-10"></div> {/* 占位，保持标题居中 */}
      </header>

      {/* Tab Navigation */}
      <div className="flex bg-white border-b border-gray-100 overflow-x-auto">
        {[
          { key: 'all', label: '全部订单' },
          { key: 'completed', label: '已完成' },
          { key: 'processing', label: '处理中' },
          { key: 'cancelled', label: '已取消' }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-6 py-3 text-sm font-bold whitespace-nowrap transition-colors ${activeTab === tab.key ? 'text-primary border-b-2 border-primary' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="px-5 space-y-6 mt-6">
        {/* Orders List */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold text-slate-800">订单列表</h2>
            <span className="text-sm font-bold text-primary">
              {filteredOrders.length} 条订单
            </span>
          </div>
          
          <div className="space-y-4">
            {loading ? (
              // 加载状态
              Array(3).fill(0).map((_, idx) => (
                <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 animate-pulse">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-24 h-6 bg-slate-200 rounded animate-pulse"></div>
                    <div className="w-20 h-4 bg-slate-200 rounded animate-pulse"></div>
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
              filteredOrders.map((order) => (
                <div 
                  key={order.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-slate-800">{order.courseTitle}</h3>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${order.status === 'completed' ? 'bg-green-100 text-green-600' : order.status === 'processing' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] text-gray-500">
                      <span>订单号: {order.orderNumber}</span>
                      <span>{order.orderDate}</span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-primary text-sm">monetization_on</span>
                        <span className="text-xs font-bold text-primary">{order.coins} 博雅币</span>
                      </div>
                      <button 
                        onClick={() => {/* 查看订单详情 */}}
                        className="text-xs font-bold text-primary hover:text-primary-accent"
                      >
                        查看详情
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
            
            {!loading && filteredOrders.length === 0 && (
              <div className="text-center py-12">
                <span className="material-symbols-outlined text-6xl text-gray-200">receipt_long</span>
                <p className="text-gray-400 mt-3">暂无订单记录</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Orders;