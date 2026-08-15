import { NextRequest, NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, verifyToken } from '@/lib/jwt';
import { updateServerTelemetry } from '@/lib/locationStore';
import { INITIAL_SAFETY_ZONES } from '@/lib/initialData';
import { evaluateLocationZone } from '@/lib/haversine';
import { calculateAIRiskAssessment } from '@/lib/aiRiskEngine';

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
    let userId = 'user-tourist-1'; // Default fallback for demo mode

    if (token) {
      const payload = verifyToken(token);
      if (payload) {
        userId = payload.userId;
      }
    }

    const body = await request.json();
    const { latitude, longitude, accuracy, timestamp } = body;

    if (
      typeof latitude !== 'number' ||
      typeof longitude !== 'number' ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      return NextResponse.json(
        { success: false, error: 'Invalid latitude or longitude coordinates.' },
        { status: 400 }
      );
    }

    const validAccuracy = typeof accuracy === 'number' && accuracy >= 0 ? accuracy : 15;
    const validTimestamp = typeof timestamp === 'number' ? timestamp : Date.now();

    // Perform server-side geofencing evaluation
    const zoneEval = evaluateLocationZone(latitude, longitude, INITIAL_SAFETY_ZONES);
    const aiRisk = calculateAIRiskAssessment({
      zoneType: zoneEval.currentZoneType,
      zoneName: zoneEval.matchedZone?.name,
    });

    // Update server location store
    const updatedTelemetry = updateServerTelemetry({
      userId,
      latitude,
      longitude,
      accuracy: Math.round(validAccuracy),
      timestamp: validTimestamp,
      currentZoneType: zoneEval.currentZoneType,
      zoneName: zoneEval.matchedZone?.name,
      riskScore: aiRisk.score,
    });

    return NextResponse.json({
      success: true,
      telemetry: updatedTelemetry,
      zoneType: zoneEval.currentZoneType,
      zoneName: zoneEval.matchedZone?.name,
      riskScore: aiRisk.score,
    });
  } catch (err: unknown) {
    console.error('[Location API Error]', err);
    return NextResponse.json(
      { success: false, error: 'Location sync failed.' },
      { status: 500 }
    );
  }
}
