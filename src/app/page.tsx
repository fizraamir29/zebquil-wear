import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight, Star, ShieldCheck, Truck, RefreshCw, Lock, Headset,
  Sparkles, Tag,
} from 'lucide-react';
import { getProductsStore } from '@/lib/data';
import Hero3DSlider from '@/components/store/Hero3DSlider';

export const metadata = {
  title: 'ZEBQUIL WEAR | Luxury Pakistani Couture & Fashion 2026',
  description: "Pakistan's premier luxury fashion brand. Shop velvet suits, silk kurtas, embroidered suits, lawn & cotton, stitched & unstitched collection.",
};

const CATEGORIES = [
  { name: 'Women Formals',    img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=300&q=80', count: '150+ items', href: '/shop?category=Women' },
  { name: 'Embroidered Suits',img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=300&q=80', count: '120+ items', href: '/shop?category=Embroidered+Suits' },
  { name: 'Men Raw Silk',     img: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=300&q=80', count: '95+ items',  href: '/shop?category=Men' },
  { name: 'Lawn & Cotton',    img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=300&q=80', count: '200+ items', href: '/shop?category=Lawn+%26+Cotton' },
  { name: 'Stitched & Unstitched', img: 'https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&w=300&q=80', count: '180+ items', href: '/shop?category=Stitched+%26+Unstitched' },
  { name: 'Active & Gymwear', img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=300&q=80', count: '75+ items',  href: '/shop?category=Active+%26+Gymwear' },
  { name: 'Office & Party Wear', img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=300&q=80', count: '110+ items', href: '/shop?category=Office+%26+Party+Wear' },
  { name: 'Shoes & Khussa',   img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=300&q=80', count: '85+ items',  href: '/shop?category=Shoes' },
  { name: 'Bags & Accessories', img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=300&q=80', count: '60+ items',  href: '/shop?category=Accessories' },
];

export default function HomePage() {
  const products = getProductsStore();
  const featured = products.filter((p) => p.featured).slice(0, 8);

  return (
    <div className="bg-white text-[#1d1d1d] overflow-x-hidden">

      {/* ── 1. HERO WITH AUTOMATED 3D POP-OUT SLIDER ── */}
      <Hero3DSlider />

      {/* ── 2. SCROLLING MARQUEE ── */}
      <div className="bg-[#1d1d1d] text-white py-3 overflow-hidden">
        <div className="whitespace-nowrap inline-block animate-marquee text-xs font-semibold tracking-[0.25em] uppercase">
          <span className="mx-8">ZEBQUIL WEAR — Haute Couture 2026</span>
          <span className="mx-8">✦ 100% Pure Micro-Velvet, Raw Silk &amp; Embroidered Suits</span>
          <span className="mx-8">✦ Free Express Shipping Across Pakistan</span>
          <span className="mx-8">✦ Stitched &amp; Unstitched Collections</span>
          <span className="mx-8">✦ Cash On Delivery Available</span>
          <span className="mx-8">ZEBQUIL WEAR — Haute Couture 2026</span>
          <span className="mx-8">✦ 100% Pure Micro-Velvet, Raw Silk &amp; Embroidered Suits</span>
          <span className="mx-8">✦ Free Express Shipping Across Pakistan</span>
        </div>
      </div>

      {/* ── 3. EXPANDED CATEGORY CIRCLES CAROUSEL ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-neutral-400 block">DISCOVER COUTURE</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1d1d1d]">Explore Collections</h2>
        </div>

        <div className="flex items-center space-x-6 sm:space-x-8 overflow-x-auto pb-4 no-scrollbar justify-start sm:justify-center">
          {CATEGORIES.map((cat) => (
            <Link key={cat.name} href={cat.href} className="flex flex-col items-center space-y-3 group flex-shrink-0">
              <div className="relative p-1 rounded-full bg-gradient-to-tr from-neutral-200 via-neutral-100 to-black group-hover:from-black group-hover:to-neutral-600 transition-all duration-500 shadow-md">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-white group-hover:scale-105 transition-transform duration-300">
                  <Image src={cat.img} alt={cat.name} fill className="object-cover" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs font-bold text-[#1d1d1d] uppercase tracking-wider group-hover:underline">{cat.name}</p>
                <p className="text-[10px] text-neutral-400 font-medium">{cat.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 4. DUAL PROMO BANNERS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Banner 1 */}
        <Link href="/shop?category=Embroidered+Suits" className="group relative bg-[#F2EDE4] rounded-2xl overflow-hidden h-56 flex items-end p-7">
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80"
            alt="Festive Embroidered Sale"
            fill className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="relative z-10">
            <span className="text-[10px] font-semibold text-white/80 uppercase tracking-widest block">Festive Special</span>
            <h3 className="font-serif text-2xl sm:text-3xl font-light text-white leading-tight">Embroidered Suits<br /><span className="font-bold">Up to 40% Off</span></h3>
            <span className="mt-3 inline-flex items-center space-x-1 bg-white text-black text-xs font-bold px-4 py-2 rounded-full hover:bg-neutral-100 transition shadow-sm">
              <span>Shop Embroidered</span>
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </Link>

        {/* Banner 2 */}
        <Link href="/shop?category=Stitched+%26+Unstitched" className="group relative bg-[#EAF0F8] rounded-2xl overflow-hidden h-56 flex items-end p-7">
          <Image
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80"
            alt="Stitched & Unstitched"
            fill className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="relative z-10">
            <span className="text-[10px] font-semibold text-white/80 uppercase tracking-widest block">New Arrival</span>
            <h3 className="font-serif text-2xl sm:text-3xl font-light text-white leading-tight">Stitched &amp; Unstitched<br /><span className="font-bold">Lawn &amp; Cotton</span></h3>
            <span className="mt-3 inline-flex items-center space-x-1 bg-white text-black text-xs font-bold px-4 py-2 rounded-full hover:bg-neutral-100 transition shadow-sm">
              <span>Explore Collection</span>
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </Link>
      </section>

      {/* ── 5. TRENDING PRODUCTS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1d1d1d]">Trending Products</h2>
          <Link href="/shop" className="text-sm font-semibold text-[#1d1d1d] hover:underline flex items-center space-x-1">
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {featured.map((product) => {
            const discount = product.salePrice
              ? Math.round(((product.price - product.salePrice) / product.price) * 100)
              : 0;
            return (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="group bg-white rounded-2xl border border-neutral-100 overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="relative aspect-[3/4] bg-neutral-50 overflow-hidden">
                  <Image
                    src={product.images[0]}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Badges */}
                  <div className="absolute top-2.5 left-2.5 flex flex-col space-y-1">
                    {discount > 0 && (
                      <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        -{discount}%
                      </span>
                    )}
                    {product.isNewArrival && (
                      <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        New
                      </span>
                    )}
                  </div>
                  {/* Wishlist */}
                  <button className="absolute top-2.5 right-2.5 w-7 h-7 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-neutral-500 hover:text-red-500 transition shadow-sm opacity-0 group-hover:opacity-100">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                  </button>
                </div>
                {/* Info */}
                <div className="p-3.5 space-y-1.5">
                  <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">{product.category}</p>
                  <h3 className="font-serif text-sm font-semibold text-[#1d1d1d] leading-tight line-clamp-1">{product.title}</h3>
                  {/* Stars */}
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${i < Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-neutral-200 fill-neutral-200'}`}
                      />
                    ))}
                    <span className="text-[10px] text-neutral-400 ml-1">({product.reviewsCount})</span>
                  </div>
                  {/* Price */}
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-[#1d1d1d] text-sm">
                      PKR {(product.salePrice || product.price).toLocaleString()}
                    </span>
                    {product.salePrice && (
                      <span className="text-neutral-400 text-xs line-through">
                        PKR {product.price.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── 6. TRUST BAR ── */}
      <section className="bg-[#F7F4F0] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { icon: Truck,    title: 'Free Express Shipping', sub: 'Across Pakistan & Worldwide' },
            { icon: RefreshCw, title: 'Easy Returns',         sub: '7-day hassle-free exchange' },
            { icon: Lock,     title: 'Secure Payment',        sub: 'COD & Bank Transfer' },
            { icon: Headset,  title: '24/7 Support',          sub: 'WhatsApp Concierge' },
          ].map(({ icon: Icon, title, sub }) => (
            <div key={title} className="flex flex-col items-center space-y-2">
              <div className="w-10 h-10 bg-white rounded-xl border border-neutral-200 flex items-center justify-center shadow-sm">
                <Icon className="w-4.5 h-4.5 text-[#1d1d1d]" />
              </div>
              <p className="font-semibold text-xs text-[#1d1d1d]">{title}</p>
              <p className="text-[11px] text-neutral-400">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 7. NEWSLETTER ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-[#1d1d1d] rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <div className="relative min-h-[220px] md:min-h-0">
            <Image
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
              alt="Join Style List"
              fill className="object-cover opacity-70"
            />
          </div>
          <div className="p-8 sm:p-12 flex flex-col justify-center space-y-4">
            <span className="text-[10px] text-white/60 uppercase tracking-widest font-semibold">Get 10% off your first order</span>
            <h3 className="font-serif text-3xl sm:text-4xl text-white font-light">Join Our Style List</h3>
            <p className="text-sm text-white/60">Sign up for exclusive offers, new arrivals, and haute couture inspiration.</p>
            <form className="flex flex-col sm:flex-row gap-3 pt-1">
              <input
                type="email"
                required
                placeholder="your@email.com"
                className="flex-1 bg-white/10 border border-white/20 text-white placeholder:text-white/40 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-white transition"
              />
              <button
                type="submit"
                className="bg-white text-[#1d1d1d] px-6 py-3 rounded-xl text-sm font-bold hover:bg-neutral-100 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
}
