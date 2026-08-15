'use client';

import React from 'react';
import { useSafety } from '@/context/SafetyContext';
import { MapComponent } from '@/components/MapComponent';
import {
  Locate,
  Crosshair,
  Power,
  ShieldAlert,
  PhoneCall,
  Compass,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

export default function LiveMapPage() {
  const {
    touristLocation,
    gpsAccuracy,
    lastUpdatedTimestamp,
    gpsStatus,
    isMonitoringActive,
    setIsMonitoringActive,
    isFollowingUser,
    setIsFollowingUser,
    locationMode,
    currentZoneType,
    matchedZone,
    safetyZones,
    triggerSOS,
    createRedZoneAtCurrentLocation,
    requestLiveLocationPermission,
  } = useSafety();

  const secondsAgo = Math.floor((Date.now() - lastUpdatedTimestamp) / 1000);
  const isStale = secondsAgo > 30;

  const handleToggleMonitoring = () => {
    if (isMonitoringActive) {
      if (confirm('Are you sure you want to pause safety location monitoring? Safety alerts will be suspended.')) {
        setIsMonitoringActive(false);
      }
    } else {
      setIsMonitoringActive(true);
      requestLiveLocationPermission();
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col font-sans overflow-hidden">
      {/* Top Floating Telemetry Overlay Bar */}
      <div className="absolute top-4 left-4 right-4 z-20 max-w-4xl mx-auto">
        <Card className="p-3 sm:p-4 shadow-2xl flex flex-wrap items-center justify-between gap-3 text-xs bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
          {/* Left: GPS Live Badge & Coords */}
          <div className="flex items-center gap-3">
            <Badge
              variant={gpsStatus === 'LIVE' && !isStale ? 'safe' : gpsStatus === 'PERMISSION_DENIED' ? 'danger' : 'warning'}
              pulse={gpsStatus === 'LIVE'}
            >
              {gpsStatus === 'LIVE' ? (isStale ? 'STALE GPS' : 'LIVE GPS') : 'LOCATION OFF'}
            </Badge>

            <div>
              <span className="font-mono font-bold text-slate-900 dark:text-white text-sm">
                {touristLocation.lat.toFixed(4)}° N, {touristLocation.lng.toFixed(4)}° E
              </span>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">
                Accuracy: ±{gpsAccuracy}m • Updated: {secondsAgo < 3 ? 'Just now' : `${secondsAgo}s ago`}
              </span>
            </div>
          </div>

          {/* Mode Badge */}
          <div className="hidden sm:flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/30">
              {locationMode === 'REAL_GPS' ? 'DEVICE GPS TELEMETRY' : 'DEMO SIMULATION'}
            </span>
          </div>

          {/* Zone Badge */}
          <Badge variant={currentZoneType === 'RED' ? 'danger' : currentZoneType === 'WARNING' ? 'warning' : 'safe'} size="md">
            {currentZoneType} ZONE
          </Badge>
        </Card>
      </div>

      {/* Main Fullscreen Satellite Map */}
      <div className="flex-1 w-full h-[calc(100vh-4rem)] relative z-0">
        <MapComponent
          center={touristLocation}
          zoom={16}
          touristLocation={touristLocation}
          currentZoneType={currentZoneType}
          safetyZones={safetyZones}
        />
      </div>

      {/* Bottom Floating Map Controls Panel */}
      <div className="absolute bottom-6 left-4 right-4 z-20 max-w-2xl mx-auto font-sans">
        <Card className="p-4 shadow-2xl space-y-3 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <Button
              onClick={() => setIsFollowingUser(true)}
              variant="outline"
              size="sm"
              leftIcon={<Locate size={16} className="text-blue-500" />}
            >
              My Location
            </Button>

            <Button
              onClick={() => setIsFollowingUser(!isFollowingUser)}
              variant={isFollowingUser ? 'primary' : 'outline'}
              size="sm"
              leftIcon={<Crosshair size={16} />}
            >
              {isFollowingUser ? 'Following ON' : 'Follow Me'}
            </Button>

            <Button
              onClick={handleToggleMonitoring}
              variant={isMonitoringActive ? 'outline' : 'danger'}
              size="sm"
              leftIcon={<Power size={16} />}
            >
              {isMonitoringActive ? 'Monitoring ON' : 'Start Watcher'}
            </Button>

            <Button
              onClick={createRedZoneAtCurrentLocation}
              variant="danger"
              size="sm"
              leftIcon={<ShieldAlert size={16} />}
              className="animate-pulse"
            >
              Red Zone Here
            </Button>
          </div>

          {/* SOS & Zone Advisory */}
          <div className="flex items-center justify-between pt-1 border-t border-slate-200 dark:border-slate-800 text-xs">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <Compass size={14} className="text-emerald-500" />
              <span className="truncate max-w-[200px] sm:max-w-[320px]">
                {matchedZone?.name || 'Monitored Safety Zone'}
              </span>
            </div>

            <Button onClick={triggerSOS} variant="danger" size="sm" leftIcon={<PhoneCall size={14} />}>
              SOS DISTRESS
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
