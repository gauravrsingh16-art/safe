/**
 * SAFE YATRA — Transactional Email Service (Resend)
 *
 * Sends real OTP verification emails.
 * If RESEND_API_KEY is not configured, returns a clear error — never fakes delivery.
 */

import { Resend } from 'resend';

interface EmailResult {
  success: boolean;
  error?: string;
  configured: boolean;
}

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === 're_xxxxxxxxxxxx' || apiKey.trim() === '') {
    return null;
  }
  return new Resend(apiKey);
}

function getFromAddress(): string {
  return process.env.EMAIL_FROM || 'Safe Yatra <onboarding@resend.dev>';
}

export async function sendVerificationEmail(email: string, otp: string): Promise<EmailResult> {
  const resend = getResendClient();

  if (!resend) {
    console.warn(
      '[Safe Yatra Email] RESEND_API_KEY is not configured. Set it in .env.local to enable real OTP delivery.'
    );
    return {
      success: false,
      configured: false,
      error: 'Email provider not configured. Set RESEND_API_KEY in .env.local',
    };
  }

  try {
    const { error } = await resend.emails.send({
      from: getFromAddress(),
      to: [email],
      subject: 'SAFE YATRA — Verify Your Email',
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 20px;">
          <div style="text-align: center; margin-bottom: 32px;">
            <div style="display: inline-block; background: linear-gradient(135deg, #10b981, #3b82f6); padding: 12px 16px; border-radius: 16px;">
              <span style="color: white; font-weight: 800; font-size: 20px; letter-spacing: 1px;">🛡️ SAFE YATRA</span>
            </div>
          </div>

          <h2 style="color: #1e293b; font-size: 22px; font-weight: 700; margin-bottom: 8px;">Verify Your Email</h2>
          <p style="color: #64748b; font-size: 14px; line-height: 1.6; margin-bottom: 24px;">
            Use the verification code below to complete your Safe Yatra registration. This code expires in <strong>5 minutes</strong>.
          </p>

          <div style="background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 16px; padding: 24px; text-align: center; margin-bottom: 24px;">
            <div style="font-size: 36px; font-weight: 800; letter-spacing: 12px; color: #0f172a; font-family: 'Courier New', monospace;">
              ${otp}
            </div>
          </div>

          <p style="color: #94a3b8; font-size: 12px; line-height: 1.5;">
            If you didn't request this code, please ignore this email. Never share your OTP with anyone.<br/>
            — Safe Yatra Security Team (SIH 2026 • PS86)
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('[Safe Yatra Email] Send failed:', error);
      return { success: false, configured: true, error: error.message };
    }

    return { success: true, configured: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown email delivery error';
    console.error('[Safe Yatra Email] Exception:', message);
    return { success: false, configured: true, error: message };
  }
}

export async function sendPasswordResetEmail(email: string, otp: string): Promise<EmailResult> {
  const resend = getResendClient();

  if (!resend) {
    console.warn(
      '[Safe Yatra Email] RESEND_API_KEY is not configured. Set it in .env.local to enable password reset emails.'
    );
    return {
      success: false,
      configured: false,
      error: 'Email provider not configured. Set RESEND_API_KEY in .env.local',
    };
  }

  try {
    const { error } = await resend.emails.send({
      from: getFromAddress(),
      to: [email],
      subject: 'SAFE YATRA — Password Reset Code',
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 20px;">
          <div style="text-align: center; margin-bottom: 32px;">
            <div style="display: inline-block; background: linear-gradient(135deg, #10b981, #3b82f6); padding: 12px 16px; border-radius: 16px;">
              <span style="color: white; font-weight: 800; font-size: 20px; letter-spacing: 1px;">🛡️ SAFE YATRA</span>
            </div>
          </div>

          <h2 style="color: #1e293b; font-size: 22px; font-weight: 700; margin-bottom: 8px;">Reset Your Password</h2>
          <p style="color: #64748b; font-size: 14px; line-height: 1.6; margin-bottom: 24px;">
            Use the code below to reset your Safe Yatra account password. This code expires in <strong>5 minutes</strong>.
          </p>

          <div style="background: #fef2f2; border: 2px solid #fecaca; border-radius: 16px; padding: 24px; text-align: center; margin-bottom: 24px;">
            <div style="font-size: 36px; font-weight: 800; letter-spacing: 12px; color: #991b1b; font-family: 'Courier New', monospace;">
              ${otp}
            </div>
          </div>

          <p style="color: #94a3b8; font-size: 12px; line-height: 1.5;">
            If you didn't request a password reset, your account is safe — you can ignore this email.<br/>
            — Safe Yatra Security Team (SIH 2026 • PS86)
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('[Safe Yatra Email] Password reset send failed:', error);
      return { success: false, configured: true, error: error.message };
    }

    return { success: true, configured: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown email delivery error';
    console.error('[Safe Yatra Email] Exception:', message);
    return { success: false, configured: true, error: message };
  }
}
