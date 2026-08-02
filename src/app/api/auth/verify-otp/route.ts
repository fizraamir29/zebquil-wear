import { NextRequest, NextResponse } from 'next/server';
import { signToken } from '@/lib/auth';
import { otpStore } from '@/lib/otpStore';

// POST /api/auth/verify-otp — Verify OTP and return JWT + user data
export async function POST(req: NextRequest) {
  try {
    const { email, otp, name } = await req.json();

    if (!email || !otp) {
      return NextResponse.json({ error: 'Email and OTP are required' }, { status: 400 });
    }

    const emailKey = email.toLowerCase();
    const record = otpStore.get(emailKey);

    // For development: accept '000000' as master OTP OR check actual OTP
    const isDev = process.env.NODE_ENV === 'development';
    const isMasterOtp = isDev && otp === '000000';

    if (!isMasterOtp) {
      if (!record) {
        return NextResponse.json({ error: 'OTP not found. Please request a new one.' }, { status: 400 });
      }

      if (Date.now() > record.expires) {
        otpStore.delete(emailKey);
        return NextResponse.json({ error: 'OTP has expired. Please request a new one.' }, { status: 400 });
      }

      if (record.otp !== otp) {
        return NextResponse.json({ error: 'Invalid OTP. Please try again.' }, { status: 400 });
      }
    }

    // OTP verified — create user session
    otpStore.delete(emailKey);

    const userName = name || record?.name || email.split('@')[0];
    const userId = `user_${Buffer.from(emailKey).toString('base64').slice(0, 12)}`;

    const user = {
      id: userId,
      email: emailKey,
      name: userName,
    };

    const token = signToken(user);

    const response = NextResponse.json({
      success: true,
      user,
      token,
    });

    // Set httpOnly cookie for server-side auth
    response.cookies.set('zebquil_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: '/',
    });

    return response;
  } catch (error) {
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 });
  }
}
