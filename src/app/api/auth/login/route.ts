import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmail, verifyPassword, toSafeUser } from '@/lib/authStore';
import { signToken, createAuthCookieHeader } from '@/lib/jwt';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required.' },
        { status: 400 }
      );
    }

    // ─── Find user ───────────────────────────────────────────
    const user = findUserByEmail(email);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    // ─── Verify password ─────────────────────────────────────
    const valid = await verifyPassword(email, password);
    if (!valid) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    // ─── Check email verification ────────────────────────────
    if (!user.emailVerified) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please verify your email before logging in.',
          requiresVerification: true,
          email: user.email,
        },
        { status: 403 }
      );
    }

    // ─── Issue JWT session ───────────────────────────────────
    const token = signToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
      safeYatraId: user.safeYatraId,
    });

    const response = NextResponse.json({
      success: true,
      user: toSafeUser(user),
      message: 'Login successful.',
    });

    response.headers.set('Set-Cookie', createAuthCookieHeader(token));
    return response;
  } catch (err: unknown) {
    console.error('[Login API]', err);
    return NextResponse.json(
      { success: false, error: 'Login failed. Please try again.' },
      { status: 500 }
    );
  }
}
