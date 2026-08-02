'use client';

import React, { useState, useEffect, useRef } from 'react';
import { X, Mail, KeyRound, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { useAuthStore } from '@/lib/authStore';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 'email' | 'otp' | 'success';

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const login = useAuthStore((s) => s.login);

  // Countdown timer for resend
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  // Reset on close
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep('email');
        setEmail('');
        setName('');
        setOtp(['', '', '', '', '', '']);
        setError('');
        setLoading(false);
      }, 300);
    }
  }, [isOpen]);

  // Auto-focus first OTP box when step changes
  useEffect(() => {
    if (step === 'otp') {
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    }
  }, [step]);

  if (!isOpen) return null;

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to send OTP');

      // Dev: auto-fill OTP
      if (data.devOtp) {
        const digits = data.devOtp.split('');
        setOtp(digits);
      }

      setStep('otp');
      setCountdown(60);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const otpCode = otp.join('');

    if (otpCode.length !== 6) {
      setError('Please enter the complete 6-digit code.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: otpCode, name }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Verification failed');

      login(data.user);
      setStep('success');
      setTimeout(() => onClose(), 2200);
    } catch (err: any) {
      setError(err.message);
      setOtp(['', '', '', '', '', '']);
      otpRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  }

  function handleOtpInput(idx: number, value: string) {
    if (!/^\d*$/.test(value)) return;
    const next = [...otp];
    next[idx] = value.slice(-1);
    setOtp(next);
    if (value && idx < 5) otpRefs.current[idx + 1]?.focus();
  }

  function handleOtpKeyDown(idx: number, e: React.KeyboardEvent) {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  }

  function handleOtpPaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length === 6) {
      setOtp(pasted.split(''));
      otpRefs.current[5]?.focus();
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-md bg-white border border-neutral-200 shadow-2xl rounded-2xl overflow-hidden animate-fade-in-up">
        
        {/* Top accent line */}
        <div className="h-1 w-full bg-black" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-black transition z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 sm:p-10">
          {/* Brand mark */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 border-2 border-black rounded-full mb-3">
              <span className="font-serif font-bold text-lg text-black">Z</span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-neutral-500 font-medium">
              ZEBQUIL WEAR
            </p>
          </div>

          {/* ── Step 1: Email ── */}
          {step === 'email' && (
            <form onSubmit={handleSendOtp} className="space-y-5">
              <div className="text-center space-y-1 mb-6">
                <h2 className="font-serif text-2xl text-black uppercase tracking-wide">Welcome</h2>
                <p className="text-xs text-neutral-500 font-sans">Sign in or create your account</p>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest font-semibold text-neutral-500">
                  Your Name (optional)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Fatima Noor"
                  className="w-full border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-black placeholder:text-neutral-400 focus:outline-none focus:border-black focus:bg-white rounded-lg transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest font-semibold text-neutral-500">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="email"
                    required
                    autoFocus
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="yourname@email.com"
                    className="w-full border border-neutral-200 bg-neutral-50 pl-10 pr-4 py-3 text-sm text-black placeholder:text-neutral-400 focus:outline-none focus:border-black focus:bg-white rounded-lg transition"
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs text-red-500 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-3.5 text-xs font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-neutral-800 transition flex items-center justify-center space-x-2 disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>Send OTP Code</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="text-center text-[11px] text-neutral-400">
                A 6-digit code will be sent to your email
              </p>
            </form>
          )}

          {/* ── Step 2: OTP ── */}
          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div className="text-center space-y-1 mb-6">
                <h2 className="font-serif text-2xl text-black uppercase tracking-wide">Enter Code</h2>
                <p className="text-xs text-neutral-500">
                  Sent to <span className="font-semibold text-black">{email}</span>
                </p>
                <button
                  type="button"
                  onClick={() => { setStep('email'); setError(''); }}
                  className="text-[11px] text-neutral-400 underline underline-offset-2 hover:text-black transition"
                >
                  Change email
                </button>
              </div>

              {/* OTP Boxes */}
              <div className="flex items-center justify-center gap-3" onPaste={handleOtpPaste}>
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => { otpRefs.current[idx] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpInput(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    className="w-12 h-14 text-center text-xl font-bold text-black border-2 border-neutral-200 rounded-xl focus:outline-none focus:border-black bg-neutral-50 focus:bg-white transition"
                  />
                ))}
              </div>

              {error && (
                <p className="text-xs text-red-500 bg-red-50 border border-red-200 px-3 py-2 rounded-lg text-center">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || otp.join('').length !== 6}
                className="w-full bg-black text-white py-3.5 text-xs font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-neutral-800 transition flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <span>Verify &amp; Sign In</span>
                )}
              </button>

              {/* Resend */}
              <div className="text-center">
                {countdown > 0 ? (
                  <p className="text-xs text-neutral-400">
                    Resend code in <span className="font-semibold text-black">{countdown}s</span>
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => { handleSendOtp(e as any); }}
                    className="text-xs text-neutral-500 underline underline-offset-2 hover:text-black transition"
                  >
                    Resend OTP
                  </button>
                )}
              </div>
            </form>
          )}

          {/* ── Step 3: Success ── */}
          {step === 'success' && (
            <div className="text-center space-y-4 py-4">
              <div className="flex justify-center">
                <CheckCircle2 className="w-16 h-16 text-black animate-bounce-once" />
              </div>
              <h2 className="font-serif text-2xl text-black uppercase tracking-wide">Welcome!</h2>
              <p className="text-sm text-neutral-500">
                You're now signed in to ZEBQUIL WEAR.
              </p>
              <div className="h-1 w-full bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full bg-black rounded-full animate-progress" />
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)    scale(1); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes progress {
          from { width: 0%; }
          to   { width: 100%; }
        }
        .animate-progress {
          animation: progress 2.2s linear forwards;
        }
        @keyframes bounce-once {
          0%, 100% { transform: translateY(0); }
          40%       { transform: translateY(-12px); }
          60%       { transform: translateY(-6px); }
        }
        .animate-bounce-once {
          animation: bounce-once 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
