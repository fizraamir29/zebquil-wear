'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 1,
    gender: 'female',
    subtitle: 'TIMELINE IVORY DOUBLE-BREASTED COUTURE.',
    titleText: 'ZEBQUIL',
    highlight: 'GLAMOUR',
    image: '/hero/cutout-2.png',
    alt: 'ZEBQUIL WEAR Female Model — Ivory Blazer Suit',
    season: 'SPRING / SUMMER 2026',
    ctaText: 'EXPLORE COUTURE',
    ctaHref: '/shop?category=Women',
    exploreText: 'VIRTUAL TRY-ON',
    exploreHref: '/try-on',
    featuredTitle: 'Ivory Pearl Blazer Suit',
    featuredPrice: 'PKR 34,500',
    slug: 'velvet-haute-couture-bridal',
  },
  {
    id: 2,
    gender: 'male',
    subtitle: 'FASHION THAT MOVES WITH YOU.',
    titleText: 'ZEBQUIL',
    highlight: 'STYLE',
    image: '/hero/cutout-3.png',
    alt: 'ZEBQUIL WEAR Male Model — Executive Black Shirt',
    season: 'EXECUTIVE LUXURY 2026',
    ctaText: 'SHOP MENSWEAR',
    ctaHref: '/shop?category=Men',
    exploreText: 'EXPLORE NEW IN',
    exploreHref: '/shop?isNewArrival=true',
    featuredTitle: 'Noir Executive Cotton Shirt',
    featuredPrice: 'PKR 14,900',
    slug: 'royal-emerald-raw-silk-kurta',
  },
];

export default function Hero3DSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  // Auto swap slides every 3.5 seconds automatically
  useEffect(() => {
    if (!isAutoplay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isAutoplay]);

  const slide = HERO_SLIDES[currentIndex];

  const handleNext = () => {
    setIsAutoplay(false);
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setIsAutoplay(false);
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section className="relative w-full bg-[#EAE8E3] text-[#1d1d1d] min-h-[600px] sm:min-h-[660px] lg:min-h-[720px] flex flex-col justify-between overflow-hidden border-b border-neutral-300 transition-colors duration-700 font-sans">
      
      {/* Subtle Background Radial Aura */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Slide Navigation Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-white/90 backdrop-blur-md border border-neutral-300 flex items-center justify-center text-[#1d1d1d] hover:bg-black hover:text-white transition shadow-md"
        aria-label="Previous Slide"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-white/90 backdrop-blur-md border border-neutral-300 flex items-center justify-center text-[#1d1d1d] hover:bg-black hover:text-white transition shadow-md"
        aria-label="Next Slide"
      >
        <ArrowRight className="w-5 h-5" />
      </button>

      {/* ── TOP LEFT SUBTITLE ── */}
      <div className="pt-8 sm:pt-12 px-6 sm:px-12 lg:px-20 z-20">
        <div className="flex items-center space-x-3">
          <span className="w-8 h-[2px] bg-[#1d1d1d]" />
          <p className="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase text-[#1d1d1d]">
            {slide.subtitle}
          </p>
        </div>
      </div>

      {/* ── CENTER STAGE: GIANT 3D TEXT + TRANSPARENT FOREGROUND MODEL ── */}
      <div className="relative flex-1 flex items-center justify-center max-w-7xl mx-auto w-full px-4 my-2">
        
        {/* LAYER 1: GIANT BACKGROUND TEXT "ZEBQUIL" (Layered BEHIND Model) */}
        <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none z-0">
          <h1 className="font-sans font-black text-[22vw] sm:text-[18vw] lg:text-[220px] uppercase text-[#111111] leading-none tracking-tighter opacity-90 transition-all duration-700">
            ZEBQUIL
          </h1>
        </div>

        {/* LAYER 2: 100% TRANSPARENT PNG MODEL CUTOUT (Layered IN FRONT of ZEBQUIL text) */}
        <div className="relative z-10 w-full max-w-xl h-[480px] sm:h-[560px] lg:h-[640px] flex items-end justify-center">
          
          {/* Realistic Contact Floor Shadow Under Feet */}
          <div className="absolute bottom-2 w-60 sm:w-80 h-7 bg-black/40 rounded-[100%] blur-md z-0 transform scale-y-50" />

          {/* Model Cutout PNG with 100% Transparent Background */}
          <div className="relative w-full h-full transition-all duration-700 drop-shadow-2xl">
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority
              unoptimized
              className="object-contain object-bottom transition-all duration-700 animate-float-3d scale-[1.04] hover:scale-105"
            />
          </div>

        </div>

      </div>

      {/* ── BOTTOM ROW: BUTTONS LEFT + RELEASE RIGHT ── */}
      <div className="pb-8 sm:pb-12 px-6 sm:px-12 lg:px-20 flex flex-col sm:flex-row items-center justify-between gap-6 z-20">
        
        {/* Bottom Left Action Buttons */}
        <div className="flex items-center space-x-4">
          <Link
            href={slide.ctaHref}
            className="bg-[#1d1d1d] text-white px-8 py-3.5 rounded-sm text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition shadow-lg"
          >
            {slide.ctaText}
          </Link>

          <Link
            href={slide.exploreHref}
            className="text-xs font-bold uppercase tracking-[0.2em] text-[#1d1d1d] border-b-2 border-[#1d1d1d] pb-0.5 hover:opacity-70 transition"
          >
            {slide.exploreText}
          </Link>
        </div>

        {/* Bottom Slide Pagination Indicators */}
        <div className="flex items-center space-x-3">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => { setIsAutoplay(false); setCurrentIndex(idx); }}
              className={`transition-all duration-300 ${
                currentIndex === idx
                  ? 'w-8 h-2 bg-[#1d1d1d] rounded-full'
                  : 'w-2 h-2 bg-neutral-400 hover:bg-neutral-600 rounded-full'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Bottom Right Release Label */}
        <div className="text-right hidden sm:block">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-neutral-500 block">RELEASE</span>
          <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#1d1d1d]">
            {slide.season}
          </span>
        </div>

      </div>

    </section>
  );
}
