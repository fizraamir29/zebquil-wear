'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User } from 'lucide-react';
import { ChatMessage } from '@/lib/ai';

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: '✨ Welcome to ZEBQUIL Concierge. I am your AI Haute Couture Assistant. How may I assist you with outfit recommendations, sizing, or wedding guest attire today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-stylist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: query })
      });
      const data = await res.json();

      const aiMsg: ChatMessage = {
        sender: 'ai',
        text: data.reply || 'I am happy to help you with ZEBQUIL WEAR products!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'Our AI concierge is experiencing high demand. Please feel free to check our Sizing Guide or contact us via WhatsApp for instant support!',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 right-6 z-40 bg-white text-black p-3.5 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center space-x-2 border border-neutral-300"
        aria-label="Open AI Fashion Assistant"
      >
        <Sparkles className="w-5 h-5 text-black animate-pulse" />
        <span className="text-xs font-semibold uppercase tracking-widest hidden md:inline-block">AI Stylist</span>
      </button>

      {/* Drawer Dialog */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[380px] h-[520px] bg-luxury-black border border-neutral-800 rounded-lg shadow-2xl flex flex-col overflow-hidden text-white animate-fade-in">
          
          {/* Header */}
          <div className="p-4 bg-neutral-900 border-b border-neutral-800 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 bg-white text-black rounded-full">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif text-sm uppercase tracking-wider font-bold">ZEBQUIL AI Concierge</h3>
                <span className="text-[9px] text-emerald-400 font-sans tracking-wider block">● Online & Ready</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-neutral-400 hover:text-white p-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Prompts */}
          <div className="bg-neutral-950 px-3 py-2 border-b border-neutral-800/60 flex space-x-2 overflow-x-auto text-[10px] uppercase tracking-wider font-sans">
            <button
              onClick={() => handleSend('What size should I order?')}
              className="bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded hover:border-white whitespace-nowrap text-neutral-300"
            >
              📏 Size fitting
            </button>
            <button
              onClick={() => handleSend('What to wear to a Barat wedding?')}
              className="bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded hover:border-white whitespace-nowrap text-neutral-300"
            >
              💍 Wedding Wear
            </button>
            <button
              onClick={() => handleSend('How to care for velvet fabric?')}
              className="bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded hover:border-white whitespace-nowrap text-neutral-300"
            >
              🧵 Velvet Care
            </button>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs font-sans">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex space-x-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3 rounded-md whitespace-pre-wrap leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-white text-black font-medium'
                      : 'bg-neutral-900 text-neutral-200 border border-neutral-800'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className="text-[8px] opacity-60 block text-right mt-1 font-mono">{msg.timestamp}</span>
                </div>
                {msg.sender === 'user' && (
                  <div className="w-6 h-6 rounded-full bg-neutral-800 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-center space-x-2 text-neutral-400 text-xs italic">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                <span>AI Concierge is thinking...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <div className="p-3 bg-neutral-900 border-t border-neutral-800 flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask AI about sizing, styling, fabrics..."
              className="flex-1 bg-black border border-neutral-800 text-white px-3 py-2 text-xs focus:outline-none focus:border-white rounded"
            />
            <button
              onClick={() => handleSend()}
              disabled={loading}
              className="bg-white text-black p-2 rounded hover:bg-neutral-200 transition disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
