'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ShieldCheck, Truck, RefreshCw, Lock } from 'lucide-react';
import ZebquilLogo from './ZebquilLogo';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-[#111111] text-white border-t border-neutral-800 pt-16 pb-12 font-sans">
      
      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-neutral-800">
        
        {/* Brand Bio (4 cols) */}
        <div className="md:col-span-4 space-y-4">
          <ZebquilLogo size="lg" darkText={false} />
          <p className="text-xs text-neutral-400 font-sans leading-relaxed pt-2">
            Timeless luxury fashion for every moment. Designed with precision, crafted for elegance, made for you.
          </p>
          <div className="pt-2 text-xs font-mono text-neutral-400">
            <p>Direct Concierge: +92 300 1234567</p>
            <p>Email: concierge@zebquilwear.com</p>
          </div>
        </div>

        {/* Shop Links (2 cols) */}
        <div className="md:col-span-2 space-y-3 font-sans text-xs">
          <h4 className="font-serif text-sm uppercase tracking-wider text-white font-bold">SHOP</h4>
          <ul className="space-y-2 text-neutral-400">
            <li><Link href="/shop" className="hover:text-white transition">All Products</Link></li>
            <li><Link href="/shop" className="hover:text-white transition">New Arrivals</Link></li>
            <li><Link href="/shop?category=Women" className="hover:text-white transition">Women Collection</Link></li>
            <li><Link href="/shop?category=Men" className="hover:text-white transition">Men Collection</Link></li>
            <li><Link href="/shop?category=Shoes" className="hover:text-white transition">Handcrafted Footwear</Link></li>
          </ul>
        </div>

        {/* Support Links (3 cols) */}
        <div className="md:col-span-3 space-y-3 font-sans text-xs">
          <h4 className="font-serif text-sm uppercase tracking-wider text-white font-bold">CUSTOMER CARE</h4>
          <ul className="space-y-2 text-neutral-400">
            <li><Link href="/dashboard" className="hover:text-white transition">Order Tracking</Link></li>
            <li><Link href="/dashboard?tab=wishlist" className="hover:text-white transition">My Saved Wishlist</Link></li>
            <li><Link href="/try-on" className="hover:text-white transition">Virtual Try-On Studio</Link></li>
            <li><Link href="/admin" className="hover:text-white transition">Admin Portal</Link></li>
            <li><a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">WhatsApp Live Support</a></li>
          </ul>
        </div>

        {/* Newsletter / Connect (3 cols) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-serif text-sm uppercase tracking-wider text-white font-bold">
            STAY CONNECTED
          </h4>
          <p className="text-xs text-neutral-400">
            Sign up for updates and get 10% off your first order.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="space-y-2">
            <div className="flex">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-neutral-900 border border-neutral-800 text-white px-3 py-2.5 text-xs focus:outline-none focus:border-white rounded-l uppercase"
              />
              <button
                type="submit"
                className="bg-white text-black px-4 py-2.5 text-xs font-bold uppercase hover:bg-neutral-200 transition rounded-r"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            {subscribed && (
              <p className="text-[11px] text-emerald-400 flex items-center space-x-1">
                <Check className="w-3.5 h-3.5" />
                <span>Subscribed to ZEBQUIL updates.</span>
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-neutral-500 space-y-4 sm:space-y-0">
        <p>© 2026 ZEBQUIL WEAR. All Rights Reserved. zebquilwear.com</p>
        <p>Luxury Couture E-Commerce Platform — Built with Next.js & AI</p>
      </div>
    </footer>
  );
}
