import { NextRequest, NextResponse } from 'next/server';
import {
  findUserByEmail,
  generateSecureOtp,
  createOtpRecord,
  invalidateOtp,
  checkOtpRateLimit,
} from '@/lib/authStore';
import { sendVerificationEmail, sendPasswordResetEmail } from '@/services/emailService';
import { OtpPurpose } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, purpose } = body as { email: string; purpose: OtpPurpose };

    if (!email || !purpose) {
      return NextResponse.json(
        { success: false, error: 'Email and purpose are required.' },
        { status: 400 }
      );
    }

    // ─── Rate limit ──────────────────────────────────────────
    const rateCheck = checkOtpRateLimit(email);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: rateCheck.error, retryAfterSeconds: rateCheck.retryAfterSeconds },
        { status: 429 }
      );
    }

    // ─── Verify user exists ──────────────────────────────────
    const user = findUserByEmail(email);
    if (!user) {
      // For security, don't reveal whether the email exists
      return NextResponse.json({ success: true, message: 'If an account exists, a new verification code has been sent.' });
    }

    // ─── Invalidate old OTP & generate new ───────────────────
    invalidateOtp(email, purpose);
    const otp = generateSecureOtp();
    createOtpRecord(email, purpose, otp);

    // ─── Send email ──────────────────────────────────────────
    let emailResult;
    if (purpose === 'PASSWORD_RESET') {
      emailResult = await sendPasswordResetEmail(email, otp);
    } else {
      emailResult = await sendVerificationEmail(email, otp);
    }

    return NextResponse.json({
      success: true,
      emailDelivered: emailResult.success,
      emailConfigured: emailResult.configured,
      message: emailResult.success
        ? 'A new verification code has been sent.'
        : emailResult.configured
        ? 'Email delivery failed. Please try again.'
        : 'Email provider not configured. Set RESEND_API_KEY in .env.local',
    });
  } catch (err: unknown) {
    console.error('[Resend OTP API]', err);
    return NextResponse.json(
      { success: false, error: 'Failed to resend OTP. Please try again.' },
      { status: 500 }
    );
  }
}
