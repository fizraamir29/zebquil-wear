'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, Sparkles } from 'lucide-react';
import { useCartStore } from '@/lib/cartStore';

export default function CartDrawer() {
  const { cart, isCartOpen, closeCart, removeFromCart, updateQuantity, getTotalPrice } = useCartStore();
  const [promoCode, setPromoCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);

  if (!isCartOpen) return null;

  const subtotal = getTotalPrice();
  const freeShippingThreshold = 25000;
  const progressPercentage = Math.min((subtotal / freeShippingThreshold) * 100, 100);
  const shippingFee = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 350;
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.toUpperCase() === 'ZEBQUIL10' || promoCode.toUpperCase() === 'LUXURY10') {
      const disc = Math.round(subtotal * 0.1);
      setDiscountAmount(disc);
      setPromoApplied(true);
    } else {
      alert('Invalid promo code. Try ZEBQUIL10');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex justify-end animate-fade-in">
      <div className="w-full max-w-md bg-white border-l border-neutral-200 h-full flex flex-col justify-between text-[#1d1d1d] shadow-2xl">
        
        {/* Header */}
        <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-white">
          <div className="flex items-center space-x-2.5">
            <ShoppingBag className="w-5 h-5 text-[#1d1d1d]" />
            <h2 className="font-serif text-lg font-bold uppercase tracking-wider text-[#1d1d1d]">Shopping Bag</h2>
            <span className="text-xs bg-neutral-100 font-bold text-neutral-700 px-2.5 py-0.5 rounded-full">
              {cart.reduce((a: number, b: any) => a + b.quantity, 0)}
            </span>
          </div>
          <button onClick={closeCart} className="p-2 hover:bg-neutral-100 rounded-lg transition" aria-label="Close cart">
            <X className="w-5 h-5 text-neutral-500" />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="bg-[#F8F7F5] px-6 py-3 border-b border-neutral-100 text-xs">
          {subtotal >= freeShippingThreshold ? (
            <div className="flex items-center space-x-2 text-emerald-700 font-semibold">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>You have unlocked FREE EXPRESS DELIVERY!</span>
            </div>
          ) : (
            <div className="flex flex-col space-y-1.5">
              <div className="flex justify-between text-[11px] text-neutral-600 font-medium">
                <span>Add <strong>PKR {(freeShippingThreshold - subtotal).toLocaleString()}</strong> for Free Shipping</span>
                <span className="font-bold">{Math.round(progressPercentage)}%</span>
              </div>
              <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1d1d1d] rounded-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-8 h-8 text-neutral-400" />
              </div>
              <p className="font-serif text-lg font-semibold tracking-wider text-neutral-400 uppercase">Your bag is empty</p>
              <button
                onClick={closeCart}
                className="bg-[#1d1d1d] text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-neutral-800 transition shadow-sm"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cart.map((item: any) => (
              <div key={`${item.product.id}-${item.selectedSize}`} className="flex space-x-4 pb-5 border-b border-neutral-100">
                <div className="relative w-20 h-24 bg-neutral-100 rounded-xl overflow-hidden flex-shrink-0">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-serif text-sm font-semibold uppercase tracking-wide text-[#1d1d1d] line-clamp-1">
                        {item.product.title}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                        className="text-neutral-400 hover:text-red-500 transition p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-xs text-neutral-500 space-x-3 mt-1 font-sans">
                      <span>Size: <strong className="text-black">{item.selectedSize}</strong></span>
                      <span>Color: <strong className="text-black">{item.selectedColor}</strong></span>
                    </div>
                    {item.customNote && (
                      <p className="text-[10px] italic text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded mt-1">Note: {item.customNote}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-neutral-200 bg-neutral-50 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity - 1)}
                        className="px-2.5 py-1 text-neutral-500 hover:text-black"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-black">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity + 1)}
                        className="px-2.5 py-1 text-neutral-500 hover:text-black"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-sans text-xs font-bold text-[#1d1d1d]">
                      PKR {((item.product.salePrice || item.product.price) * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-neutral-100 bg-[#F8F7F5] space-y-4">
            
            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="flex space-x-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Promo Code (e.g. ZEBQUIL10)"
                className="flex-1 bg-white border border-neutral-200 rounded-xl px-3 py-2 text-xs uppercase text-black placeholder:text-neutral-400 focus:outline-none focus:border-black"
              />
              <button type="submit" className="bg-[#1d1d1d] text-white text-xs px-4 py-2 rounded-xl font-bold uppercase tracking-wider hover:bg-neutral-800 transition">
                Apply
              </button>
            </form>

            <div className="space-y-1.5 text-xs text-neutral-600 font-sans">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-black">PKR {subtotal.toLocaleString()}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Promo Discount (10%)</span>
                  <span>- PKR {discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Estimated Express Shipping</span>
                <span className="font-medium text-black">{shippingFee === 0 ? 'FREE' : `PKR ${shippingFee}`}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-neutral-200 text-sm font-bold text-[#1d1d1d] uppercase tracking-wider">
                <span>Total</span>
                <span>PKR {finalTotal.toLocaleString()}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="w-full bg-[#1d1d1d] text-white py-4 rounded-2xl text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition flex items-center justify-center space-x-2 shadow-lg"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex items-center justify-center space-x-2 text-[10px] text-neutral-500 uppercase tracking-widest pt-1 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>100% Guaranteed Authentic Pakistani Haute Couture</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
