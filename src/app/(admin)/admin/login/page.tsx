'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Login failed');

      router.push('/admin');
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F0F0F0] flex items-center justify-center px-4">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg,#000 0,#000 1px,transparent 0,transparent 50%),repeating-linear-gradient(90deg,#000 0,#000 1px,transparent 0,transparent 50%)', backgroundSize: '40px 40px' }}
      />

      <div className="relative w-full max-w-[380px]">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Top bar */}
          <div className="h-1.5 bg-[#1d2327]" />

          <div className="p-8 space-y-6">
            {/* Logo area */}
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-[#1d2327] rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                <span className="font-serif text-2xl font-bold text-white">Z</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-[#1d2327] tracking-tight">ZEBQUIL WEAR</h1>
                <p className="text-xs text-neutral-400 uppercase tracking-widest">Admin Panel</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@zebquilwear.com"
                  className="w-full border border-neutral-200 bg-neutral-50 rounded-xl px-4 py-3 text-sm text-[#1d2327] placeholder:text-neutral-300 focus:outline-none focus:border-[#1d2327] focus:bg-white transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full border border-neutral-200 bg-neutral-50 rounded-xl px-4 py-3 pr-11 text-sm text-[#1d2327] placeholder:text-neutral-300 focus:outline-none focus:border-[#1d2327] focus:bg-white transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black transition"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-xs px-3 py-2.5 rounded-xl flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1d2327] text-white py-3.5 rounded-xl text-sm font-bold tracking-wide hover:bg-[#2c3338] transition flex items-center justify-center space-x-2 disabled:opacity-60 mt-2"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Sign In to Admin</span>
                  </>
                )}
              </button>
            </form>

            {/* Dev hint */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2.5 text-[11px] text-amber-700">
              <span className="font-bold">Dev credentials: </span>
              admin@zebquilwear.com / zebquil2026admin
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-[11px] text-neutral-400 mt-4">
          ZEBQUIL WEAR © 2026 — Secure Admin Portal
        </p>
      </div>
    </div>
  );
}
