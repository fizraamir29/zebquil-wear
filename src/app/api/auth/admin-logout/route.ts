import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const response = NextResponse.json({ success: true });
  response.cookies.set('zebquil_admin_token', '', {
    httpOnly: true,
    maxAge: 0,
    path: '/',
  });
  return response;
}
