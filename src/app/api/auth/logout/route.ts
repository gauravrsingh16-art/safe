import { NextResponse } from 'next/server';
import { clearAuthCookieHeader } from '@/lib/jwt';

export async function POST() {
  const response = NextResponse.json({ success: true, message: 'Logged out.' });
  response.headers.set('Set-Cookie', clearAuthCookieHeader());
  return response;
}
