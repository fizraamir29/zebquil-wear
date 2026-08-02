'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag, Star, Check } from 'lucide-react';
import { Product } from '@/lib/data';
import { useCartStore } from '@/lib/cartStore';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [addedSuccess, setAddedSuccess] = useState(false);

  const addToCart = useCartStore((state: any) => state.addToCart);
  const toggleWishlist = useCartStore((state: any) => state.toggleWishlist);
  const isInWishlist = useCartStore((state: any) => state.isInWishlist(product.id));

  const secondImage = product.images[1] || product.images[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, selectedSize, product.colors[0] || 'Black', 1);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="group relative flex flex-col bg-white rounded-xl overflow-hidden border border-[#EAE4D8] luxury-card-shadow transition-all duration-500 hover:shadow-xl">
      
      {/* Image Container with Hover Swap */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5F2EB] block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Primary Image */}
        <Image
          src={isHovered ? secondImage : product.images[0]}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover object-center transition-all duration-700 hover-zoom-img"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col space-y-1 z-10">
          {product.salePrice && (
            <span className="bg-[#111111] text-white text-[9px] font-bold tracking-widest px-2.5 py-1 rounded uppercase">
              SALE
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-white text-black text-[9px] font-semibold tracking-widest px-2.5 py-1 rounded uppercase border border-[#EAE4D8] shadow-sm">
              NEW
            </span>
          )}
        </div>

        {/* Wishlist Heart Button (Matching screenshot circular design) */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-md rounded-full text-[#111111] hover:bg-[#111111] hover:text-white transition-all duration-300 shadow-sm z-10"
          aria-label="Wishlist"
        >
          <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-[#111111] text-[#111111]' : ''}`} />
        </button>

        {/* Size Selector Bar (Reveals on Hover) */}
        <div className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur-md p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 flex flex-col space-y-2 border-t border-[#EAE4D8]">
          <span className="text-[9px] uppercase tracking-widest text-neutral-500 font-semibold">Select Size:</span>
          <div className="flex flex-wrap gap-1.5">
            {product.sizes.slice(0, 5).map((size) => (
              <button
                key={size}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedSize(size);
                }}
                className={`text-[10px] px-2 py-1 uppercase font-bold rounded transition ${
                  selectedSize === size
                    ? 'bg-[#111111] text-white'
                    : 'bg-[#F2EDE4] text-[#111111] hover:bg-[#111111] hover:text-white'
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          <button
            onClick={handleQuickAdd}
            className="w-full mt-2 bg-[#111111] text-white py-2 text-[10px] uppercase font-bold tracking-[0.15em] rounded hover:bg-neutral-800 transition flex items-center justify-center space-x-1"
          >
            {addedSuccess ? (
              <>
                <Check className="w-3 h-3 text-white" />
                <span>ADDED TO BAG</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3 h-3 text-white" />
                <span>QUICK ADD — PKR {(product.salePrice || product.price).toLocaleString()}</span>
              </>
            )}
          </button>
        </div>
      </Link>

      {/* Details Box */}
      <div className="p-4 flex flex-col justify-between flex-1 bg-white">
        <div>
          <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block font-sans mb-1 font-medium">
            {product.category} — {product.subCategory || 'Couture'}
          </span>
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-serif text-base font-semibold tracking-tight text-[#111111] uppercase line-clamp-1 hover:text-neutral-600 transition">
              {product.title}
            </h3>
          </Link>
        </div>

        {/* Price & Star Rating */}
        <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#F2EDE4]">
          <div className="flex items-center space-x-2">
            {product.salePrice ? (
              <>
                <span className="font-sans text-xs font-bold text-[#111111]">
                  PKR {product.salePrice.toLocaleString()}
                </span>
                <span className="font-sans text-[11px] text-neutral-400 line-through">
                  PKR {product.price.toLocaleString()}
                </span>
              </>
            ) : (
              <span className="font-sans text-xs font-bold text-[#111111]">
                PKR {product.price.toLocaleString()}
              </span>
            )}
          </div>

          {/* Star Rating */}
          <div className="flex items-center space-x-1 text-[11px] text-[#111111]">
            <Star className="w-3 h-3 fill-[#111111] text-[#111111]" />
            <span className="font-bold">{product.rating}</span>
            <span className="text-neutral-400 text-[9px]">({product.reviewsCount})</span>
          </div>
        </div>
      </div>
    </div>
  );
}
