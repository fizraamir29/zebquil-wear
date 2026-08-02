'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const defaultNumber = '923001234567'; // Configurable WhatsApp number
  const defaultMessage = encodeURIComponent('Hello ZEBQUIL WEAR! I would like to place an order or inquire about your couture collection.');
  const whatsappUrl = `https://wa.me/${defaultNumber}?text=${defaultMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center space-x-2 group border border-emerald-400/40"
      aria-label="Order via WhatsApp"
    >
      <MessageCircle className="w-5 h-5 fill-white stroke-none" />
      <span className="text-xs font-semibold uppercase tracking-widest hidden md:inline-block pr-1">
        WhatsApp Order
      </span>
    </a>
  );
}
