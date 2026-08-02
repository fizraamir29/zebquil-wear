'use client';

import React from 'react';
import Link from 'next/link';

interface ZebquilLogoProps {
  size?: 'sm' | 'md' | 'lg';
  darkText?: boolean;
  inline?: boolean;
}

export default function ZebquilLogo({ size = 'md', darkText = true, inline = false }: ZebquilLogoProps) {
  const isLg = size === 'lg';
  const isSm = size === 'sm';

  const borderColor = darkText ? 'border-[#1d1d1d]' : 'border-white';
  const textColor = darkText ? 'text-[#1d1d1d]' : 'text-white';
  const subtextColor = darkText ? 'text-neutral-500' : 'text-neutral-300';
  const lineColor = darkText ? 'bg-neutral-300' : 'bg-neutral-600';

  if (inline) {
    return (
      <Link href="/" className="inline-flex items-center space-x-3 group">
        {/* Rotating Diamond Emblem */}
        <div className={`relative flex items-center justify-center border-2 ${borderColor} animate-logo-spin flex-shrink-0 ${
          isSm ? 'w-6 h-6' : isLg ? 'w-9 h-9' : 'w-7.5 h-7.5'
        }`}>
          <span className={`font-serif font-bold ${textColor} -rotate-45 select-none ${
            isSm ? 'text-xs' : isLg ? 'text-base' : 'text-sm'
          }`}>
            Z
          </span>
        </div>

        {/* Text alongside */}
        <div className="flex flex-col">
          <span className={`font-serif font-bold tracking-[0.25em] uppercase ${textColor} leading-none ${
            isSm ? 'text-xs' : isLg ? 'text-xl' : 'text-base'
          }`}>
            ZEBQUIL
          </span>
          <div className="flex items-center space-x-1 mt-0.5">
            <span className={`h-[1px] w-2 ${lineColor}`} />
            <span className={`font-sans tracking-[0.35em] ${subtextColor} uppercase text-[8px] leading-none`}>
              WEAR
            </span>
            <span className={`h-[1px] w-2 ${lineColor}`} />
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href="/" className="inline-flex flex-col items-center group text-center">
      {/* Animated Diamond Logo Emblem */}
      <div className={`relative flex items-center justify-center border-2 ${borderColor} animate-logo-spin ${
        isLg ? 'w-10 h-10 mb-2' : isSm ? 'w-6.5 h-6.5 mb-1' : 'w-8 h-8 mb-1.5'
      }`}>
        <span className={`font-serif font-bold ${textColor} -rotate-45 select-none ${
          isLg ? 'text-lg' : isSm ? 'text-xs' : 'text-sm'
        }`}>
          Z
        </span>
      </div>

      {/* Brand Name Text */}
      <span className={`font-serif font-bold tracking-[0.28em] uppercase ${textColor} leading-tight transition-all duration-300 group-hover:tracking-[0.32em] ${
        isLg ? 'text-2xl sm:text-3xl' : isSm ? 'text-xs sm:text-sm' : 'text-base sm:text-lg'
      }`}>
        ZEBQUIL
      </span>

      {/* Subtext with dashes matching logo image */}
      <div className="flex items-center space-x-1.5 mt-0.5">
        <span className={`h-[1px] ${isLg ? 'w-5' : 'w-3'} ${lineColor}`} />
        <span className={`font-sans tracking-[0.4em] ${subtextColor} uppercase font-medium ${
          isLg ? 'text-[10px]' : isSm ? 'text-[7px]' : 'text-[8.5px]'
        }`}>
          WEAR
        </span>
        <span className={`h-[1px] ${isLg ? 'w-5' : 'w-3'} ${lineColor}`} />
      </div>
    </Link>
  );
}
