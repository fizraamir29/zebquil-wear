'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, ShoppingBag, Heart, Menu, X, Sparkles, User, LogOut, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/lib/cartStore';
import { useAuthStore } from '@/lib/authStore';
import { useAnnouncementStore } from '@/lib/announcementStore';
import ZebquilLogo from './ZebquilLogo';
import AuthModal from './AuthModal';

const CATEGORY_MEGA_MENU = [
  {
    title: "Women's Collection",
    items: [
      { label: 'Embroidered Suits (New)', href: '/shop?category=Embroidered+Suits' },
      { label: 'Micro-Velvet Formals',     href: '/shop?category=Women' },
      { label: 'Lawn & Cotton Suits',       href: '/shop?category=Lawn+%26+Cotton' },
      { label: 'Stitched & Unstitched',   href: '/shop?category=Stitched+%26+Unstitched' },
      { label: 'Office & Party Wear',     href: '/shop?category=Office+%26+Party+Wear' },
    ],
  },
  {
    title: "Men's Collection",
    items: [
      { label: 'Raw Silk Kurta Sets',     href: '/shop?category=Men' },
      { label: 'Executive Shirts',         href: '/shop?category=Men' },
      { label: 'Waistcoats & Shalwar',    href: '/shop?category=Men' },
      { label: 'Active & Gymwear',        href: '/shop?category=Active+%26+Gymwear' },
    ],
  },
  {
    title: "Footwear & Accessories",
    items: [
      { label: 'Handcrafted Khussas',     href: '/shop?category=Shoes' },
      { label: 'Italian Leather Loafers', href: '/shop?category=Shoes' },
      { label: 'Luxury Bags & Clutches', href: '/shop?category=Accessories' },
      { label: 'Jewellery & Accessories', href: '/shop?category=Accessories' },
    ],
  },
];

const LEFT_NAV_LINKS = [
  { label: 'Home',     href: '/' },
  { label: 'Shop All', href: '/shop' },
  { label: 'Categories', isMegaMenu: true },
  { label: 'New Arrivals', href: '/shop?isNewArrival=true' },
];

const RIGHT_NAV_LINKS = [
  { label: 'Virtual Try-On', href: '/try-on', highlight: true },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [searchOpen, setSearchOpen]   = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted]         = useState(false);
  const [authOpen, setAuthOpen]       = useState(false);

  const cartItemsCount    = useCartStore((s: any) => s.getTotalItems());
  const wishlistCount     = useCartStore((s: any) => s.wishlist.length);
  const openCart          = useCartStore((s: any) => s.openCart);
  const { isLoggedIn, user, logout } = useAuthStore();
  const { text: announcementText, isEnabled: isAnnouncementEnabled } = useAnnouncementStore();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href.split('?')[0]);

  return (
    <>
      {/* ── Dynamic Infinite Looping Marquee Top Announcement Bar ── */}
      {isAnnouncementEnabled && (
        <div className="bg-[#111111] text-white text-[11px] font-sans tracking-[0.2em] uppercase py-2 border-b border-neutral-900 overflow-hidden relative">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-4">
            
            {/* Infinite Looping Marquee Ticker Text */}
            <div className="flex-1 overflow-hidden">
              <div className="whitespace-nowrap inline-block animate-marquee text-neutral-300 font-medium">
                <span className="mx-6">{announcementText}</span>
                <span className="mx-6">{announcementText}</span>
                <span className="mx-6">{announcementText}</span>
              </div>
            </div>

            {/* Right Admin Link */}
            <div className="hidden lg:flex items-center space-x-3 text-neutral-400 text-[10px] pl-4 flex-shrink-0 bg-[#111111]">
              <Link href="/admin" className="hover:text-white transition flex items-center space-x-1 font-semibold">
                <span>Admin Portal</span>
                <span>↗</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ── Main Navbar (Centered Shopify Luxury Header) ── */}
      <header
        className={`sticky top-0 z-40 bg-white transition-all duration-500 ${
          isScrolled ? 'py-2 shadow-md border-b border-neutral-200' : 'py-3 border-b border-neutral-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 items-center">

            {/* LEFT COLUMN: Main Nav Links (Closer Spacing & Underline Dash Effect) */}
            <div className="flex items-center">
              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 transition text-[#111111]"
                aria-label="Toggle menu"
              >
                <Menu className="w-6 h-6" />
              </button>

              {/* Desktop Left Nav Links */}
              <nav className="hidden lg:flex items-center space-x-1 font-sans">
                {LEFT_NAV_LINKS.map((item) =>
                  item.isMegaMenu ? (
                    <div key={item.label} className="relative group">
                      <button className="flex items-center space-x-1 px-2.5 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider text-neutral-700 hover:text-black hover:bg-neutral-50 transition relative">
                        <span>{item.label}</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-black transition-all duration-300 group-hover:w-4" />
                      </button>
                      
                      {/* Rich Mega-Menu Dropdown */}
                      <div className="absolute top-full left-0 mt-1 w-[560px] bg-white border border-neutral-200 rounded-2xl shadow-2xl p-6 grid grid-cols-3 gap-6 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-50">
                        {CATEGORY_MEGA_MENU.map((col) => (
                          <div key={col.title} className="space-y-2">
                            <h4 className="text-[11px] font-bold text-black uppercase tracking-wider border-b border-neutral-100 pb-1.5">
                              {col.title}
                            </h4>
                            <ul className="space-y-1.5">
                              {col.items.map((sub) => (
                                <li key={sub.label}>
                                  <Link
                                    href={sub.href}
                                    className="text-xs text-neutral-600 hover:text-black hover:font-semibold transition block py-0.5"
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href || '#'}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition relative group ${
                        isActive(item.href || '#')
                          ? 'text-black font-bold'
                          : 'text-neutral-700 hover:text-black hover:bg-neutral-50'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-black transition-all duration-300 ${
                        isActive(item.href || '#') ? 'w-5' : 'w-0 group-hover:w-4'
                      }`} />
                    </Link>
                  )
                )}
              </nav>
            </div>

            {/* CENTER COLUMN: Perfectly Centered Animated Logo */}
            <div className="flex items-center justify-center">
              <ZebquilLogo size={isScrolled ? 'sm' : 'md'} darkText={true} />
            </div>

            {/* RIGHT COLUMN: Right Nav Link & Utilities Icons */}
            <div className="flex items-center justify-end space-x-1.5 sm:space-x-2 text-[#111111]">
              {/* Virtual Try-On link (Black Theme Icon) */}
              {RIGHT_NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hidden xl:flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#111111] bg-neutral-100 border border-neutral-200 hover:bg-[#111111] hover:text-white transition mr-1 shadow-2xs group"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#111111] group-hover:text-white transition-colors" />
                  <span>Virtual Try-On</span>
                </Link>
              ))}

              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-lg hover:bg-neutral-100 transition"
                aria-label="Search store"
              >
                <Search className="w-5 h-5 stroke-[1.5]" />
              </button>

              {/* User Account */}
              {mounted && isLoggedIn ? (
                <div className="relative group hidden sm:block">
                  <Link href="/dashboard" className="p-2 rounded-lg hover:bg-neutral-100 transition flex items-center relative">
                    <User className="w-5 h-5 stroke-[1.5]" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full border border-white" />
                  </Link>
                  <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-neutral-200 rounded-xl shadow-xl py-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-50 text-xs">
                    <div className="px-4 py-2 border-b border-neutral-100">
                      <p className="font-semibold text-black truncate">{user?.name || 'My Account'}</p>
                      <p className="text-[10px] text-neutral-400 truncate">{user?.email}</p>
                    </div>
                    <Link href="/dashboard" className="flex items-center space-x-2 px-4 py-2.5 hover:bg-neutral-50 transition text-neutral-700">
                      <User className="w-3.5 h-3.5" />
                      <span>My Dashboard</span>
                    </Link>
                    <button onClick={logout} className="w-full flex items-center space-x-2 px-4 py-2.5 hover:bg-neutral-50 transition text-red-500 text-left">
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setAuthOpen(true)}
                  className="p-2 rounded-lg hover:bg-neutral-100 transition hidden sm:block"
                  aria-label="Sign in"
                >
                  <User className="w-5 h-5 stroke-[1.5]" />
                </button>
              )}

              {/* Wishlist */}
              <Link href="/dashboard?tab=wishlist" className="p-2 rounded-lg hover:bg-neutral-100 transition relative hidden sm:block">
                <Heart className="w-5 h-5 stroke-[1.5]" />
                {mounted && wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#111111] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={openCart}
                className="p-2 rounded-lg hover:bg-neutral-100 transition relative flex items-center"
                aria-label="Open cart"
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
                {mounted && cartItemsCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#111111] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* ── Mobile Drawer ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-80 bg-white h-full flex flex-col shadow-2xl">
            <div className="flex justify-between items-center px-6 py-5 border-b border-neutral-100">
              <ZebquilLogo size="sm" darkText={true} />
              <button onClick={() => setMobileOpen(false)} className="p-2 hover:bg-neutral-100 rounded-lg text-[#111111]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-4 overflow-y-auto">
              <Link href="/" onClick={() => setMobileOpen(false)} className="block px-4 py-2 text-sm font-semibold uppercase tracking-wider text-neutral-800 hover:bg-neutral-50 rounded-lg">Home</Link>
              <Link href="/shop" onClick={() => setMobileOpen(false)} className="block px-4 py-2 text-sm font-semibold uppercase tracking-wider text-neutral-800 hover:bg-neutral-50 rounded-lg">Shop Collection</Link>
              
              {CATEGORY_MEGA_MENU.map((col) => (
                <div key={col.title} className="px-4 space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">{col.title}</p>
                  {col.items.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={() => setMobileOpen(false)}
                      className="block text-xs font-medium text-neutral-600 hover:text-black py-1"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              ))}

              <Link href="/shop?isNewArrival=true" onClick={() => setMobileOpen(false)} className="block px-4 py-2 text-sm font-semibold uppercase tracking-wider text-neutral-800 hover:bg-neutral-50 rounded-lg">New Arrivals</Link>
              <Link href="/try-on" onClick={() => setMobileOpen(false)} className="flex items-center space-x-2 px-4 py-3 text-sm font-semibold uppercase tracking-wider text-black bg-neutral-100 rounded-lg">
                <Sparkles className="w-4 h-4 text-black" />
                <span>Virtual Try-On Studio</span>
              </Link>
            </nav>

            <div className="px-4 py-5 border-t border-neutral-100 space-y-2">
              {isLoggedIn ? (
                <>
                  <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="block text-sm font-semibold text-black px-4 py-3 bg-neutral-100 rounded-xl text-center">
                    My Account Dashboard
                  </Link>
                  <button onClick={logout} className="block w-full text-sm text-red-500 px-4 py-2.5 rounded-xl hover:bg-red-50 transition text-center font-medium">
                    Sign Out
                  </button>
                </>
              ) : (
                <button onClick={() => { setMobileOpen(false); setAuthOpen(true); }} className="block w-full text-sm font-semibold text-white bg-[#111111] px-4 py-3.5 rounded-xl text-center uppercase tracking-widest">
                  Sign In / Sign Up
                </button>
              )}
              <Link href="/admin" onClick={() => setMobileOpen(false)} className="block text-xs text-neutral-400 text-center hover:text-black transition pt-2">
                Admin Portal ↗
              </Link>
            </div>
          </div>
          <div className="flex-1 bg-black/50 backdrop-blur-xs" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* ── Quick Search Modal ── */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-24 px-4">
          <div className="w-full max-w-xl bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center px-5 py-4 border-b border-neutral-100">
              <Search className="w-5 h-5 text-neutral-400 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Velvet, Embroidered Suits, Raw Silk, Lawn..."
                className="flex-1 px-4 py-1 text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchQuery) {
                    window.location.href = `/shop?q=${encodeURIComponent(searchQuery)}`;
                    setSearchOpen(false);
                  }
                }}
              />
              <button onClick={() => setSearchOpen(false)} className="p-1 hover:text-black text-neutral-400 transition">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-neutral-50">
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {['Embroidered Suits', 'Velvet Suit', 'Silk Kurta', 'Lawn & Cotton', 'Stitched & Unstitched', 'Handcrafted Khussa'].map((tag) => (
                  <Link
                    key={tag}
                    href={`/shop?q=${encodeURIComponent(tag)}`}
                    onClick={() => setSearchOpen(false)}
                    className="px-3.5 py-1.5 bg-white border border-neutral-200 text-neutral-700 rounded-full text-xs font-medium hover:bg-black hover:text-white transition shadow-2xs"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Auth Modal ── */}
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
