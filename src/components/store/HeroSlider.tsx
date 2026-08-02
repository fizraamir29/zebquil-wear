'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Truck, RefreshCw, ShieldCheck } from 'lucide-react';

interface Slide {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    tag: 'NEW COLLECTION 2026',
    title: 'Elevate Your Everyday Style',
    subtitle: 'Discover timeless couture crafted for comfort, designed for elegance, handcrafted for you.',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85',
    link: '/shop?category=Women',
  },
  {
    id: 2,
    tag: 'HANDCRAFTED LUXURY',
    title: 'Artisanal Velvet Khussas & Loafers',
    subtitle: 'Step into regal comfort with hand-embellished metallic tilla stitching and bovine leather soles.',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=85',
    link: '/shop?category=Shoes',
  },
  {
    id: 3,
    tag: 'ROYAL MEN FESTIVE',
    title: 'Minimal Raw Silk Kurtas',
    subtitle: 'Raw silk tailored royal black & ivory kurta sets featuring minimal thread embroidery collar.',
    image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1200&q=85',
    link: '/shop?category=Men',
  }
];

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = SLIDES[currentIndex];

  return (
    <div className="relative w-full bg-[#F5F2EB] border-b border-[#EAE4D8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
        
        {/* Left Text & CTA Column (7 Cols) */}
        <div className="lg:col-span-7 space-y-6 sm:space-y-8 z-10">
          
          {/* Tag */}
          <motion.span
            key={`tag-${currentSlide.id}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[10px] sm:text-xs font-sans font-semibold tracking-[0.3em] uppercase text-neutral-500 block"
          >
            {currentSlide.tag}
          </motion.span>

          {/* Title */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={`title-${currentSlide.id}`}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-[#111111] leading-[1.1] tracking-tight"
            >
              {currentSlide.title}
            </motion.h1>
          </AnimatePresence>

          {/* Subtitle */}
          <motion.p
            key={`sub-${currentSlide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-xs sm:text-base text-neutral-600 max-w-lg leading-relaxed font-light"
          >
            {currentSlide.subtitle}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            key={`btn-${currentSlide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <Link
              href={currentSlide.link}
              className="group inline-flex items-center space-x-3 bg-[#111111] text-white px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-all duration-300 shadow-md"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/try-on"
              className="inline-flex items-center space-x-3 text-[#111111] px-6 py-4 rounded-full text-xs font-medium uppercase tracking-wider hover:bg-black/5 transition"
            >
              <div className="w-8 h-8 rounded-full bg-white border border-[#EAE4D8] flex items-center justify-center shadow-sm">
                <Play className="w-3.5 h-3.5 fill-black stroke-none ml-0.5" />
              </div>
              <span>Virtual Try-On</span>
            </Link>
          </motion.div>

          {/* Feature Badges Bar Below CTA (Matching Screenshot) */}
          <div className="pt-8 sm:pt-12 border-t border-[#E8E3D8] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-white border border-[#EAE4D8] rounded-md shadow-sm">
                <Truck className="w-4 h-4 text-[#111111]" />
              </div>
              <div>
                <span className="font-semibold text-[#111111] block">Free Delivery</span>
                <span className="text-[10px] text-neutral-500">Across Pakistan</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-white border border-[#EAE4D8] rounded-md shadow-sm">
                <RefreshCw className="w-4 h-4 text-[#111111]" />
              </div>
              <div>
                <span className="font-semibold text-[#111111] block">7-Day Exchanges</span>
                <span className="text-[10px] text-neutral-500">Hassle free policy</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-white border border-[#EAE4D8] rounded-md shadow-sm">
                <ShieldCheck className="w-4 h-4 text-[#111111]" />
              </div>
              <div>
                <span className="font-semibold text-[#111111] block">Secure Payment</span>
                <span className="text-[10px] text-neutral-500">COD & Bank Transfer</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Portrait Image Column (5 Cols) */}
        <div className="lg:col-span-5 relative flex justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
            >
              <Image
                src={currentSlide.image}
                alt={currentSlide.title}
                fill
                priority
                className="object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Right Slide Pagination Numbers (01, 02, 03) */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:flex flex-col space-y-4 text-xs font-mono">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all duration-300 font-semibold ${
                  idx === currentIndex
                    ? 'text-black text-sm font-bold border-r-2 border-black pr-2'
                    : 'text-neutral-400 hover:text-black pr-2'
                }`}
              >
                0{slide.id}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
