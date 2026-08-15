/**
 * SAFE YATRA — Server-Side Telemetry Store
 * Stores latest GPS telemetry and active zone state per user.
 * Clean abstraction swappable to MongoDB / Redis.
 */

import { LiveTouristTelemetry, LocationTelemetry, ZoneType } from '@/types';
import { findUserById } from '@/lib/authStore';

export interface StoredTelemetryInput {
  userId: string;
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
  currentZoneType: ZoneType;
  zoneName?: string;
  riskScore: number;
}

// Module-level singleton store: userId -> telemetry
const telemetryStore = new Map<string, LiveTouristTelemetry>();

export function updateServerTelemetry(input: StoredTelemetryInput): LiveTouristTelemetry {
  const user = findUserById(input.userId);

  const telemetry: LiveTouristTelemetry = {
    userId: input.userId,
    touristName: user?.name || 'Demo Tourist',
    safeYatraId: user?.safeYatraId || 'SY-2026-8942',
    phone: user?.phone || '+91 98765 43210',
    emergencyContact: user?.emergencyContact || '+91 98111 22334',
    location: {
      lat: input.latitude,
      lng: input.longitude,
      accuracy: input.accuracy,
      timestamp: input.timestamp,
    },
    currentZoneType: input.currentZoneType,
    zoneName: input.zoneName,
    riskScore: input.riskScore,
    isLive: true,
    lastUpdatedText: 'Just now',
  };

  telemetryStore.set(input.userId, telemetry);
  return telemetry;
}

export function getUserTelemetry(userId: string): LiveTouristTelemetry | undefined {
  return telemetryStore.get(userId);
}

export function getAllLiveTouristsTelemetry(): LiveTouristTelemetry[] {
  const list: LiveTouristTelemetry[] = [];
  const now = Date.now();

  for (const item of telemetryStore.values()) {
    const elapsedSec = Math.floor((now - item.location.timestamp) / 1000);
    const isLive = elapsedSec < 30; // updated in last 30s

    let lastUpdatedText = `${elapsedSec}s ago`;
    if (elapsedSec < 3) lastUpdatedText = 'Just now';
    else if (elapsedSec > 60) lastUpdatedText = `${Math.floor(elapsedSec / 60)}m ago`;

    list.push({
      ...item,
      isLive,
      lastUpdatedText,
    });
  }

  // If store is empty, provide default demo tourist entry for authority dashboard
  if (list.length === 0) {
    const demoUser = findUserById('user-tourist-1');
    return [
      {
        userId: 'user-tourist-1',
        touristName: demoUser?.name || 'Demo Tourist',
        safeYatraId: demoUser?.safeYatraId || 'SY-2026-8942',
        phone: demoUser?.phone || '+91 98765 43210',
        emergencyContact: demoUser?.emergencyContact || '+91 98111 22334',
        location: {
          lat: 28.6139,
          lng: 77.2090,
          accuracy: 12,
          timestamp: Date.now(),
        },
        currentZoneType: 'SAFE',
        zoneName: 'India Gate Cultural Promenade (Safe Zone)',
        riskScore: 10,
        isLive: true,
        lastUpdatedText: 'Just now',
      },
    ];
  }

  return list;
}
