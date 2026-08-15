import { NextRequest, NextResponse } from 'next/server';
import {
  findUserByEmail,
  generateSecureOtp,
  createOtpRecord,
  checkOtpRateLimit,
} from '@/lib/authStore';
import { sendPasswordResetEmail } from '@/services/emailService';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json(
        { success: false, error: 'Email is required.' },
        { status: 400 }
      );
    }

    // Always return a generic response (do not reveal whether email exists)
    const genericResponse = {
      success: true,
      message: 'If an account exists for this email, a verification code has been sent.',
    };

    const user = findUserByEmail(email);
    if (!user) {
      return NextResponse.json(genericResponse);
    }

    // Rate limit
    const rateCheck = checkOtpRateLimit(email);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: rateCheck.error, retryAfterSeconds: rateCheck.retryAfterSeconds },
        { status: 429 }
      );
    }

    // Generate OTP
    const otp = generateSecureOtp();
    createOtpRecord(email, 'PASSWORD_RESET', otp);

    // Send email
    await sendPasswordResetEmail(email, otp);

    return NextResponse.json(genericResponse);
  } catch (err: unknown) {
    console.error('[Forgot Password API]', err);
    return NextResponse.json(
      { success: false, error: 'An error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
