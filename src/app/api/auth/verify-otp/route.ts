import { NextRequest, NextResponse } from 'next/server';
import {
  findUserByEmail,
  verifyOtpRecord,
  markEmailVerified,
  toSafeUser,
} from '@/lib/authStore';
import { signToken, createAuthCookieHeader } from '@/lib/jwt';
import { OtpPurpose } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, otp, purpose } = body as { email: string; otp: string; purpose: OtpPurpose };

    if (!email || !otp || !purpose) {
      return NextResponse.json(
        { success: false, error: 'Email, OTP, and purpose are required.' },
        { status: 400 }
      );
    }

    if (typeof otp !== 'string' || otp.length !== 6 || !/^\d{6}$/.test(otp)) {
      return NextResponse.json(
        { success: false, error: 'OTP must be a 6-digit number.' },
        { status: 400 }
      );
    }

    // ─── Verify OTP ──────────────────────────────────────────
    const result = verifyOtpRecord(email, purpose, otp);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error, attemptsRemaining: result.attemptsRemaining },
        { status: 400 }
      );
    }

    // ─── OTP is valid — apply side effects ───────────────────
    const user = findUserByEmail(email);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User account not found.' },
        { status: 404 }
      );
    }

    if (purpose === 'EMAIL_VERIFICATION') {
      markEmailVerified(email);
    }

    // For email verification and login verification, issue a session token
    if (purpose === 'EMAIL_VERIFICATION' || purpose === 'LOGIN_VERIFICATION') {
      const token = signToken({
        userId: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
        safeYatraId: user.safeYatraId,
      });

      const response = NextResponse.json({
        success: true,
        user: toSafeUser({ ...user, emailVerified: true }),
        message: purpose === 'EMAIL_VERIFICATION' ? 'Email verified successfully!' : 'Login verified!',
      });

      response.headers.set('Set-Cookie', createAuthCookieHeader(token));
      return response;
    }

    // For password reset, just confirm OTP is valid (password change is a separate step)
    return NextResponse.json({
      success: true,
      message: 'OTP verified. You may now set a new password.',
    });
  } catch (err: unknown) {
    console.error('[Verify OTP API]', err);
    return NextResponse.json(
      { success: false, error: 'Verification failed. Please try again.' },
      { status: 500 }
    );
  }
}
