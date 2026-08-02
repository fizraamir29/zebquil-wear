import { NextRequest, NextResponse } from 'next/server';
import { otpStore } from '@/lib/otpStore';

function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// POST /api/auth/send-otp — Send OTP to email
export async function POST(req: NextRequest) {
  try {
    const { email, name } = await req.json();

    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }

    const otp = generateOTP();
    const expires = Date.now() + 10 * 60 * 1000; // 10 minutes

    otpStore.set(email.toLowerCase(), { otp, expires, name });

    // Log OTP to console (in production integrate with Nodemailer/SendGrid)
    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`📧 ZEBQUIL WEAR — OTP EMAIL`);
    console.log(`To: ${email}`);
    console.log(`Your OTP Code: ${otp}`);
    console.log(`Valid for: 10 minutes`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);

    // In production, use Nodemailer:
    // await transporter.sendMail({
    //   from: 'noreply@zebquilwear.com',
    //   to: email,
    //   subject: 'ZEBQUIL WEAR — Your Login Code',
    //   html: `<h2>Your OTP: <strong>${otp}</strong></h2><p>Valid for 10 minutes.</p>`
    // });

    return NextResponse.json({
      success: true,
      message: `OTP sent to ${email}`,
      // DEVELOPMENT ONLY — remove in production:
      devOtp: process.env.NODE_ENV === 'development' ? otp : undefined,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to send OTP' }, { status: 500 });
  }
}
