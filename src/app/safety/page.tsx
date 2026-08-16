'use client';

import React, { useState } from 'react';
import { useSafety } from '@/context/SafetyContext';
import { MobileShell } from '@/components/layout/MobileShell';
import { MapComponent } from '@/components/MapComponent';
import { ShieldCheck, ShieldAlert, AlertTriangle, Radio, LocateFixed, MessageSquare, Info, Star } from 'lucide-react';
import { SafetyZone } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function SafetyMapPage() {
  const {
    touristLocation,
    currentZoneType,
    safetyZones,
    safetyScore,
    touristReviews,
    triggerRedZoneSimulation,
    triggerWarningZoneSimulation,
    triggerSafeZoneSimulation,
    createRedZoneAtCurrentLocation,
    recenterZonesOnCurrentGps,
  } = useSafety();

  const [selectedZone, setSelectedZone] = useState<SafetyZone>(safetyZones[0]);

  return (
    <MobileShell title="Live Safety Map" subtitle="Geo-Fence Radar & Tourist Safety Index">
      <div className="flex flex-col h-full space-y-4 p-4">
        
        {/* Tourist Safety Score Gauge (0 - 100) */}
        <Card className={`p-4 border-2 transition-all rounded-2xl shadow-xs ${
          safetyScore < 50
            ? 'bg-rose-50 border-rose-400'
            : safetyScore < 80
            ? 'bg-amber-50 border-amber-300'
            : 'bg-emerald-50 border-emerald-300'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600 block">
                YOUR LIVE SAFETY INDEX
              </span>
              <div className="flex items-baseline gap-1.5 pt-0.5">
                <span className="text-3xl font-black text-slate-900">{safetyScore}</span>
                <span className="text-xs font-bold text-slate-500">/ 100</span>
              </div>
            </div>

            <Badge
              variant={safetyScore >= 80 ? 'safe' : safetyScore >= 50 ? 'warning' : 'danger'}
              size="md"
              pulse={safetyScore < 50}
            >
              {safetyScore >= 80 ? '🟢 VERY SAFE' : safetyScore >= 50 ? '⚡ CAUTION' : '🚨 CRITICAL RISK'}
            </Badge>
          </div>

          <p className="text-xs text-slate-700 pt-2 border-t border-slate-200/80 leading-relaxed font-medium">
            {safetyScore < 50
              ? '🚨 URGENT: Safety Score is below 50! Stay in illuminated areas. Police telemetry actively monitoring.'
              : safetyScore < 80
              ? '⚡ Caution Sector: Elevated footfall & scam reports. Secure personal belongings.'
              : '🟢 Safe Tourist Corridor Active: 24/7 Police Patrol & AI CCTV Coverage.'}
          </p>
        </Card>

        {/* Map Header Telemetry Bar */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-600 animate-pulse" />
            <span className="text-xs font-mono font-bold text-slate-700">MUMBAI GPS RADAR</span>
          </div>

          <span className="text-[10px] font-mono text-slate-500 font-semibold">
            {safetyZones.length} Geo-Zones Active
          </span>
        </div>

        {/* ENLARGED INTERACTIVE MAP BOX (460px Height) */}
        <div className="h-[460px] rounded-2xl overflow-hidden border border-slate-200 shadow-sm relative">
          <MapComponent
            center={touristLocation}
            zoom={13}
            touristLocation={touristLocation}
            currentZoneType={currentZoneType}
            safetyZones={safetyZones}
          />
        </div>

        {/* Dynamic Location Recenter Button */}
        <Button
          onClick={recenterZonesOnCurrentGps}
          variant="primary"
          size="md"
          className="w-full text-xs font-extrabold py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs"
          leftIcon={<LocateFixed size={16} />}
        >
          📍 Recenter Safety Zones on My GPS Coordinates
        </Button>

        {/* Safety Zone Selector Tabs & Explicit Reason Drawer */}
        <div className="space-y-2">
          <h3 className="text-xs font-extrabold text-slate-600 uppercase tracking-wider px-1">
            Active Geo-Fence Zones & Safety Reasons
          </h3>

          <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200">
            {safetyZones.map((zone) => (
              <button
                key={zone.id}
                onClick={() => setSelectedZone(zone)}
                className={`py-1.5 px-2 rounded-lg text-xs font-extrabold transition truncate ${
                  selectedZone.id === zone.id
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {zone.type === 'RED' ? '🚨 Red Zone' : zone.type === 'WARNING' ? '⚡ Caution' : '🟢 Safe'}
              </button>
            ))}
          </div>

          {selectedZone && (
            <Card className={`p-4 bg-white border border-slate-200 border-t-4 ${
              selectedZone.type === 'RED'
                ? 'border-t-rose-600'
                : selectedZone.type === 'WARNING'
                ? 'border-t-amber-500'
                : 'border-t-emerald-600'
            } space-y-2.5 rounded-2xl shadow-xs`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {selectedZone.type === 'RED' ? (
                    <ShieldAlert className="w-5 h-5 text-red-600" />
                  ) : selectedZone.type === 'WARNING' ? (
                    <AlertTriangle className="w-5 h-5 text-amber-500" />
                  ) : (
                    <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  )}
                  <h4 className="font-extrabold text-sm text-slate-900">{selectedZone.name}</h4>
                </div>
                <Badge variant={selectedZone.type === 'RED' ? 'danger' : selectedZone.type === 'WARNING' ? 'warning' : 'safe'}>
                  Risk Score: {selectedZone.riskScore}/100
                </Badge>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{selectedZone.description}</p>

              {/* Explicit Safety Reason Explanation */}
              {selectedZone.reason && (
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-1">
                  <span className="text-[10px] font-mono uppercase font-bold text-indigo-700 flex items-center gap-1">
                    <Info size={12} /> WHY THIS ZONE WAS DESIGNATED:
                  </span>
                  <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                    {selectedZone.reason}
                  </p>
                </div>
              )}

              <div className="text-[10px] font-mono text-slate-500 flex justify-between pt-1 border-t border-slate-100">
                <span>Radius: {selectedZone.radius}m</span>
                <span>City: {selectedZone.city || 'Mumbai'}</span>
              </div>
            </Card>
          )}
        </div>

        {/* CROWDSOURCED TOURIST EXPERIENCES SECTION */}
        <div className="space-y-2.5 pt-2">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-extrabold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare size={14} className="text-indigo-600" />
              Verified Tourist Experience Reviews
            </h3>
            <span className="text-[10px] font-mono text-indigo-600 font-bold">Community Sourced</span>
          </div>

          <div className="space-y-2">
            {touristReviews.map((rev) => (
              <Card key={rev.id} className="p-3.5 bg-white border border-slate-200 shadow-xs rounded-2xl space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-xs text-slate-900">{rev.author}</span>
                    <span className="text-[10px] font-mono text-slate-400">• {rev.date}</span>
                  </div>
                  <Badge variant={rev.safetyTag === 'HAZARD' ? 'danger' : rev.safetyTag === 'CAUTION' ? 'warning' : 'safe'}>
                    {rev.safetyTag}
                  </Badge>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed italic">
                  &ldquo;{rev.comment}&rdquo;
                </p>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-100">
                  <span>📍 {rev.location}</span>
                  <span className="text-amber-500 font-bold">⭐ {rev.rating} / 5</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Demo Preset Buttons for Hackathon Judges */}
        <Card className="p-3.5 bg-white border border-slate-200 shadow-xs space-y-2 rounded-2xl">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block">
            Judge Preset Simulations
          </span>
          <div className="grid grid-cols-3 gap-2">
            <Button onClick={triggerSafeZoneSimulation} variant="outline" size="sm" className="text-xs py-1 border-slate-300">
              🟢 Safe Zone
            </Button>
            <Button onClick={triggerWarningZoneSimulation} variant="warning" size="sm" className="text-xs py-1">
              ⚡ Warning
            </Button>
            <Button onClick={triggerRedZoneSimulation} variant="danger" size="sm" className="text-xs py-1 animate-pulse">
              🚨 Red Hazard
            </Button>
          </div>
          <Button onClick={createRedZoneAtCurrentLocation} variant="secondary" size="sm" className="w-full text-xs font-bold mt-1 bg-slate-100 text-slate-800 border border-slate-200 hover:bg-slate-200">
            📍 Drop Red Zone at My Current GPS
          </Button>
        </Card>
      </div>
    </MobileShell>
  );
}
