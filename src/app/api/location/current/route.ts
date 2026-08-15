import { NextRequest, NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, verifyToken } from '@/lib/jwt';
import { getUserTelemetry } from '@/lib/locationStore';

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
    let userId = 'user-tourist-1';

    if (token) {
      const payload = verifyToken(token);
      if (payload) {
        userId = payload.userId;
      }
    }

    const telemetry = getUserTelemetry(userId);

    if (!telemetry) {
      return NextResponse.json({
        success: true,
        telemetry: null,
        message: 'No active location telemetry recorded yet.',
      });
    }

    return NextResponse.json({
      success: true,
      telemetry,
    });
  } catch (err: unknown) {
    console.error('[Current Location API Error]', err);
    return NextResponse.json(
      { success: false, error: 'Failed to retrieve location.' },
      { status: 500 }
    );
  }
}
