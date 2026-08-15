import { EmergencyService, Incident, SafetyZone, User } from '@/types';

// Default Coordinates centered near a tourist destination (e.g. Connaught Place / India Gate, New Delhi)
export const DEFAULT_MAP_CENTER = {
  lat: 28.6139,
  lng: 77.2090,
  zoom: 14,
};

export const INITIAL_USERS: User[] = [
  {
    id: 'user-tourist-1',
    name: 'Demo Tourist',
    email: 'tourist@safeyatra.gov.in',
    phone: '+91 98765 43210',
    nationality: 'Indian',
    emergencyContact: '+91 98111 22334 (Spouse)',
    role: 'TOURIST',
    safeYatraId: 'SY-2026-8942',
    passportRef: 'IND-9082341-A',
  },
  {
    id: 'user-authority-1',
    name: 'Inspector R. Sharma',
    email: 'authority@safeyatra.gov.in',
    phone: '+91 11 2301 0000',
    nationality: 'Indian',
    emergencyContact: '+91 11 2301 1111',
    role: 'AUTHORITY',
    safeYatraId: 'SY-AUTH-001',
  },
  {
    id: 'user-admin-1',
    name: 'System Admin',
    email: 'admin@safeyatra.gov.in',
    phone: '+91 11 2301 9999',
    nationality: 'Indian',
    emergencyContact: '+91 11 2301 9999',
    role: 'ADMIN',
    safeYatraId: 'SY-ADM-001',
  },
];

export const INITIAL_SAFETY_ZONES: SafetyZone[] = [
  {
    id: 'zone-safe-1',
    name: 'India Gate Cultural Promenade (Safe Zone)',
    type: 'SAFE',
    latitude: 28.6129,
    longitude: 77.2295,
    radius: 700, // meters
    active: true,
    description: 'High-density tourist area under 24/7 CCTV & police patrol.',
    riskScore: 10,
  },
  {
    id: 'zone-warning-1',
    name: 'Old Bazaar Perimeter (Warning Zone)',
    type: 'WARNING',
    latitude: 28.6250,
    longitude: 77.2180,
    radius: 450,
    active: true,
    description: 'Narrow crowded corridors with elevated pickpocket reporting.',
    riskScore: 45,
  },
  {
    id: 'zone-red-1',
    name: 'Restricted Industrial Rail Yards (Red Zone)',
    type: 'RED',
    latitude: 28.6180,
    longitude: 77.2020,
    radius: 500,
    active: true,
    description: 'Unlit, high-risk restricted area with ongoing construction and past safety incidents.',
    riskScore: 90,
  },
];

export const INITIAL_INCIDENTS: Incident[] = [
  {
    id: 'INC-2026-081',
    alertId: 'ALT-901',
    touristId: 'user-tourist-1',
    touristName: 'Demo Tourist',
    touristPhone: '+91 98765 43210',
    emergencyContact: '+91 98111 22334',
    safeYatraId: 'SY-2026-8942',
    location: {
      lat: 28.6180,
      lng: 77.2020,
    },
    zoneName: 'Restricted Industrial Rail Yards (Red Zone)',
    severity: 'CRITICAL',
    status: 'DETECTED',
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(), // 15 mins ago
    updatedTimestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    notes: 'Automated geo-fence breach triggered by GPS tracking.',
  },
  {
    id: 'INC-2026-079',
    alertId: 'ALT-888',
    touristId: 'user-tourist-2',
    touristName: 'Elena Rostova',
    touristPhone: '+91 98989 12345',
    emergencyContact: '+7 900 123 4567',
    safeYatraId: 'SY-2026-4412',
    location: {
      lat: 28.6240,
      lng: 77.2170,
    },
    zoneName: 'Old Bazaar Perimeter',
    severity: 'MEDIUM',
    status: 'RESOLVED',
    timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
    updatedTimestamp: new Date(Date.now() - 90 * 60000).toISOString(),
    responseUnit: 'Patrol Unit 04',
    notes: 'Tourist requested directions back to main safe plaza.',
  },
];

export const EMERGENCY_SERVICES: EmergencyService[] = [
  {
    id: 'es-1',
    name: 'Central Tourism Police Station',
    type: 'POLICE',
    phone: '112',
    latitude: 28.6145,
    longitude: 77.2150,
    address: 'Parliament Street, Connaught Place, New Delhi',
    distanceKm: 0.8,
  },
  {
    id: 'es-2',
    name: 'All India Institute of Medical Sciences (AIIMS Emergency)',
    type: 'HOSPITAL',
    phone: '102',
    latitude: 28.5672,
    longitude: 77.2100,
    address: 'Sri Aurobindo Marg, New Delhi',
    distanceKm: 4.2,
  },
  {
    id: 'es-3',
    name: 'National Tourism Helpline',
    type: 'HELPLINE',
    phone: '1363',
    latitude: 28.6139,
    longitude: 77.2090,
    address: 'Ministry of Tourism, Govt of India',
    distanceKm: 0.2,
  },
  {
    id: 'es-4',
    name: 'Fire Control Headquarters',
    type: 'FIRE',
    phone: '101',
    latitude: 28.6280,
    longitude: 77.2250,
    address: 'Connaught Circus, New Delhi',
    distanceKm: 1.5,
  },
];
