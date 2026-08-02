'use client';
import React from 'react';
import { BarChart3, TrendingUp, ShoppingBag, DollarSign } from 'lucide-react';

export default function AnalyticsPage() {
  const monthly = [
    { month: 'Mar', revenue: 45000, orders: 3 },
    { month: 'Apr', revenue: 82000, orders: 5 },
    { month: 'May', revenue: 61000, orders: 4 },
    { month: 'Jun', revenue: 110000, orders: 7 },
    { month: 'Jul', revenue: 98000, orders: 6 },
    { month: 'Aug', revenue: 29900, orders: 1 },
  ];
  const max = Math.max(...monthly.map((m) => m.revenue));

  return (
    <div className="p-6 sm:p-8 space-y-6">
      <h1 className="text-2xl font-bold text-[#1d2327]">Analytics</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          { label: 'Total Revenue YTD', value: 'PKR 4,25,900', icon: DollarSign, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'Orders This Month', value: '1', icon: ShoppingBag, color: 'text-blue-600 bg-blue-50' },
          { label: 'Avg Order Value', value: 'PKR 29,900', icon: TrendingUp, color: 'text-purple-600 bg-purple-50' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl border border-[#c3c4c7] shadow-sm p-5 flex items-center space-x-4">
            <div className={`p-3 rounded-xl ${color.split(' ')[1]}`}>
              <Icon className={`w-5 h-5 ${color.split(' ')[0]}`} />
            </div>
            <div>
              <p className="text-xs text-neutral-500">{label}</p>
              <p className="text-lg font-bold text-[#1d2327]">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-[#c3c4c7] shadow-sm p-6">
        <h2 className="font-bold text-[#1d2327] text-sm mb-6">Monthly Revenue (PKR)</h2>
        <div className="flex items-end space-x-4 h-40">
          {monthly.map((m) => (
            <div key={m.month} className="flex-1 flex flex-col items-center space-y-2">
              <span className="text-[10px] text-neutral-400">
                {(m.revenue / 1000).toFixed(0)}k
              </span>
              <div
                className="w-full bg-[#2271b1] rounded-t-md transition-all duration-700 hover:bg-[#135e96]"
                style={{ height: `${(m.revenue / max) * 100}%` }}
              />
              <span className="text-[11px] font-semibold text-neutral-500">{m.month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
