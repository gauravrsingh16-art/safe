'use client';

import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  ShieldAlert,
  Plus,
  Compass,
  MapPin,
  Siren,
  Luggage,
  Calendar,
  Users,
  ChevronRight,
  Radio,
  AlertTriangle,
  FileWarning,
} from 'lucide-react';
import { useSafety } from '@/context/SafetyContext';
import { MobileShell } from '@/components/layout/MobileShell';
import { INITIAL_TRIPS } from '@/lib/mockData';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function TouristHomePage() {
  const { currentUser, currentZoneType, matchedZone, alerts, activeTrip, trips, safetyScore } = useSafety();

  const currentTrip = activeTrip;

  return (
    <MobileShell title="Safe Yatra" subtitle="Tourist Hub & Safety Monitoring">
      <div className="p-4 space-y-5">
        
        {/* Header Greeting */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Safe Travel Dashboard
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Good morning, {currentUser.name.split(' ')[0]} 👋
            </h2>
          </div>
          <Link href="/profile">
            <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-200 flex items-center justify-center font-extrabold text-indigo-700 shadow-xs">
              {currentUser.name.charAt(0)}
            </div>
          </Link>
        </div>

        {/* Safety Protection Status Card */}
        <Card
          className={`p-4 border transition-all rounded-2xl ${
            currentZoneType === 'RED'
              ? 'bg-rose-50 border-rose-300'
              : currentZoneType === 'WARNING'
              ? 'bg-amber-50 border-amber-300'
              : 'bg-emerald-50/80 border-emerald-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  currentZoneType === 'RED'
                    ? 'bg-rose-600 text-white animate-pulse'
                    : currentZoneType === 'WARNING'
                    ? 'bg-amber-500 text-white'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                {currentZoneType === 'RED' ? (
                  <ShieldAlert size={22} />
                ) : currentZoneType === 'WARNING' ? (
                  <AlertTriangle size={22} />
                ) : (
                  <ShieldCheck size={22} />
                )}
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">
                  SAFETY TELEMETRY
                </span>
                <h3 className="font-extrabold text-sm text-slate-900">
                  {currentZoneType === 'RED'
                    ? '⚠️ RED HAZARD ZONE BREACH'
                    : currentZoneType === 'WARNING'
                    ? '⚡ CAUTION ZONE ACTIVE'
                    : "Protected — Safe Corridor"}
                </h3>
              </div>
            </div>

            <Badge
              variant={currentZoneType === 'RED' ? 'danger' : currentZoneType === 'WARNING' ? 'warning' : 'safe'}
              pulse={currentZoneType === 'RED'}
            >
              {matchedZone?.name || 'Safe Corridor'}
            </Badge>
          </div>
        </Card>

        {/* Current Active Trip Card */}
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-extrabold text-slate-600 uppercase tracking-wider">
              Active Trip & Digital Pass
            </h3>
            <Link href="/trips" className="text-xs font-bold text-indigo-600 hover:underline">
              View All →
            </Link>
          </div>

          {currentTrip ? (
            <Card className="p-4 bg-white border border-slate-200 shadow-xs text-slate-900 space-y-3 relative overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <Luggage className="w-5 h-5 text-indigo-600" />
                  <span className="font-extrabold text-base text-slate-900">{currentTrip.destination}</span>
                </div>
                <Badge variant="safe" className="bg-emerald-100 text-emerald-800 font-mono text-[10px] border border-emerald-200">
                  ACTIVE PASSPORT
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <div>
                  <span className="text-slate-500 block text-[10px] font-medium">Dates</span>
                  <span className="font-bold text-slate-800">{currentTrip.startDate.slice(5)} – {currentTrip.endDate.slice(5)}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] font-medium">Duration</span>
                  <span className="font-bold text-slate-800">{currentTrip.durationDays} Days</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] font-medium">Travelers</span>
                  <span className="font-bold text-slate-800">{currentTrip.travelersCount} Persons</span>
                </div>
              </div>

              <div className="pt-1 flex items-center justify-between">
                <Link href={`/trips/${currentTrip.id}`}>
                  <Button variant="primary" size="sm" className="text-xs font-bold py-1.5 px-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl" rightIcon={<ChevronRight size={14} />}>
                    View Pass & AI Guide
                  </Button>
                </Link>
                <span className="text-[10px] font-mono text-slate-400 font-semibold">{currentTrip.tripPassCode}</span>
              </div>
            </Card>
          ) : (
            <Card className="p-4 bg-white border border-slate-200 shadow-xs text-slate-900 space-y-3 relative overflow-hidden rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold shrink-0">
                  <Luggage size={20} />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900">No Active Trip Pass</h4>
                  <p className="text-xs text-slate-500">Plan a journey to generate an AI itinerary & digital safety pass.</p>
                </div>
              </div>
              <div className="pt-1">
                <Link href="/trips/create">
                  <Button variant="primary" size="sm" className="w-full font-bold py-2 text-xs bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl" rightIcon={<ChevronRight size={14} />}>
                    Plan & Create Trip Pass
                  </Button>
                </Link>
              </div>
            </Card>
          )}
        </div>

        {/* Quick Action Grid */}
        <div className="space-y-2">
          <h3 className="text-xs font-extrabold text-slate-600 uppercase tracking-wider px-1">
            Quick Actions
          </h3>

          <div className="grid grid-cols-2 gap-2.5">
            <Link href="/trips/create">
              <Card className="p-3.5 bg-white border border-slate-200 shadow-xs hover:border-blue-500 transition-all space-y-1.5 group rounded-2xl">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold group-hover:scale-105 transition-transform border border-blue-100">
                  <Plus size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900">Plan New Trip</h4>
                  <p className="text-[10px] text-slate-500">Create itinerary & pass</p>
                </div>
              </Card>
            </Link>

            <Link href="/explore">
              <Card className="p-3.5 bg-white border border-slate-200 shadow-xs hover:border-emerald-500 transition-all space-y-1.5 group rounded-2xl">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold group-hover:scale-105 transition-transform border border-emerald-100">
                  <Compass size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900">Explore City</h4>
                  <p className="text-[10px] text-slate-500">AI Places & Dining</p>
                </div>
              </Card>
            </Link>

            <Link href="/safety">
              <Card className="p-3.5 bg-white border border-slate-200 shadow-xs hover:border-indigo-500 transition-all space-y-1.5 group rounded-2xl">
                <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold group-hover:scale-105 transition-transform border border-indigo-100">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900">Live Safety Map</h4>
                  <p className="text-[10px] text-slate-500">Geo-fence radar</p>
                </div>
              </Card>
            </Link>

            <Link href="/report">
              <Card className="p-3.5 bg-white border border-slate-200 shadow-xs hover:border-amber-500 transition-all space-y-1.5 group rounded-2xl">
                <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold group-hover:scale-105 transition-transform border border-amber-100">
                  <FileWarning size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900">Report Incident</h4>
                  <p className="text-[10px] text-slate-500">Scams & hazard reports</p>
                </div>
              </Card>
            </Link>
          </div>
        </div>

        {/* Recent Safety Alerts Feed */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-extrabold text-slate-600 uppercase tracking-wider">
              Safety Alerts ({alerts.length})
            </h3>
            <span className="text-[10px] font-mono text-emerald-600 font-bold flex items-center gap-1">
              <Radio className="w-3 h-3 animate-pulse" /> LIVE TELEMETRY
            </span>
          </div>

          {alerts.length === 0 ? (
            <Card className="p-4 bg-white border border-slate-200 shadow-xs text-center text-slate-500 text-xs rounded-xl">
              No critical safety alerts in your vicinity. Safe corridor active!
            </Card>
          ) : (
            <div className="space-y-2">
              {alerts.slice(0, 3).map((alert) => (
                <Card key={alert.id} className="p-3 bg-white border-l-4 border-l-red-500 border border-slate-200 flex items-start gap-3 rounded-xl shadow-xs">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div className="space-y-0.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900">{alert.zoneName || 'Safety Warning'}</span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-slate-600 text-[11px]">
                      {alert.type === 'GEO_FENCE_RED'
                        ? 'Red hazard zone boundary entered. Please move towards safe corridor.'
                        : 'Caution advisory active in this sector.'}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </MobileShell>
  );
}
