import { NextRequest, NextResponse } from 'next/server';
import { verifyOtpRecord, updatePassword } from '@/lib/authStore';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, otp, newPassword } = body;

    if (!email || !otp || !newPassword) {
      return NextResponse.json(
        { success: false, error: 'Email, OTP, and new password are required.' },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 6 characters.' },
        { status: 400 }
      );
    }

    // Verify OTP
    const otpResult = verifyOtpRecord(email, 'PASSWORD_RESET', otp);
    if (!otpResult.success) {
      return NextResponse.json(
        { success: false, error: otpResult.error, attemptsRemaining: otpResult.attemptsRemaining },
        { status: 400 }
      );
    }

    // Update password
    const updated = await updatePassword(email, newPassword);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Account not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Password has been reset successfully. You may now log in.',
    });
  } catch (err: unknown) {
    console.error('[Reset Password API]', err);
    return NextResponse.json(
      { success: false, error: 'Password reset failed. Please try again.' },
      { status: 500 }
    );
  }
}
