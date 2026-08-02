'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShoppingBag, DollarSign, Package, Users, Plus, ArrowUpRight,
  TrendingUp, Clock, CheckCircle2, Truck, BarChart3, ArrowRight,
} from 'lucide-react';
import { getOrdersStore, getProductsStore, Order } from '@/lib/data';

const STATUS_CONFIG: Record<string, { color: string; icon: React.ReactNode }> = {
  Pending:    { color: 'bg-amber-100 text-amber-700 border-amber-200',    icon: <Clock className="w-3 h-3" /> },
  Confirmed:  { color: 'bg-blue-100 text-blue-700 border-blue-200',       icon: <CheckCircle2 className="w-3 h-3" /> },
  Processing: { color: 'bg-purple-100 text-purple-700 border-purple-200', icon: <BarChart3 className="w-3 h-3" /> },
  Shipped:    { color: 'bg-indigo-100 text-indigo-700 border-indigo-200', icon: <Truck className="w-3 h-3" /> },
  Delivered:  { color: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: <CheckCircle2 className="w-3 h-3" /> },
};

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const products = getProductsStore();

  useEffect(() => {
    setOrders(getOrdersStore());
  }, []);

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status === 'Pending').length;

  const kpis = [
    {
      label: 'Gross Revenue',
      value: `PKR ${totalRevenue.toLocaleString()}`,
      sub: '↑ Live from checkout',
      icon: DollarSign,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      label: 'Total Orders',
      value: orders.length.toString(),
      sub: `${pendingOrders} pending`,
      icon: ShoppingBag,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: 'Active Products',
      value: products.length.toString(),
      sub: 'Published to storefront',
      icon: Package,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
    {
      label: 'Registered Patrons',
      value: '142',
      sub: 'PK & Int\'l buyers',
      icon: Users,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
  ];

  return (
    <div className="p-6 sm:p-8 space-y-6">

      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1d2327]">Dashboard</h1>
          <p className="text-sm text-neutral-500 mt-0.5">Welcome back, Admin — here's your store overview.</p>
        </div>
        <div className="flex items-center space-x-3">
          <Link
            href="/admin/products"
            className="flex items-center space-x-2 bg-[#2271b1] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#135e96] transition shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </Link>
          <Link
            href="/"
            target="_blank"
            className="flex items-center space-x-2 bg-white text-[#1d2327] border border-[#c3c4c7] px-4 py-2 rounded-lg text-sm font-semibold hover:bg-neutral-50 transition shadow-sm"
          >
            <span>View Store</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {kpis.map(({ label, value, sub, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-xl border border-[#c3c4c7] p-5 shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">{label}</p>
              <div className={`${bg} p-2 rounded-lg`}>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-[#1d2327] mt-3">{value}</p>
            <p className="text-xs text-neutral-400 mt-1 flex items-center space-x-1">
              <TrendingUp className="w-3 h-3 text-emerald-500" />
              <span>{sub}</span>
            </p>
          </div>
        ))}
      </div>

      {/* Two column layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Recent Orders — 2 cols */}
        <div className="xl:col-span-2 bg-white rounded-xl border border-[#c3c4c7] shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#f0f0f1]">
            <h2 className="font-bold text-[#1d2327] text-sm">Recent Orders</h2>
            <Link href="/admin/orders" className="text-[#2271b1] text-xs font-semibold hover:underline flex items-center space-x-1">
              <span>View All</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            {orders.length === 0 ? (
              <div className="text-center py-12 text-neutral-400">
                <ShoppingBag className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p className="text-sm">No orders yet</p>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-[#f6f7f7] border-b border-[#e0e0e0]">
                  <tr>
                    {['Order', 'Customer', 'City', 'Total', 'Status', 'Date'].map((h) => (
                      <th key={h} className="px-4 py-2.5 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0f0f1]">
                  {orders.slice(0, 8).map((ord) => {
                    const cfg = STATUS_CONFIG[ord.status] || STATUS_CONFIG.Pending;
                    return (
                      <tr key={ord.id} className="hover:bg-[#f6f7f7] transition">
                        <td className="px-4 py-3 font-mono font-bold text-[#2271b1] text-xs">#{ord.orderNumber}</td>
                        <td className="px-4 py-3 font-semibold text-[#1d2327]">{ord.customerName}</td>
                        <td className="px-4 py-3 text-neutral-500 text-xs">{ord.city}</td>
                        <td className="px-4 py-3 font-bold text-[#1d2327]">PKR {ord.total.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-full border text-[10px] font-semibold ${cfg.color}`}>
                            {cfg.icon}
                            <span>{ord.status}</span>
                          </span>
                        </td>
                        <td className="px-4 py-3 text-neutral-400 text-xs">{ord.createdAt}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Quick Actions + Product Summary — 1 col */}
        <div className="space-y-5">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-[#c3c4c7] shadow-sm p-5 space-y-3">
            <h2 className="font-bold text-[#1d2327] text-sm">Quick Actions</h2>
            {[
              { label: 'Add New Product', href: '/admin/products', color: 'bg-[#2271b1] text-white hover:bg-[#135e96]' },
              { label: 'View All Orders', href: '/admin/orders', color: 'bg-white text-[#1d2327] border border-[#c3c4c7] hover:bg-neutral-50' },
              { label: 'Manage Customers', href: '/admin/customers', color: 'bg-white text-[#1d2327] border border-[#c3c4c7] hover:bg-neutral-50' },
              { label: 'Store Settings', href: '/admin/settings', color: 'bg-white text-[#1d2327] border border-[#c3c4c7] hover:bg-neutral-50' },
            ].map(({ label, href, color }) => (
              <Link key={label} href={href} className={`block text-center py-2 rounded-lg text-sm font-semibold transition ${color}`}>
                {label}
              </Link>
            ))}
          </div>

          {/* Products by Category */}
          <div className="bg-white rounded-xl border border-[#c3c4c7] shadow-sm p-5 space-y-3">
            <h2 className="font-bold text-[#1d2327] text-sm">Products by Category</h2>
            {['Women', 'Men', 'Bridal', 'Shoes', 'Accessories'].map((cat) => {
              const count = products.filter((p) => p.category === cat).length;
              const pct = products.length ? Math.round((count / products.length) * 100) : 0;
              return (
                <div key={cat}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-[#1d2327]">{cat}</span>
                    <span className="text-neutral-400">{count} items</span>
                  </div>
                  <div className="h-1.5 bg-[#f0f0f1] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#2271b1] rounded-full transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
