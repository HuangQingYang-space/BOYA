import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Coupons: React.FC = () => {
  const navigate = useNavigate();
  const [coupons, setCoupons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 模拟获取优惠券数据
  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        setLoading(true);
        // 这里应该调用API获取优惠券列表
        // const response = await couponAPI.getCoupons(userId);
        // setCoupons(response.data);
        
        // 模拟延迟
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // 模拟优惠券数据
        setCoupons([
          {
            id: '1',
            name: '新人专享优惠券',
            discount: '9折',
            minAmount: 100,
            validUntil: '2026-12-31',
            isUsed: false
          },
          {
            id: '2',
            name: '学习课程优惠券',
            discount: '8.5折',
            minAmount: 200,
            validUntil: '2026-06-30',
            isUsed: false
          },
          {
            id: '3',
            name: '充值满减券',
            discount: '立减50元',
            minAmount: 500,
            validUntil: '2026-03-31',
            isUsed: true
          }
        ]);
      } catch (error) {
        console.error('获取优惠券失败:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCoupons();
  }, []);

  const handleCouponClick = (coupon: any) => {
    if (!coupon.isUsed) {
      // 处理优惠券使用逻辑
      alert(`使用优惠券: ${coupon.name}`);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-scholar-light pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 nav-blur px-6 py-4 flex items-center justify-between border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-2xl text-primary font-bold">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight">我的优惠券</h1>
        <div className="w-10"></div> {/* 占位，保持标题居中 */}
      </header>

      {/* Main Content */}
      <main className="px-5 space-y-6 mt-6">
        {/* Available Coupons */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold text-slate-800">可用优惠券</h2>
            <span className="text-sm font-bold text-primary">
              {coupons.filter(coupon => !coupon.isUsed).length} 张
            </span>
          </div>
          
          <div className="space-y-4">
            {loading ? (
              // 加载状态
              Array(2).fill(0).map((_, idx) => (
                <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 animate-pulse">
                  <div className="flex items-center justify-between">
                    <div className="w-24 h-8 bg-slate-200 rounded animate-pulse"></div>
                    <div className="w-16 h-4 bg-slate-200 rounded animate-pulse"></div>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="w-full h-4 bg-slate-200 rounded animate-pulse"></div>
                    <div className="w-32 h-3 bg-slate-200 rounded animate-pulse"></div>
                  </div>
                </div>
              ))
            ) : (
              coupons
                .filter(coupon => !coupon.isUsed)
                .map((coupon) => (
                  <div 
                    key={coupon.id}
                    onClick={() => handleCouponClick(coupon)}
                    className="cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="text-2xl font-black text-primary">
                          {coupon.discount}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-slate-800">{coupon.name}</h3>
                          <p className="text-[10px] text-gray-500">满 {coupon.minAmount} 可用</p>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                    </div>
                    <div className="mt-3 text-[10px] text-gray-400">
                      有效期至: {coupon.validUntil}
                    </div>
                  </div>
                ))
            )}
            
            {!loading && coupons.filter(coupon => !coupon.isUsed).length === 0 && (
              <div className="text-center py-12">
                <span className="material-symbols-outlined text-6xl text-gray-200">discount</span>
                <p className="text-gray-400 mt-3">暂无可用优惠券</p>
              </div>
            )}
          </div>
        </section>

        {/* Used Coupons */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold text-slate-800">已使用优惠券</h2>
            <span className="text-sm font-bold text-gray-400">
              {coupons.filter(coupon => coupon.isUsed).length} 张
            </span>
          </div>
          
          <div className="space-y-4">
            {loading ? (
              // 加载状态
              Array(1).fill(0).map((_, idx) => (
                <div key={idx} className="bg-gray-50 rounded-2xl shadow-sm border border-gray-100 p-4 animate-pulse">
                  <div className="flex items-center justify-between">
                    <div className="w-24 h-8 bg-slate-200 rounded animate-pulse"></div>
                    <div className="w-16 h-4 bg-slate-200 rounded animate-pulse"></div>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="w-full h-4 bg-slate-200 rounded animate-pulse"></div>
                    <div className="w-32 h-3 bg-slate-200 rounded animate-pulse"></div>
                  </div>
                </div>
              ))
            ) : (
              coupons
                .filter(coupon => coupon.isUsed)
                .map((coupon) => (
                  <div 
                    key={coupon.id}
                    className="bg-gray-50 rounded-2xl shadow-sm border border-gray-100 p-4 opacity-60"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="text-2xl font-black text-gray-400">
                          {coupon.discount}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-500">{coupon.name}</h3>
                          <p className="text-[10px] text-gray-500">满 {coupon.minAmount} 可用</p>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-gray-400">check_circle</span>
                    </div>
                    <div className="mt-3 text-[10px] text-gray-400">
                      有效期至: {coupon.validUntil}
                    </div>
                  </div>
                ))
            )}
            
            {!loading && coupons.filter(coupon => coupon.isUsed).length === 0 && (
              <div className="text-center py-12">
                <span className="material-symbols-outlined text-6xl text-gray-200">check_circle</span>
                <p className="text-gray-400 mt-3">暂无已使用优惠券</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Coupons;