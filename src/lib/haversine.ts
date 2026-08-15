import { SafetyZone, ZoneType } from '@/types';

/**
 * Calculates the great-circle distance between two points on the Earth (in meters)
 * using the Haversine formula.
 */
export function calculateHaversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371e3; // Earth radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c); // Distance in meters
}

export interface ZoneEvaluationResult {
  currentZoneType: ZoneType;
  matchedZone: SafetyZone | null;
  distanceToZoneMeters: number;
}

/**
 * Priority resolution: RED > WARNING > SAFE.
 * Checks all active zones against the current location.
 */
export function evaluateLocationZone(
  lat: number,
  lng: number,
  zones: SafetyZone[]
): ZoneEvaluationResult {
  const activeZones = zones.filter((z) => z.active);

  let redMatch: { zone: SafetyZone; dist: number } | null = null;
  let warningMatch: { zone: SafetyZone; dist: number } | null = null;
  let safeMatch: { zone: SafetyZone; dist: number } | null = null;

  for (const zone of activeZones) {
    const dist = calculateHaversineDistance(lat, lng, zone.latitude, zone.longitude);
    if (dist <= zone.radius) {
      if (zone.type === 'RED') {
        if (!redMatch || dist < redMatch.dist) redMatch = { zone, dist };
      } else if (zone.type === 'WARNING') {
        if (!warningMatch || dist < warningMatch.dist) warningMatch = { zone, dist };
      } else if (zone.type === 'SAFE') {
        if (!safeMatch || dist < safeMatch.dist) safeMatch = { zone, dist };
      }
    }
  }

  // Priority order: RED > WARNING > SAFE
  if (redMatch) {
    return {
      currentZoneType: 'RED',
      matchedZone: redMatch.zone,
      distanceToZoneMeters: redMatch.dist,
    };
  }

  if (warningMatch) {
    return {
      currentZoneType: 'WARNING',
      matchedZone: warningMatch.zone,
      distanceToZoneMeters: warningMatch.dist,
    };
  }

  if (safeMatch) {
    return {
      currentZoneType: 'SAFE',
      matchedZone: safeMatch.zone,
      distanceToZoneMeters: safeMatch.dist,
    };
  }

  // Default outside configured zones is SAFE
  return {
    currentZoneType: 'SAFE',
    matchedZone: null,
    distanceToZoneMeters: 0,
  };
}
