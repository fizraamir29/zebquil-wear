'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { Upload, Sparkles, RefreshCw, ZoomIn, ZoomOut, Check, ArrowRight } from 'lucide-react';
import { getProductsStore, Product } from '@/lib/data';

export default function VirtualTryOn() {
  const products = getProductsStore();
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [overlayScale, setOverlayScale] = useState(1);
  const [overlayY, setOverlayY] = useState(0);
  const [overlayX, setOverlayX] = useState(0);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const sampleModels = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80'
  ];

  return (
    <div className="bg-luxury-black text-white min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 text-[10px] tracking-[0.3em] font-sans uppercase border border-white/20">
            <Sparkles className="w-3 h-3 text-white animate-pulse" />
            <span>AI Virtual Try-On Studio</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl uppercase tracking-[0.15em] font-light">
            Preview Couture Fits In Real-Time
          </h1>
          <p className="font-sans text-neutral-400 text-xs sm:text-sm max-w-2xl mx-auto tracking-wide">
            Upload your portrait or select a studio model to virtually test ZEBQUIL WEAR couture designs before placing your order.
          </p>
        </div>

        {/* Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Canvas Preview Area (7 Cols) */}
          <div className="lg:col-span-7 bg-luxury-dark border border-neutral-800 rounded-lg p-6 flex flex-col items-center space-y-6">
            
            {/* Viewport Canvas */}
            <div className="relative w-full max-w-md aspect-[3/4] bg-neutral-950 border border-neutral-800 overflow-hidden rounded shadow-2xl flex items-center justify-center">
              {userPhoto ? (
                <div className="relative w-full h-full">
                  <Image
                    src={userPhoto}
                    alt="User photo"
                    fill
                    className="object-cover"
                  />
                  {/* Overlay Outfit */}
                  <div
                    className="absolute inset-0 transition-all duration-200 pointer-events-none"
                    style={{
                      transform: `translate(${overlayX}px, ${overlayY}px) scale(${overlayScale})`,
                    }}
                  >
                    <Image
                      src={selectedProduct.images[0]}
                      alt="Outfit overlay"
                      fill
                      className="object-contain opacity-85 mix-blend-multiply drop-shadow-2xl"
                    />
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center space-y-4">
                  <Upload className="w-12 h-12 text-neutral-600 mx-auto" />
                  <p className="font-serif text-lg tracking-wider text-neutral-400 uppercase">
                    Upload Your Portrait
                  </p>
                  <label className="inline-block bg-white text-black px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] cursor-pointer hover:bg-neutral-200 transition">
                    Browse Image
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                  <p className="text-[11px] text-neutral-500">Or pick a studio reference model below:</p>
                  <div className="flex justify-center space-x-3 pt-2">
                    {sampleModels.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setUserPhoto(img)}
                        className="relative w-12 h-12 rounded-full overflow-hidden border border-neutral-700 hover:border-white transition"
                      >
                        <Image src={img} alt={`Sample ${idx}`} fill className="object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Canvas Controls */}
            {userPhoto && (
              <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 p-4 rounded space-y-3">
                <div className="flex justify-between items-center text-xs text-neutral-300 font-sans">
                  <span>Adjust Outfit Alignment & Scale:</span>
                  <button
                    onClick={() => {
                      setOverlayScale(1);
                      setOverlayX(0);
                      setOverlayY(0);
                    }}
                    className="text-neutral-400 hover:text-white flex items-center space-x-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                </div>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setOverlayScale((prev) => Math.max(0.6, prev - 0.05))}
                    className="p-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <input
                    type="range"
                    min="0.6"
                    max="1.5"
                    step="0.05"
                    value={overlayScale}
                    onChange={(e) => setOverlayScale(parseFloat(e.target.value))}
                    className="flex-1 accent-white"
                  />
                  <button
                    onClick={() => setOverlayScale((prev) => Math.min(1.5, prev + 0.05))}
                    className="p-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Product Selection Panel (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-luxury-dark border border-neutral-800 p-6 rounded-lg space-y-6">
              <h3 className="font-serif text-xl uppercase tracking-wider border-b border-neutral-800 pb-3">
                Select Outfit To Try On
              </h3>
              
              <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2">
                {products.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedProduct(p)}
                    className={`flex items-center space-x-4 p-3 border rounded cursor-pointer transition ${
                      selectedProduct.id === p.id
                        ? 'bg-neutral-900 border-white'
                        : 'bg-black border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    <div className="relative w-16 h-20 bg-neutral-900 overflow-hidden flex-shrink-0">
                      <Image src={p.images[0]} alt={p.title} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <span className="text-[9px] uppercase tracking-widest text-neutral-400 block">{p.category}</span>
                      <h4 className="font-serif text-sm uppercase tracking-wide text-white line-clamp-1">{p.title}</h4>
                      <span className="font-sans text-xs font-semibold text-neutral-300 mt-1 block">
                        PKR {(p.salePrice || p.price).toLocaleString()}
                      </span>
                    </div>
                    {selectedProduct.id === p.id && (
                      <Check className="w-5 h-5 text-white" />
                    )}
                  </div>
                ))}
              </div>

              {/* Order Selected Outfit Link */}
              <a
                href={`/product/${selectedProduct.slug}`}
                className="w-full bg-white text-black py-4 text-xs font-bold uppercase tracking-[0.25em] hover:bg-neutral-200 transition flex items-center justify-center space-x-2 rounded"
              >
                <span>ORDER {selectedProduct.title.slice(0, 18)}...</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
