export type UserRole = 'TOURIST' | 'AUTHORITY' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  nationality: string;
  emergencyContact: string;
  role: UserRole;
  safeYatraId: string;
  passportRef?: string;
  profilePhoto?: string;
  emailVerified?: boolean;
  phoneVerified?: boolean;
}

/** User data safe to return in API responses (no password hash) */
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  nationality: string;
  emergencyContact: string;
  role: UserRole;
  safeYatraId: string;
  emailVerified: boolean;
  phoneVerified: boolean;
}

export type OtpPurpose = 'EMAIL_VERIFICATION' | 'LOGIN_VERIFICATION' | 'PASSWORD_RESET';

export interface OtpRecord {
  otpHash: string;
  purpose: OtpPurpose;
  expiresAt: number; // epoch ms
  attempts: number;
  maxAttempts: number;
  verified: boolean;
  createdAt: number;
}

export interface DigitalID {
  id: string;
  userId: string;
  safeYatraId: string;
  touristName: string;
  nationality: string;
  emergencyContact: string;
  verificationStatus: 'VERIFIED' | 'PENDING' | 'REVOKED';
  recordHash: string;
  txHash: string;
  blockNumber: number;
  createdAt: string;
  network: string;
}

export type ZoneType = 'SAFE' | 'WARNING' | 'RED';

export interface SafetyZone {
  id: string;
  name: string;
  type: ZoneType;
  latitude: number;
  longitude: number;
  radius: number; // in meters
  active: boolean;
  description: string;
  riskScore: number;
  reason?: string; // Explicit safety reason (e.g., 24x7 Tourist Patrol, High Scam Rate, Unlit Docks)
  city?: string; // 'Mumbai' | 'Indore' | etc.
}

export interface TouristReview {
  id: string;
  author: string;
  date: string;
  location: string;
  lat: number;
  lng: number;
  rating: number;
  comment: string;
  safetyTag: 'SAFE' | 'CAUTION' | 'HAZARD';
}

export interface AlertRecord {
  id: string;
  userId: string;
  touristName: string;
  zoneId?: string;
  zoneName?: string;
  type: 'GEO_FENCE_RED' | 'GEO_FENCE_WARNING' | 'SOS_MANUAL';
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  location: {
    lat: number;
    lng: number;
  };
  timestamp: string;
  status: 'ACTIVE' | 'MUTED' | 'RESOLVED';
}

export type IncidentStatus = 'DETECTED' | 'ALERTED' | 'RESPONDING' | 'RESOLVED';

export interface Incident {
  id: string;
  alertId?: string;
  touristId: string;
  touristName: string;
  touristPhone: string;
  emergencyContact: string;
  safeYatraId: string;
  location: {
    lat: number;
    lng: number;
  };
  zoneName: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  status: IncidentStatus;
  timestamp: string;
  updatedTimestamp: string;
  responseUnit?: string;
  notes?: string;
}

export interface RiskAssessment {
  score: number; // 0 - 100
  level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  factors: string[];
  explanation: string;
  timestamp: string;
}

export interface EmergencyService {
  id: string;
  name: string;
  type: 'POLICE' | 'HOSPITAL' | 'FIRE' | 'HELPLINE';
  phone: string;
  latitude: number;
  longitude: number;
  address: string;
  distanceKm?: number;
}

export type GpsStatus = 'LIVE' | 'STALE' | 'OFF' | 'PERMISSION_DENIED' | 'UNAVAILABLE';
export type LocationMode = 'REAL_GPS' | 'DEMO_SIMULATION';

export interface LocationTelemetry {
  lat: number;
  lng: number;
  accuracy: number; // in meters
  timestamp: number; // epoch ms
  address?: string;
}

export interface LiveTouristTelemetry {
  userId: string;
  touristName: string;
  safeYatraId: string;
  phone: string;
  emergencyContact: string;
  location: LocationTelemetry;
  currentZoneType: ZoneType;
  zoneName?: string;
  riskScore: number;
  isLive: boolean; // updated within last 30s
  lastUpdatedText: string;
}

export type TripStatus = 'UPCOMING' | 'ACTIVE' | 'COMPLETED';

export interface Trip {
  id: string;
  touristId: string;
  destination: string;
  startDate: string;
  endDate: string;
  durationDays: number;
  travelersCount: number;
  status: TripStatus;
  interests?: string[];
  tripPassCode: string;
  riskStatus: 'LOW' | 'MEDIUM' | 'HIGH';
  qrCodeUrl?: string;
}

export interface PlaceRecommendation {
  id: string;
  name: string;
  category: 'HERITAGE' | 'FOOD' | 'CULTURE' | 'NATURE' | 'SHOPPING';
  rating: number;
  description: string;
  safetyRating?: 'VERY_SAFE' | 'SAFE' | 'CAUTION_ADVISED';
  safetyStatus?: string;
  zoneType: ZoneType;
  bestTimeToVisit: string;
  crowdDensity: 'LOW' | 'MODERATE' | 'HIGH';
  lat?: number;
  lng?: number;
}

export interface RestaurantRecommendation {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  address: string;
  hygieneScore: number; // e.g. 96/100
  safetyStatus: string;
  popularDishes: string[];
}

export interface ItineraryActivity {
  time: string;
  title: string;
  location: string;
  safetyNote?: string;
  category: string;
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  activities: ItineraryActivity[];
}

export interface AuthorityBroadcast {
  id: string;
  title: string;
  message: string;
  region: string;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  timestamp: string;
  sender: string;
  active: boolean;
}


