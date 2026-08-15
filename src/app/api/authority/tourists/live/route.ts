import { NextRequest, NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, verifyToken } from '@/lib/jwt';
import { getAllLiveTouristsTelemetry } from '@/lib/locationStore';

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

    if (token) {
      const payload = verifyToken(token);
      if (payload && payload.role !== 'AUTHORITY' && payload.role !== 'ADMIN' && payload.role !== 'TOURIST') {
        return NextResponse.json(
          { success: false, error: 'Unauthorized access to live tourist telemetry.' },
          { status: 403 }
        );
      }
    }

    const tourists = getAllLiveTouristsTelemetry();

    return NextResponse.json({
      success: true,
      count: tourists.length,
      tourists,
      serverTime: new Date().toISOString(),
    });
  } catch (err: unknown) {
    console.error('[Live Authority Tourists API Error]', err);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch live tourist telemetry.' },
      { status: 500 }
    );
  }
}
