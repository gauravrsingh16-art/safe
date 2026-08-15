'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import {
  AlertRecord,
  DigitalID,
  GpsStatus,
  Incident,
  IncidentStatus,
  LocationMode,
  RiskAssessment,
  SafetyZone,
  User,
  UserRole,
  ZoneType,
} from '@/types';
import { DEFAULT_MAP_CENTER, INITIAL_INCIDENTS, INITIAL_SAFETY_ZONES, INITIAL_USERS } from '@/lib/initialData';
import { calculateHaversineDistance, evaluateLocationZone } from '@/lib/haversine';
import { audioSiren } from '@/lib/audioSiren';
import { BlockchainService } from '@/lib/blockchain';
import { calculateAIRiskAssessment } from '@/lib/aiRiskEngine';

interface SafetyContextType {
  currentUser: User;
  setCurrentUser: (user: User) => void;
  switchRole: (role: UserRole) => void;
  digitalId: DigitalID;
  touristLocation: { lat: number; lng: number };
  setTouristLocation: (loc: { lat: number; lng: number }) => void;
  gpsAccuracy: number; // in meters
  lastUpdatedTimestamp: number;
  gpsStatus: GpsStatus;
  isMonitoringActive: boolean;
  setIsMonitoringActive: (active: boolean) => void;
  isFollowingUser: boolean;
  setIsFollowingUser: (follow: boolean) => void;
  locationMode: LocationMode;
  setLocationMode: (mode: LocationMode) => void;
  safetyZones: SafetyZone[];
  setSafetyZones: React.Dispatch<React.SetStateAction<SafetyZone[]>>;
  currentZoneType: ZoneType;
  matchedZone: SafetyZone | null;
  alerts: AlertRecord[];
  incidents: Incident[];
  activeIncident: Incident | null;
  riskAssessment: RiskAssessment;
  isRedAlertModalOpen: boolean;
  setIsRedAlertModalOpen: (open: boolean) => void;
  isAudioMuted: boolean;
  setIsAudioMuted: (muted: boolean) => void;
  isAudioUnlocked: boolean;
  unlockAudio: () => Promise<boolean>;
  isOfflineMode: boolean;
  // Simulation & Action Triggers
  triggerRedZoneSimulation: () => void;
  triggerWarningZoneSimulation: () => void;
  triggerSafeZoneSimulation: () => void;
  createRedZoneAtCurrentLocation: () => void;
  triggerSOS: () => void;
  respondToIncident: (incidentId: string) => void;
  resolveIncident: (incidentId: string) => void;
  resetDemoState: () => void;
  requestLiveLocationPermission: () => void;
  // Zone CRUD
  addZone: (zone: Omit<SafetyZone, 'id'>) => void;
  updateZone: (zone: SafetyZone) => void;
  deleteZone: (id: string) => void;
  toggleZoneActive: (id: string) => void;
  notificationMessage: string | null;
  clearNotificationMessage: () => void;
}

const SafetyContext = createContext<SafetyContextType | undefined>(undefined);

export const SafetyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS[0]);
  const [digitalId, setDigitalId] = useState<DigitalID>(() =>
    BlockchainService.createDigitalID(INITIAL_USERS[0])
  );

  const [touristLocation, setTouristLocation] = useState<{ lat: number; lng: number }>({
    lat: DEFAULT_MAP_CENTER.lat,
    lng: DEFAULT_MAP_CENTER.lng,
  });

  const [gpsAccuracy, setGpsAccuracy] = useState<number>(12); // meters
  const [lastUpdatedTimestamp, setLastUpdatedTimestamp] = useState<number>(Date.now());
  const [gpsStatus, setGpsStatus] = useState<GpsStatus>('OFF');
  const [isMonitoringActive, setIsMonitoringActive] = useState<boolean>(true);
  const [isFollowingUser, setIsFollowingUser] = useState<boolean>(true);
  const [locationMode, setLocationMode] = useState<LocationMode>('REAL_GPS');

  const [safetyZones, setSafetyZones] = useState<SafetyZone[]>(INITIAL_SAFETY_ZONES);
  const [currentZoneType, setCurrentZoneType] = useState<ZoneType>('SAFE');
  const [matchedZone, setMatchedZone] = useState<SafetyZone | null>(null);

  const [alerts, setAlerts] = useState<AlertRecord[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);
  const [activeIncident, setActiveIncident] = useState<Incident | null>(INITIAL_INCIDENTS[0]);

  const [riskAssessment, setRiskAssessment] = useState<RiskAssessment>(() =>
    calculateAIRiskAssessment({ zoneType: 'SAFE' })
  );

  const [isRedAlertModalOpen, setIsRedAlertModalOpen] = useState<boolean>(false);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(false);
  const [isAudioUnlocked, setIsAudioUnlocked] = useState<boolean>(false);
  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(false);
  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

  // Refs for state machine & debounced API sync
  const watchIdRef = useRef<number | null>(null);
  const prevZoneTypeRef = useRef<ZoneType>('SAFE');
  const lastSyncedLocRef = useRef<{ lat: number; lng: number; timestamp: number }>({
    lat: DEFAULT_MAP_CENTER.lat,
    lng: DEFAULT_MAP_CENTER.lng,
    timestamp: 0,
  });

  // Monitor network offline status
  useEffect(() => {
    const handleOnline = () => setIsOfflineMode(false);
    const handleOffline = () => setIsOfflineMode(true);

    if (typeof window !== 'undefined') {
      setIsOfflineMode(!navigator.onLine);
      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);
    }
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Update Digital ID if user changes
  useEffect(() => {
    setDigitalId(BlockchainService.createDigitalID(currentUser));
  }, [currentUser]);

  // Request browser notification permission
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'default') {
        Notification.requestPermission().catch(() => {});
      }
    }
  }, []);

  const unlockAudio = async () => {
    const success = await audioSiren.unlockAudio();
    setIsAudioUnlocked(success);
    return success;
  };

  const switchRole = (role: UserRole) => {
    const targetUser = users.find((u) => u.role === role) || {
      ...currentUser,
      role,
    };
    setCurrentUser(targetUser);
  };

  const clearNotificationMessage = () => setNotificationMessage(null);

  // Throttled server sync routine
  const syncLocationToBackend = useCallback(
    async (lat: number, lng: number, accuracy: number, timestamp: number) => {
      const now = Date.now();
      const lastSynced = lastSyncedLocRef.current;
      const movedMeters = calculateHaversineDistance(lat, lng, lastSynced.lat, lastSynced.lng);
      const timeElapsedSec = (now - lastSynced.timestamp) / 1000;

      // Sync condition: moved > 10m OR > 10s elapsed OR initial sync
      if (movedMeters > 10 || timeElapsedSec > 10 || lastSynced.timestamp === 0) {
        lastSyncedLocRef.current = { lat, lng, timestamp: now };
        try {
          await fetch('/api/location', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ latitude: lat, longitude: lng, accuracy, timestamp }),
          });
        } catch {
          // Ignore network errors — state persists locally
        }
      }
    },
    []
  );

  // Core Geo-Fence Location Evaluator with Edge-Triggered Alarm State Machine
  const processLocationUpdate = useCallback(
    (lat: number, lng: number, accuracyMeters: number = 12, timestampMs: number = Date.now()) => {
      setTouristLocation({ lat, lng });
      setGpsAccuracy(accuracyMeters);
      setLastUpdatedTimestamp(timestampMs);

      // Evaluate Haversine zones
      const result = evaluateLocationZone(lat, lng, safetyZones);
      const prevZone = prevZoneTypeRef.current;
      const newZone = result.currentZoneType;

      setCurrentZoneType(newZone);
      setMatchedZone(result.matchedZone);

      // Evaluate AI Risk
      const hasSos = incidents.some(
        (inc) => inc.touristId === currentUser.id && inc.severity === 'CRITICAL' && inc.status !== 'RESOLVED'
      );
      const newRisk = calculateAIRiskAssessment({
        zoneType: newZone,
        zoneName: result.matchedZone?.name,
        hasActiveSOS: hasSos,
        recentAlertCount: alerts.length,
      });
      setRiskAssessment(newRisk);

      // EDGE-TRIGGERED ALARM STATE MACHINE
      // Rule: Trigger critical sirens and modals strictly on transition into RED
      if (newZone === 'RED') {
        if (prevZone !== 'RED') {
          // Transition Outside -> RED
          setIsRedAlertModalOpen(true);
          if (!isAudioMuted) {
            audioSiren.startSiren();
          }

          if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
            navigator.vibrate([300, 100, 300, 100, 500]);
          }

          if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
            new Notification('🚨 SAFE YATRA — RED ZONE ALERT', {
              body: `DANGER: You have entered ${result.matchedZone?.name || 'a high-risk red zone'}. Please evacuate immediately!`,
              icon: '/favicon.ico',
            });
          }

          // Auto-create Alert & Incident
          const alertId = `ALT-${Date.now().toString().slice(-4)}`;
          const newAlert: AlertRecord = {
            id: alertId,
            userId: currentUser.id,
            touristName: currentUser.name,
            zoneId: result.matchedZone?.id,
            zoneName: result.matchedZone?.name || 'Red Safety Zone',
            type: 'GEO_FENCE_RED',
            severity: 'CRITICAL',
            location: { lat, lng },
            timestamp: new Date().toISOString(),
            status: 'ACTIVE',
          };
          setAlerts((prev) => [newAlert, ...prev]);

          const newIncidentId = `INC-2026-${Math.floor(100 + Math.random() * 900)}`;
          const newIncident: Incident = {
            id: newIncidentId,
            alertId,
            touristId: currentUser.id,
            touristName: currentUser.name,
            touristPhone: currentUser.phone,
            emergencyContact: currentUser.emergencyContact,
            safeYatraId: currentUser.safeYatraId,
            location: { lat, lng },
            zoneName: result.matchedZone?.name || 'Red Safety Zone',
            severity: 'CRITICAL',
            status: 'DETECTED',
            timestamp: new Date().toISOString(),
            updatedTimestamp: new Date().toISOString(),
            notes: 'Automated geo-fence red zone breach detected via live GPS telemetry.',
          };
          setIncidents((prev) => [newIncident, ...prev]);
          setActiveIncident(newIncident);
        }
        // If remaining RED -> RED: do NOT re-trigger sirens or duplicate modals!
      } else if (newZone === 'WARNING') {
        if (prevZone === 'RED') {
          audioSiren.stopSiren();
          setIsRedAlertModalOpen(false);
        }
        if (prevZone !== 'WARNING') {
          audioSiren.playWarningBeep();
        }
      } else {
        // SAFE zone
        if (prevZone === 'RED') {
          audioSiren.stopSiren();
          setIsRedAlertModalOpen(false);
          setNotificationMessage('🟢 SAFETY STATUS RESTORED: You have safely exited the dangerous zone.');
        }
      }

      prevZoneTypeRef.current = newZone;

      // Sync backend
      syncLocationToBackend(lat, lng, accuracyMeters, timestampMs);
    },
    [currentUser, safetyZones, isAudioMuted, alerts.length, incidents, syncLocationToBackend]
  );

  // Browser navigator.geolocation.watchPosition Watcher
  const startLocationWatcher = useCallback(() => {
    if (typeof window === 'undefined' || !('geolocation' in navigator)) {
      setGpsStatus('UNAVAILABLE');
      return;
    }

    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }

    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 5000,
    };

    const id = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        setGpsStatus('LIVE');
        setLocationMode('REAL_GPS');
        processLocationUpdate(latitude, longitude, accuracy, pos.timestamp || Date.now());
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setGpsStatus('PERMISSION_DENIED');
        } else {
          setGpsStatus('UNAVAILABLE');
        }
      },
      options
    );

    watchIdRef.current = id;
  }, [processLocationUpdate]);

  const stopLocationWatcher = useCallback(() => {
    if (typeof window !== 'undefined' && watchIdRef.current !== null && 'geolocation' in navigator) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setGpsStatus('OFF');
  }, []);

  // Control location watcher based on isMonitoringActive
  useEffect(() => {
    if (isMonitoringActive) {
      startLocationWatcher();
    } else {
      stopLocationWatcher();
    }

    return () => {
      stopLocationWatcher();
    };
  }, [isMonitoringActive, startLocationWatcher, stopLocationWatcher]);

  const requestLiveLocationPermission = () => {
    setIsMonitoringActive(true);
    startLocationWatcher();
  };

  // SIH DEMO FEATURE: "Create Red Zone Around My Current Location"
  const createRedZoneAtCurrentLocation = () => {
    const customRedZone: SafetyZone = {
      id: `zone-demo-red-${Date.now().toString().slice(-4)}`,
      name: 'DEMO RED ZONE (Created at Current GPS)',
      type: 'RED',
      latitude: touristLocation.lat,
      longitude: touristLocation.lng,
      radius: 100, // 100 meters
      active: true,
      description: 'Temporary red zone centered at user real GPS coordinates for judge demonstration.',
      riskScore: 95,
    };

    setSafetyZones((prev) => [customRedZone, ...prev]);
    setLocationMode('REAL_GPS');
    setNotificationMessage('🚨 DEMO RED ZONE CREATED at your exact GPS location (100m radius). Re-evaluating...');

    // Re-run evaluation immediately with current location
    processLocationUpdate(touristLocation.lat, touristLocation.lng, gpsAccuracy, Date.now());
  };

  // Demo Preset Handlers
  const triggerRedZoneSimulation = () => {
    setLocationMode('DEMO_SIMULATION');
    const redZone = safetyZones.find((z) => z.type === 'RED') || INITIAL_SAFETY_ZONES[2];
    processLocationUpdate(redZone.latitude, redZone.longitude, 10, Date.now());
  };

  const triggerWarningZoneSimulation = () => {
    setLocationMode('DEMO_SIMULATION');
    const warningZone = safetyZones.find((z) => z.type === 'WARNING') || INITIAL_SAFETY_ZONES[1];
    processLocationUpdate(warningZone.latitude, warningZone.longitude, 10, Date.now());
  };

  const triggerSafeZoneSimulation = () => {
    setLocationMode('DEMO_SIMULATION');
    const safeZone = safetyZones.find((z) => z.type === 'SAFE') || INITIAL_SAFETY_ZONES[0];
    processLocationUpdate(safeZone.latitude, safeZone.longitude, 10, Date.now());
  };

  const triggerSOS = () => {
    const sosAlertId = `SOS-${Date.now().toString().slice(-4)}`;
    const newAlert: AlertRecord = {
      id: sosAlertId,
      userId: currentUser.id,
      touristName: currentUser.name,
      type: 'SOS_MANUAL',
      severity: 'CRITICAL',
      location: touristLocation,
      timestamp: new Date().toISOString(),
      status: 'ACTIVE',
    };
    setAlerts((prev) => [newAlert, ...prev]);

    const sosIncidentId = `INC-SOS-${Math.floor(100 + Math.random() * 900)}`;
    const sosIncident: Incident = {
      id: sosIncidentId,
      alertId: sosAlertId,
      touristId: currentUser.id,
      touristName: currentUser.name,
      touristPhone: currentUser.phone,
      emergencyContact: currentUser.emergencyContact,
      safeYatraId: currentUser.safeYatraId,
      location: touristLocation,
      zoneName: matchedZone?.name || 'Current GPS Telemetry',
      severity: 'CRITICAL',
      status: 'ALERTED',
      timestamp: new Date().toISOString(),
      updatedTimestamp: new Date().toISOString(),
      notes: 'MANUAL DISTRESS SOS SIGNAL ACTIVATED BY TOURIST.',
    };

    setIncidents((prev) => [sosIncident, ...prev]);
    setActiveIncident(sosIncident);
    setNotificationMessage('🚨 SOS DISTRESS ALERT SENT TO ALL NEARBY POLICE & TOURISM AUTHORITIES.');

    if (!isAudioMuted) {
      audioSiren.startSiren();
    }
    setIsRedAlertModalOpen(true);
  };

  const respondToIncident = (incidentId: string) => {
    setIncidents((prev) =>
      prev.map((inc) =>
        inc.id === incidentId
          ? {
              ...inc,
              status: 'RESPONDING' as IncidentStatus,
              responseUnit: 'Rapid Response Unit 01 (En Route)',
              updatedTimestamp: new Date().toISOString(),
            }
          : inc
      )
    );
    if (activeIncident?.id === incidentId) {
      setActiveIncident((prev) =>
        prev
          ? {
              ...prev,
              status: 'RESPONDING',
              responseUnit: 'Rapid Response Unit 01 (En Route)',
              updatedTimestamp: new Date().toISOString(),
            }
          : null
      );
    }
    setNotificationMessage('👮 Rapid Response Unit dispatched! Tourist location locked on telemetry.');
  };

  const resolveIncident = (incidentId: string) => {
    audioSiren.stopSiren();
    setIsRedAlertModalOpen(false);

    setIncidents((prev) =>
      prev.map((inc) =>
        inc.id === incidentId
          ? {
              ...inc,
              status: 'RESOLVED' as IncidentStatus,
              updatedTimestamp: new Date().toISOString(),
            }
          : inc
      )
    );

    if (activeIncident?.id === incidentId) {
      setActiveIncident((prev) =>
        prev ? { ...prev, status: 'RESOLVED', updatedTimestamp: new Date().toISOString() } : null
      );
    }

    setNotificationMessage('✅ INCIDENT RESOLVED: Emergency response team confirmed tourist safety.');
  };

  const resetDemoState = () => {
    audioSiren.stopSiren();
    setIsRedAlertModalOpen(false);
    setLocationMode('REAL_GPS');
    setTouristLocation({ lat: DEFAULT_MAP_CENTER.lat, lng: DEFAULT_MAP_CENTER.lng });
    setSafetyZones(INITIAL_SAFETY_ZONES);
    setCurrentZoneType('SAFE');
    setMatchedZone(INITIAL_SAFETY_ZONES[0]);
    setAlerts([]);
    setIncidents(INITIAL_INCIDENTS);
    setActiveIncident(INITIAL_INCIDENTS[0]);
    setNotificationMessage('Demo state restored to baseline default.');
  };

  // Zone CRUD Methods
  const addZone = (newZone: Omit<SafetyZone, 'id'>) => {
    const id = `zone-custom-${Date.now().toString().slice(-4)}`;
    setSafetyZones((prev) => [...prev, { ...newZone, id }]);
  };

  const updateZone = (updatedZone: SafetyZone) => {
    setSafetyZones((prev) => prev.map((z) => (z.id === updatedZone.id ? updatedZone : z)));
  };

  const deleteZone = (id: string) => {
    setSafetyZones((prev) => prev.filter((z) => z.id !== id));
  };

  const toggleZoneActive = (id: string) => {
    setSafetyZones((prev) =>
      prev.map((z) => (z.id === id ? { ...z, active: !z.active } : z))
    );
  };

  return (
    <SafetyContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        switchRole,
        digitalId,
        touristLocation,
        setTouristLocation,
        gpsAccuracy,
        lastUpdatedTimestamp,
        gpsStatus,
        isMonitoringActive,
        setIsMonitoringActive,
        isFollowingUser,
        setIsFollowingUser,
        locationMode,
        setLocationMode,
        safetyZones,
        setSafetyZones,
        currentZoneType,
        matchedZone,
        alerts,
        incidents,
        activeIncident,
        riskAssessment,
        isRedAlertModalOpen,
        setIsRedAlertModalOpen,
        isAudioMuted,
        setIsAudioMuted,
        isAudioUnlocked,
        unlockAudio,
        isOfflineMode,
        triggerRedZoneSimulation,
        triggerWarningZoneSimulation,
        triggerSafeZoneSimulation,
        createRedZoneAtCurrentLocation,
        triggerSOS,
        respondToIncident,
        resolveIncident,
        resetDemoState,
        requestLiveLocationPermission,
        addZone,
        updateZone,
        deleteZone,
        toggleZoneActive,
        notificationMessage,
        clearNotificationMessage,
      }}
    >
      {children}
    </SafetyContext.Provider>
  );
};

export const useSafety = (): SafetyContextType => {
  const context = useContext(SafetyContext);
  if (!context) {
    throw new Error('useSafety must be used within a SafetyProvider');
  }
  return context;
};
