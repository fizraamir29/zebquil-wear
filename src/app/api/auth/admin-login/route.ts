import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@zebquilwear.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'zebquil2026admin';
const ADMIN_SECRET = process.env.ADMIN_JWT_SECRET || 'zebquil-admin-ultra-secret-2026';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
    }

    if (
      email.toLowerCase().trim() !== ADMIN_EMAIL.toLowerCase() ||
      password !== ADMIN_PASSWORD
    ) {
      // Delay to prevent brute force
      await new Promise((r) => setTimeout(r, 800));
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const token = jwt.sign(
      { role: 'admin', email: ADMIN_EMAIL, iat: Date.now() },
      ADMIN_SECRET,
      { expiresIn: '8h' }
    );

    const response = NextResponse.json({ success: true, message: 'Admin authenticated' });

    response.cookies.set('zebquil_admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 8 * 60 * 60, // 8 hours
      path: '/',
    });

    return response;
  } catch {
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}
