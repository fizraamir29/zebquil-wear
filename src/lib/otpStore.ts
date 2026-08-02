// Shared in-memory OTP store across API routes (same Node.js process)
// In production, replace with Redis for multi-instance support

interface OtpRecord {
  otp: string;
  expires: number;
  name?: string;
}

// Global singleton map — survives hot reloads in dev via globalThis
declare global {
  var __otpStore: Map<string, OtpRecord> | undefined;
}

export const otpStore: Map<string, OtpRecord> =
  globalThis.__otpStore ?? (globalThis.__otpStore = new Map());
