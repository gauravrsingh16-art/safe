import { NextRequest, NextResponse } from 'next/server';
import {
  createUser,
  findUserByEmail,
  generateSecureOtp,
  createOtpRecord,
  checkOtpRateLimit,
} from '@/lib/authStore';
import { sendVerificationEmail } from '@/services/emailService';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, nationality, emergencyContact, password } = body;

    // ─── Validation ──────────────────────────────────────────
    if (!name || !email || !phone || !nationality || !emergencyContact || !password) {
      return NextResponse.json(
        { success: false, error: 'All fields are required.' },
        { status: 400 }
      );
    }

    if (typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 6 characters.' },
        { status: 400 }
      );
    }

    // ─── Check duplicate ─────────────────────────────────────
    const existing = findUserByEmail(email);
    if (existing) {
      return NextResponse.json(
        { success: false, error: 'An account with this email already exists.' },
        { status: 409 }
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

    // ─── Create user (emailVerified = false) ─────────────────
    await createUser({
      name,
      email,
      phone,
      nationality,
      emergencyContact,
      password,
    });

    // ─── Generate & store OTP ────────────────────────────────
    const otp = generateSecureOtp();
    createOtpRecord(email, 'EMAIL_VERIFICATION', otp);

    // ─── Send real email ─────────────────────────────────────
    const emailResult = await sendVerificationEmail(email, otp);

    // Mask email for frontend display
    const [localPart, domain] = email.split('@');
    const maskedEmail = localPart.charAt(0) + '***@' + domain;

    return NextResponse.json({
      success: true,
      maskedEmail,
      emailDelivered: emailResult.success,
      emailConfigured: emailResult.configured,
      message: emailResult.success
        ? 'Verification code sent to your email.'
        : emailResult.configured
        ? 'Email delivery failed. Please try again.'
        : 'Email provider not configured. Set RESEND_API_KEY in .env.local to enable real OTP delivery.',
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Registration failed';

    if (message === 'EMAIL_EXISTS') {
      return NextResponse.json(
        { success: false, error: 'An account with this email already exists.' },
        { status: 409 }
      );
    }

    console.error('[Register API]', message);
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
