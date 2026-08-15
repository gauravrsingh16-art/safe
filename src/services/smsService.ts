/**
 * SAFE YATRA — SMS OTP Service Abstraction
 *
 * Designed for Twilio/MSG91/AWS SNS integration.
 * If no SMS provider is configured, returns configured: false — never fakes delivery.
 */

interface SmsResult {
  success: boolean;
  configured: boolean;
  error?: string;
}

export async function sendSmsOtp(phone: string, otp: string): Promise<SmsResult> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_PHONE_NUMBER;

  if (!accountSid || !authToken || !fromNumber) {
    return {
      success: false,
      configured: false,
      error: 'SMS provider not configured. Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_PHONE_NUMBER in .env.local',
    };
  }

  // When Twilio credentials are present, send real SMS:
  try {
    const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
    const body = new URLSearchParams({
      To: phone,
      From: fromNumber,
      Body: `SAFE YATRA verification code: ${otp}. Valid for 5 minutes.`,
    });

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': 'Basic ' + Buffer.from(`${accountSid}:${authToken}`).toString('base64'),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      return { success: false, configured: true, error: errData.message || `SMS send failed (${response.status})` };
    }

    return { success: true, configured: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown SMS delivery error';
    return { success: false, configured: true, error: message };
  }
}

export function isSmsConfigured(): boolean {
  return !!(process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_PHONE_NUMBER);
}
