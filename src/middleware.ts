import { NextRequest, NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  // Hackathon Prototype Mode: Allow seamless access to all tourist and authority routes
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
