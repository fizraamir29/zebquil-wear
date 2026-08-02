'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, Package, ShoppingBag, Users, Settings,
  BarChart3, Image as ImageIcon, LogOut, ChevronLeft,
  ChevronRight, ExternalLink, Bell, Menu, X, Store,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingBag },
  { label: 'Customers', href: '/admin/customers', icon: Users },
  { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  { label: 'Media', href: '/admin/media', icon: ImageIcon },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await fetch('/api/auth/admin-logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center px-4 py-5 border-b border-[#2c3338] ${collapsed ? 'justify-center' : 'space-x-3'}`}>
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="font-serif font-bold text-[#1d2327] text-sm">Z</span>
        </div>
        {!collapsed && (
          <div>
            <p className="text-white text-xs font-bold tracking-wide leading-none">ZEBQUIL WEAR</p>
            <p className="text-[#a7aaad] text-[10px] mt-0.5">Admin Panel</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 space-y-0.5 overflow-y-auto px-2">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href || (href !== '/admin' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-all group ${
                isActive
                  ? 'bg-[#2271b1] text-white'
                  : 'text-[#a7aaad] hover:bg-[#2c3338] hover:text-white'
              } ${collapsed ? 'justify-center' : 'space-x-3'}`}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-[#a7aaad] group-hover:text-white'}`} />
              {!collapsed && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="border-t border-[#2c3338] p-3 space-y-1">
        <Link
          href="/"
          target="_blank"
          className={`flex items-center text-[#a7aaad] hover:text-white hover:bg-[#2c3338] rounded-lg px-3 py-2.5 text-xs font-medium transition ${collapsed ? 'justify-center' : 'space-x-3'}`}
        >
          <Store className="w-4 h-4 flex-shrink-0" />
          {!collapsed && (
            <span className="flex items-center space-x-1">
              <span>View Store</span>
              <ExternalLink className="w-3 h-3" />
            </span>
          )}
        </Link>
        <button
          onClick={handleLogout}
          className={`w-full flex items-center text-[#a7aaad] hover:text-red-400 hover:bg-[#2c3338] rounded-lg px-3 py-2.5 text-xs font-medium transition ${collapsed ? 'justify-center' : 'space-x-3'}`}
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#f0f0f1] font-sans overflow-hidden">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col bg-[#1d2327] transition-all duration-300 flex-shrink-0 ${
          collapsed ? 'w-[60px]' : 'w-[260px]'
        }`}
      >
        <SidebarContent />
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute top-1/2 -translate-y-1/2 bg-[#2c3338] text-white rounded-full w-5 h-5 flex items-center justify-center border border-[#50575e] hover:bg-[#2271b1] transition z-10"
          style={{ left: collapsed ? 48 : 248 }}
        >
          {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
        </button>
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-[260px] bg-[#1d2327] flex flex-col h-full">
            <SidebarContent />
          </div>
          <div className="flex-1 bg-black/50" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Admin Top Bar */}
        <header className="bg-[#1d2327] lg:bg-white border-b border-[#c3c4c7] h-[46px] flex items-center px-4 justify-between flex-shrink-0 shadow-sm z-10">
          <div className="flex items-center space-x-3">
            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-white p-1"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden lg:flex items-center space-x-2 text-xs text-neutral-500">
              <span className="font-bold text-[#1d2327]">ZEBQUIL WEAR</span>
              <span>/</span>
              <span>Admin</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button className="text-neutral-500 hover:text-black transition relative">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <Link href="/" target="_blank" className="hidden sm:flex items-center space-x-1 text-xs text-[#2271b1] font-medium hover:underline">
              <span>View Store</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <div className="w-7 h-7 bg-[#2271b1] rounded-full flex items-center justify-center text-white text-xs font-bold">
              A
            </div>
          </div>
        </header>

        {/* Scrollable content area */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
