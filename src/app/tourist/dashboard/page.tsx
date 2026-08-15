'use client';

import React from 'react';
import Link from 'next/link';
import { useSafety } from '@/context/SafetyContext';
import { MapComponent } from '@/components/MapComponent';
import {
  ShieldAlert,
  ShieldCheck,
  PhoneCall,
  MapPin,
  Compass,
  AlertTriangle,
  ArrowUpRight,
  Power,
  RefreshCw,
  Eye,
  Activity,
  Award,
  Navigation,
  Cpu,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function TouristDashboard() {
  const {
    currentUser,
    touristLocation,
    gpsAccuracy,
    lastUpdatedTimestamp,
    gpsStatus,
    isMonitoringActive,
    setIsMonitoringActive,
    locationMode,
    currentZoneType,
    matchedZone,
    safetyZones,
    riskAssessment,
    triggerSOS,
    digitalId,
    triggerRedZoneSimulation,
    triggerWarningZoneSimulation,
    triggerSafeZoneSimulation,
    createRedZoneAtCurrentLocation,
    requestLiveLocationPermission,
    unlockAudio,
    isAudioUnlocked,
    alerts,
  } = useSafety();

  const secondsAgo = Math.floor((Date.now() - lastUpdatedTimestamp) / 1000);
  const isStale = secondsAgo > 30;

  // Dynamic time greeting
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';

  const safetyScore = Math.max(0, 100 - riskAssessment.score);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Greeting Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {greeting}, {currentUser.name.split(' ')[0]} 👋
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Your journey is being monitored for safety. GPS telemetry active.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!isAudioUnlocked && (
            <Button onClick={() => unlockAudio()} variant="outline" size="sm">
              🔊 Enable Sound Siren
            </Button>
          )}
          <Link href="/live-map">
            <Button variant="primary" size="sm" leftIcon={<Eye size={16} />}>
              Fullscreen Map
            </Button>
          </Link>
        </div>
      </div>

      {/* Row 1: KPI Cards (3 Columns) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Safety Status */}
        <Card
          className={`p-6 space-y-3 border-2 transition-all ${
            currentZoneType === 'RED'
              ? 'bg-red-500/10 border-red-500 shadow-red-500/20'
              : currentZoneType === 'WARNING'
              ? 'bg-amber-500/10 border-amber-500 shadow-amber-500/20'
              : 'bg-emerald-500/10 border-emerald-500/40 shadow-emerald-500/10'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Safety Status
            </span>
            <Badge
              variant={currentZoneType === 'RED' ? 'danger' : currentZoneType === 'WARNING' ? 'warning' : 'safe'}
              pulse={true}
            >
              {currentZoneType}
            </Badge>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-lg shrink-0 ${
                currentZoneType === 'RED'
                  ? 'bg-red-600 text-white animate-pulse'
                  : currentZoneType === 'WARNING'
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-emerald-500 text-white'
              }`}
            >
              {currentZoneType === 'RED' ? '🚨' : currentZoneType === 'WARNING' ? '⚠️' : '🟢'}
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {currentZoneType === 'RED'
                  ? 'RED ZONE ALERT'
                  : currentZoneType === 'WARNING'
                  ? 'WARNING ZONE'
                  : 'SAFE AREA'}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {currentZoneType === 'RED'
                  ? 'Evacuate high risk boundary immediately.'
                  : currentZoneType === 'WARNING'
                  ? 'Approaching perimeter boundary.'
                  : 'Currently in a safe monitored area.'}
              </p>
            </div>
          </div>
        </Card>

        {/* Card 2: Live Location */}
        <Card className="p-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
              <MapPin size={14} className="text-blue-500" />
              <span>Live Location</span>
            </span>
            <Badge variant={gpsStatus === 'LIVE' && !isStale ? 'info' : 'warning'} pulse={gpsStatus === 'LIVE'}>
              {gpsStatus === 'LIVE' ? 'GPS ACTIVE' : 'LOCATION INITIALIZING'}
            </Badge>
          </div>

          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              {touristLocation.lat.toFixed(4)}° N, {touristLocation.lng.toFixed(4)}° E
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Accuracy: ±{gpsAccuracy}m • Updated {secondsAgo < 3 ? 'just now' : `${secondsAgo}s ago`}
            </p>
          </div>

          <div className="pt-1 flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-500">Monitoring:</span>
            <button
              onClick={() => setIsMonitoringActive(!isMonitoringActive)}
              className="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              <Power size={12} />
              <span>{isMonitoringActive ? 'Active (Click to pause)' : 'Paused (Click to resume)'}</span>
            </button>
          </div>
        </Card>

        {/* Card 3: Safety Score */}
        <Card className="p-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
              <Activity size={14} className="text-emerald-500" />
              <span>Safety Score</span>
            </span>
            <span className="text-xs font-mono font-extrabold text-blue-600 dark:text-blue-400">92 / 100 Baseline</span>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div>
              <h3 className="text-3xl font-black text-slate-900 dark:text-white">
                {safetyScore}<span className="text-base text-slate-400">/100</span>
              </h3>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
                Optimal Safety Rating
              </p>
            </div>

            <div className="w-14 h-14 rounded-full border-4 border-emerald-500/30 flex items-center justify-center text-emerald-500 font-black text-sm">
              {safetyScore}%
            </div>
          </div>

          <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${safetyScore}%` }} />
          </div>
        </Card>

      </div>

      {/* Row 2: Live Safety Map Container Card */}
      <Card className="p-6 space-y-4 shadow-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/30">
              <Compass size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-slate-900 dark:text-white">Live Safety Map</h2>
                <Badge variant="info" pulse={true}>🟢 GPS ACTIVE</Badge>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Interactive real-time geo-fenced boundaries & tourist location tracking
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              onClick={createRedZoneAtCurrentLocation}
              variant="danger"
              size="sm"
              className="text-xs"
            >
              📍 Create Red Zone Here
            </Button>
            <Button onClick={triggerSafeZoneSimulation} variant="outline" size="sm">
              Safe Zone
            </Button>
            <Button onClick={triggerWarningZoneSimulation} variant="warning" size="sm">
              Warning
            </Button>
          </div>
        </div>

        <div className="h-[440px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-inner">
          <MapComponent
            center={touristLocation}
            zoom={15}
            touristLocation={touristLocation}
            currentZoneType={currentZoneType}
            safetyZones={safetyZones}
          />
        </div>
      </Card>

      {/* Row 3: AI Risk Analysis & Emergency Contacts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* AI Risk Analysis (7 Cols) */}
        <Card className="lg:col-span-7 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Cpu size={20} className="text-blue-500" />
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">AI Risk Analysis Engine</h3>
            </div>
            <span className="text-[10px] font-mono font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded border border-blue-500/30">
              TELEMETRY V1.0
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Environmental Risk Index</span>
              <span className={`text-xl font-black ${
                riskAssessment.score > 70 ? 'text-red-500' : riskAssessment.score > 40 ? 'text-amber-500' : 'text-emerald-500'
              }`}>
                {riskAssessment.score} / 100
              </span>
            </div>

            <div className="w-full bg-slate-200 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  riskAssessment.score > 70 ? 'bg-red-500' : riskAssessment.score > 40 ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${riskAssessment.score}%` }}
              />
            </div>

            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed pt-1">
              <strong>Assessment:</strong> {riskAssessment.explanation}
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
              Evaluated Factors:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {riskAssessment.factors.map((factor, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <span className="text-slate-800 dark:text-slate-300 font-medium truncate">{factor}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Emergency Contacts & Alerts (5 Cols) */}
        <Card className="lg:col-span-5 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <PhoneCall size={20} className="text-red-500" />
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Emergency Contacts</h3>
            </div>
            <Link href="/emergency" className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-between">
              <div>
                <p className="text-xs font-extrabold text-red-600 dark:text-red-400">National Tourist Helpline</p>
                <p className="text-lg font-black text-slate-900 dark:text-white">1363</p>
              </div>
              <a href="tel:1363">
                <Button variant="danger" size="sm">Call Now</Button>
              </a>
            </div>

            <div className="p-3.5 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-between">
              <div>
                <p className="text-xs font-extrabold text-blue-600 dark:text-blue-400">Police Emergency</p>
                <p className="text-lg font-black text-slate-900 dark:text-white">112</p>
              </div>
              <a href="tel:112">
                <Button variant="primary" size="sm">Call Now</Button>
              </a>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-extrabold text-slate-600 dark:text-slate-400">Personal Contact</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{currentUser.emergencyContact}</p>
              </div>
              <Badge variant="neutral">Verified</Badge>
            </div>
          </div>
        </Card>

      </div>

    </div>
  );
}
