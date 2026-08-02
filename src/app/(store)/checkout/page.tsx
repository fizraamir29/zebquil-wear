'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Truck, ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { useCartStore } from '@/lib/cartStore';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, getTotalPrice, clearCart } = useCartStore();

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [city, setCity] = useState('Lahore');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'Card / Bank Transfer'>('Cash on Delivery');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<any>(null);

  const subtotal = getTotalPrice();
  const shippingFee = subtotal >= 25000 || subtotal === 0 ? 0 : 350;
  const total = subtotal + shippingFee;

  if (cart.length === 0 && !orderSuccess) {
    return (
      <div className="min-h-[70vh] bg-white text-[#1d1d1d] flex flex-col items-center justify-center p-6 space-y-4">
        <p className="font-serif text-xl tracking-wider uppercase text-neutral-400">Your shopping bag is empty.</p>
        <Link href="/shop" className="bg-[#1d1d1d] text-white px-6 py-3 rounded-full text-xs uppercase font-bold tracking-widest hover:bg-neutral-800 transition">
          Explore ZEBQUIL Collection
        </Link>
      </div>
    );
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !address) {
      alert('Please complete all required shipping fields.');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderPayload = {
        customerName,
        customerEmail,
        customerPhone,
        city,
        address,
        items: cart.map((item: any) => ({
          productId: item.product.id,
          title: item.product.title,
          image: item.product.images[0],
          size: item.selectedSize,
          color: item.selectedColor,
          quantity: item.quantity,
          price: item.product.salePrice || item.product.price,
          customNote: item.customNote,
        })),
        subtotal,
        shipping: shippingFee,
        total,
        paymentMethod,
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json();

      if (data.success) {
        setOrderSuccess(data.order);
        clearCart();
      } else {
        alert(data.message || 'Error processing order.');
      }
    } catch (err: any) {
      alert('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="bg-white text-[#1d1d1d] min-h-screen py-16 px-4 flex items-center justify-center font-sans">
        <div className="max-w-xl w-full bg-[#F8F7F5] border border-neutral-200 p-8 sm:p-10 rounded-3xl text-center space-y-6 shadow-xl">
          <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
          
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-bold block">
              ORDER CONFIRMED
            </span>
            <h1 className="font-serif text-3xl uppercase tracking-wider font-semibold text-[#1d1d1d]">
              Thank You, {orderSuccess.customerName}
            </h1>
            <p className="text-xs text-neutral-500 font-sans">
              Your order number is <strong className="text-black font-mono">{orderSuccess.orderNumber}</strong>
            </p>
          </div>

          <div className="bg-white border border-neutral-200 p-5 rounded-2xl text-left text-xs space-y-2 font-sans text-neutral-700 shadow-xs">
            <div className="flex justify-between border-b border-neutral-100 pb-2">
              <span className="text-neutral-500">Delivery City:</span>
              <strong className="text-black font-semibold">{orderSuccess.city}</strong>
            </div>
            <div className="flex justify-between border-b border-neutral-100 pb-2">
              <span className="text-neutral-500">Shipping Address:</span>
              <strong className="text-black font-semibold">{orderSuccess.address}</strong>
            </div>
            <div className="flex justify-between pt-1">
              <span className="text-neutral-500">Total Payable:</span>
              <strong className="text-black font-bold text-sm">PKR {orderSuccess.total.toLocaleString()} ({orderSuccess.paymentMethod})</strong>
            </div>
          </div>

          <p className="text-xs text-neutral-500 font-sans leading-relaxed">
            A confirmation notification has been dispatched to your email address. Our logistics concierge will reach out via WhatsApp to confirm your delivery timeline.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/" className="bg-[#1d1d1d] text-white px-7 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition">
              Return to Home
            </Link>
            <Link href="/dashboard" className="bg-white text-[#1d1d1d] border border-neutral-200 px-7 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-neutral-50 transition">
              Track Order Status
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white text-[#1d1d1d] min-h-screen py-10 px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      <div className="max-w-7xl mx-auto text-center space-y-2 pb-6 border-b border-neutral-100">
        <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-400 font-bold block">SECURE CHECKOUT</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1d1d1d]">FINALISE YOUR ORDER</h1>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Customer Shipping Information Form (7 cols) */}
        <div className="lg:col-span-7 bg-[#F8F7F5] border border-neutral-200 p-6 sm:p-8 rounded-3xl space-y-6">
          <h3 className="font-serif text-xl font-semibold border-b border-neutral-200 pb-3 text-[#1d1d1d]">
            Shipping &amp; Customer Details
          </h3>

          <form onSubmit={handleSubmitOrder} className="space-y-4 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-neutral-600 block">Full Name *</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Fatima Zahra"
                className="w-full bg-white border border-neutral-200 text-[#1d1d1d] px-4 py-3 rounded-xl focus:outline-none focus:border-black transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-semibold text-neutral-600 block">Email Address (For Order Receipts)</label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full bg-white border border-neutral-200 text-[#1d1d1d] px-4 py-3 rounded-xl focus:outline-none focus:border-black transition"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-neutral-600 block">Mobile Phone Number (WhatsApp) *</label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="0300 1234567"
                  className="w-full bg-white border border-neutral-200 text-[#1d1d1d] px-4 py-3 rounded-xl focus:outline-none focus:border-black transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-semibold text-neutral-600 block">City *</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-white border border-neutral-200 text-[#1d1d1d] px-4 py-3 rounded-xl focus:outline-none focus:border-black transition"
                >
                  <option value="Lahore">Lahore</option>
                  <option value="Karachi">Karachi</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                  <option value="Faisalabad">Faisalabad</option>
                  <option value="Multan">Multan</option>
                  <option value="Peshawar">Peshawar</option>
                  <option value="Quetta">Quetta</option>
                  <option value="Sialkot">Sialkot</option>
                  <option value="Other">Other International / City</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-neutral-600 block">Complete Street Address *</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Apartment #, Street, Sector..."
                  className="w-full bg-white border border-neutral-200 text-[#1d1d1d] px-4 py-3 rounded-xl focus:outline-none focus:border-black transition"
                />
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="pt-4 border-t border-neutral-200 space-y-3">
              <label className="block text-neutral-800 font-bold uppercase tracking-wider text-xs">
                Payment Option
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label
                  onClick={() => setPaymentMethod('Cash on Delivery')}
                  className={`p-4 border rounded-2xl cursor-pointer flex items-center justify-between transition ${
                    paymentMethod === 'Cash on Delivery'
                      ? 'bg-white border-[#1d1d1d] shadow-sm'
                      : 'bg-white/60 border-neutral-200 opacity-70'
                  }`}
                >
                  <div>
                    <span className="font-bold block uppercase text-xs text-[#1d1d1d]">Cash on Delivery (COD)</span>
                    <span className="text-[10px] text-neutral-500">Pay cash upon courier arrival</span>
                  </div>
                  {paymentMethod === 'Cash on Delivery' && <ShieldCheck className="w-5 h-5 text-[#1d1d1d]" />}
                </label>

                <label
                  onClick={() => setPaymentMethod('Card / Bank Transfer')}
                  className={`p-4 border rounded-2xl cursor-pointer flex items-center justify-between transition ${
                    paymentMethod === 'Card / Bank Transfer'
                      ? 'bg-white border-[#1d1d1d] shadow-sm'
                      : 'bg-white/60 border-neutral-200 opacity-70'
                  }`}
                >
                  <div>
                    <span className="font-bold block uppercase text-xs text-[#1d1d1d]">Credit Card / Bank</span>
                    <span className="text-[10px] text-neutral-500">Online bank transfer link</span>
                  </div>
                  {paymentMethod === 'Card / Bank Transfer' && <ShieldCheck className="w-5 h-5 text-[#1d1d1d]" />}
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#1d1d1d] text-white py-4 rounded-2xl text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition mt-6 flex items-center justify-center space-x-2 shadow-lg"
            >
              {isSubmitting ? (
                <span>PROCESSING ORDER...</span>
              ) : (
                <>
                  <span>CONFIRM ORDER — PKR {total.toLocaleString()}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Order Summary Column (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-neutral-200 p-6 sm:p-8 rounded-3xl space-y-6 shadow-sm">
          <h3 className="font-serif text-xl font-semibold border-b border-neutral-100 pb-3 text-[#1d1d1d]">
            Order Summary ({cart.length} Items)
          </h3>

          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
            {cart.map((item: any, idx: number) => (
              <div key={idx} className="flex space-x-4 pb-4 border-b border-neutral-100">
                <div className="relative w-16 h-20 bg-neutral-100 rounded-xl overflow-hidden flex-shrink-0">
                  <Image src={item.product.images[0]} alt={item.product.title} fill className="object-cover" />
                </div>
                <div className="flex-1 text-xs">
                  <h4 className="font-serif uppercase font-semibold tracking-wide text-[#1d1d1d] line-clamp-1">{item.product.title}</h4>
                  <div className="text-[11px] text-neutral-500 space-x-2 mt-1">
                    <span>Size: <strong>{item.selectedSize}</strong></span>
                    <span>Qty: <strong>{item.quantity}</strong></span>
                  </div>
                  <span className="font-sans font-bold text-[#1d1d1d] block mt-2">
                    PKR {((item.product.salePrice || item.product.price) * item.quantity).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs text-neutral-600 border-t border-neutral-100 pt-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-black">PKR {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Express Delivery Fee</span>
              <span className="font-semibold text-black">{shippingFee === 0 ? 'FREE' : `PKR ${shippingFee}`}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-[#1d1d1d] pt-3 border-t border-neutral-200">
              <span>Total Payable</span>
              <span>PKR {total.toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
