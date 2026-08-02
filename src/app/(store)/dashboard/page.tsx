'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { User, Package, Heart, MapPin, ShieldCheck, LogOut } from 'lucide-react';
import { useCartStore } from '@/lib/cartStore';
import { useAuthStore } from '@/lib/authStore';
import { getOrdersStore } from '@/lib/data';
import ProductCard from '@/components/store/ProductCard';

function DashboardContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') || 'orders';

  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'profile'>(initialTab as any);
  const wishlist = useCartStore((state: any) => state.wishlist);
  const orders = getOrdersStore();
  const { user, isLoggedIn, logout } = useAuthStore();

  return (
    <div className="bg-white text-[#111111] min-h-screen py-12 px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto border-b border-neutral-200 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-400 block">CLIENT PRIVILEGE SALON</span>
          <h1 className="font-serif text-3xl uppercase tracking-wider font-light text-black">PATRON DASHBOARD</h1>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-4">
          {isLoggedIn && user && (
            <div className="text-right">
              <p className="text-sm font-semibold text-black">{user.name}</p>
              <p className="text-[11px] text-neutral-400">{user.email}</p>
            </div>
          )}
          <div className="flex items-center space-x-2 text-xs text-neutral-500">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>VIP Patron</span>
          </div>
          {isLoggedIn && (
            <button
              onClick={logout}
              className="flex items-center space-x-1.5 text-xs text-neutral-400 hover:text-red-500 transition border border-neutral-200 px-3 py-1.5 rounded-full"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Tabs Container */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Navigation Sidebar (3 cols) */}
        <div className="md:col-span-3 bg-white border border-neutral-200 p-4 rounded-2xl space-y-1 h-fit shadow-sm">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left px-4 py-3 text-xs uppercase font-semibold tracking-wider flex items-center space-x-3 rounded-xl transition ${
              activeTab === 'orders' ? 'bg-black text-white' : 'text-neutral-500 hover:bg-neutral-50 hover:text-black'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Order History ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`w-full text-left px-4 py-3 text-xs uppercase font-semibold tracking-wider flex items-center space-x-3 rounded-xl transition ${
              activeTab === 'wishlist' ? 'bg-black text-white' : 'text-neutral-500 hover:bg-neutral-50 hover:text-black'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Saved Wishlist ({wishlist.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left px-4 py-3 text-xs uppercase font-semibold tracking-wider flex items-center space-x-3 rounded-xl transition ${
              activeTab === 'profile' ? 'bg-black text-white' : 'text-neutral-500 hover:bg-neutral-50 hover:text-black'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile &amp; Address</span>
          </button>
        </div>

        {/* Content Area (9 cols) */}
        <div className="md:col-span-9 bg-white border border-neutral-200 p-6 sm:p-8 rounded-2xl min-h-[450px] shadow-sm">
          
          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h3 className="font-serif text-xl uppercase tracking-wider border-b border-neutral-100 pb-3 text-black">
                Your Orders &amp; Tracking
              </h3>

              {orders.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <Package className="w-10 h-10 text-neutral-300 mx-auto" />
                  <p className="font-serif text-base uppercase text-neutral-400">No orders placed yet.</p>
                  <Link href="/shop" className="inline-block bg-black text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest rounded-full mt-2">
                    Shop Now
                  </Link>
                </div>
              ) : (
                orders.map((ord) => (
                  <div key={ord.id} className="bg-neutral-50 border border-neutral-200 p-5 rounded-xl space-y-4">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs pb-3 border-b border-neutral-200 gap-2">
                      <div>
                        <span className="font-serif font-bold text-sm text-black uppercase block">Order #{ord.orderNumber}</span>
                        <span className="text-[10px] text-neutral-400">Placed on: {ord.createdAt}</span>
                      </div>
                      <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full ${
                        ord.status === 'Delivered'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-neutral-100 text-neutral-600 border border-neutral-200'
                      }`}>
                        Status: {ord.status}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {ord.items.map((item, idx) => (
                        <div key={idx} className="flex items-center space-x-4 text-xs">
                          <div className="relative w-12 h-14 bg-neutral-100 overflow-hidden flex-shrink-0 rounded-lg">
                            <Image src={item.image} alt={item.title} fill className="object-cover" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-serif text-black uppercase">{item.title}</h4>
                            <p className="text-[10px] text-neutral-400">Size: {item.size} | Color: {item.color} | Qty: {item.quantity}</p>
                          </div>
                          <span className="font-semibold text-black">PKR {(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-neutral-200 flex justify-between text-xs font-bold text-black">
                      <span>Total ({ord.paymentMethod})</span>
                      <span>PKR {ord.total.toLocaleString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Wishlist Tab */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              <h3 className="font-serif text-xl uppercase tracking-wider border-b border-neutral-100 pb-3 text-black">
                Saved Wishlist Items
              </h3>

              {wishlist.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <Heart className="w-10 h-10 text-neutral-300 mx-auto" />
                  <p className="font-serif text-base uppercase text-neutral-400">Your wishlist is empty.</p>
                  <Link href="/shop" className="inline-block bg-black text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest rounded-full mt-2">
                    Browse Catalog
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlist.map((p: any) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h3 className="font-serif text-xl uppercase tracking-wider border-b border-neutral-100 pb-3 text-black">
                Account Details &amp; Address
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-sans">
                <div className="bg-neutral-50 border border-neutral-200 p-5 rounded-xl space-y-2">
                  <h4 className="font-serif font-semibold text-sm uppercase text-black">Personal Information</h4>
                  <p className="text-neutral-600">Name: {user?.name || 'Not set'}</p>
                  <p className="text-neutral-600">Email: {user?.email || 'Not set'}</p>
                  <p className="text-neutral-600">Account ID: {user?.id || '—'}</p>
                </div>

                <div className="bg-neutral-50 border border-neutral-200 p-5 rounded-xl space-y-2">
                  <h4 className="font-serif font-semibold text-sm uppercase text-black flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>Default Shipping Address</span>
                  </h4>
                  <p className="text-neutral-600">House 42, Block C2, Gulberg III</p>
                  <p className="text-neutral-400">Lahore, Pakistan</p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white text-black flex items-center justify-center font-serif text-xl uppercase tracking-widest">
        Loading Dashboard...
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}
