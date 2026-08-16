'use client';

import React, { useState } from 'react';
import { MobileShell } from '@/components/layout/MobileShell';
import { useSafety } from '@/context/SafetyContext';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Bell, ShieldAlert, AlertTriangle, CheckCircle2, Clock, Siren, UserCheck, Radio } from 'lucide-react';
import Link from 'next/link';

export default function NotificationsPage() {
  const {
    alerts,
    currentZoneType,
    matchedZone,
    inactivityPingCount,
    triggerInactivityPing,
    confirmInactivityPing,
    activeIncident,
    safetyScore,
  } = useSafety();

  const [activeFilter, setActiveFilter] = useState<'all' | 'inactivity' | 'alerts'>('all');

  return (
    <MobileShell title="Notification Center" subtitle="Safety Alerts, Advisories & Inactivity Checks">
      <div className="p-4 space-y-4">
        
        {/* Category Filters */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200">
          <button
            onClick={() => setActiveFilter('all')}
            className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-extrabold transition text-center ${
              activeFilter === 'all'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All ({alerts.length + (inactivityPingCount > 0 ? 1 : 0)})
          </button>

          <button
            onClick={() => setActiveFilter('inactivity')}
            className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-extrabold transition text-center ${
              activeFilter === 'inactivity'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Inactivity Checks {inactivityPingCount > 0 && `(${inactivityPingCount})`}
          </button>

          <button
            onClick={() => setActiveFilter('alerts')}
            className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-extrabold transition text-center ${
              activeFilter === 'alerts'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Area Advisories
          </button>
        </div>

        {/* RED ZONE INACTIVITY ESCALATION BANNER */}
        {inactivityPingCount > 0 && (
          <Card className="p-4 bg-rose-50 border-2 border-rose-400 space-y-3 rounded-2xl shadow-sm animate-pulse">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-rose-700">
                <Siren className="w-5 h-5 animate-bounce shrink-0" />
                <h4 className="font-extrabold text-sm uppercase">INACTIVITY CHECK ({inactivityPingCount}/3)</h4>
              </div>
              <Badge variant="danger" pulse>ACTION REQUIRED</Badge>
            </div>

            <p className="text-xs text-rose-900 leading-relaxed font-medium">
              You have been stationary in <strong>&ldquo;{matchedZone?.name || 'Red Hazard Sector'}&rdquo;</strong> without motion telemetry. Confirm your safety status to prevent automated authority dispatch.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <Button
                onClick={confirmInactivityPing}
                variant="primary"
                size="md"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2.5 rounded-xl shadow-xs"
                leftIcon={<UserCheck size={16} />}
              >
                I AM SAFE — CONFIRM OK
              </Button>
            </div>
          </Card>
        )}

        {/* DEMO SIMULATION WIDGET FOR JUDGES */}
        <Card className="p-3.5 bg-slate-900 text-white border border-slate-800 space-y-2 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1">
              <Radio size={12} className="animate-ping" /> JUDGE DEMO SIMULATOR
            </span>
            <span className="text-[10px] font-mono text-slate-400">SIH 2026 Engine</span>
          </div>

          <p className="text-[11px] text-slate-300">
            Simulate 30-second motionless stay in a Red Hazard Zone to test the 3-strike safety check & police escalation:
          </p>

          <Button
            onClick={triggerInactivityPing}
            variant="warning"
            size="sm"
            className="w-full text-xs font-bold py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl"
          >
            ⏱️ Trigger 30s Red Zone Inactivity Ping ({inactivityPingCount}/3)
          </Button>
        </Card>

        {/* CURRENT SAFETY SCORE STATUS CARD */}
        <Card className="p-4 bg-white border border-slate-200 space-y-2.5 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Live Safety Score Index</span>
            <Badge variant={safetyScore >= 80 ? 'safe' : safetyScore >= 50 ? 'warning' : 'danger'}>
              {safetyScore >= 80 ? '🟢 VERY SAFE' : safetyScore >= 50 ? '⚡ CAUTION' : '🚨 CRITICAL RISK'}
            </Badge>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div>
              <span className="text-2xl font-black text-slate-900">{safetyScore}</span>
              <span className="text-xs font-bold text-slate-500"> / 100</span>
            </div>
            <p className="text-xs text-slate-600 text-right max-w-[200px]">
              {safetyScore < 50
                ? 'Score below 50 threshold! High incident probability.'
                : safetyScore < 80
                ? 'Score reduced due to commercial crowd density.'
                : 'Protected within verified tourist safe corridor.'}
            </p>
          </div>
        </Card>

        {/* NOTIFICATION FEED */}
        <div className="space-y-3 pt-1">
          <h3 className="text-xs font-extrabold text-slate-600 uppercase tracking-wider px-1">
            Recent Telemetry Notifications ({alerts.length})
          </h3>

          {alerts.length === 0 ? (
            <Card className="p-6 bg-white border border-slate-200 text-center text-slate-500 text-xs rounded-2xl">
              <CheckCircle2 size={32} className="text-emerald-500 mx-auto mb-2 opacity-80" />
              No urgent safety advisories in your vicinity. Safe corridor active!
            </Card>
          ) : (
            <div className="space-y-2.5">
              {alerts.map((alert) => (
                <Card
                  key={alert.id}
                  className={`p-3.5 bg-white border-l-4 border border-slate-200 rounded-2xl shadow-xs flex items-start gap-3 ${
                    alert.severity === 'CRITICAL'
                      ? 'border-l-red-600 bg-rose-50/50'
                      : alert.severity === 'WARNING'
                      ? 'border-l-amber-500'
                      : 'border-l-emerald-500'
                  }`}
                >
                  {alert.severity === 'CRITICAL' ? (
                    <ShieldAlert size={20} className="text-red-600 shrink-0 mt-0.5" />
                  ) : alert.severity === 'WARNING' ? (
                    <AlertTriangle size={20} className="text-amber-500 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                  )}

                  <div className="space-y-1 text-xs flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-extrabold text-slate-900">{alert.zoneName || 'Safety Telemetry Notice'}</h4>
                      <span className="text-[10px] font-mono text-slate-400 shrink-0">
                        {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      {alert.type === 'GEO_FENCE_RED'
                        ? 'Red Hazard Zone boundary entered. Please follow recommended safe corridor navigation.'
                        : alert.type === 'GEO_FENCE_WARNING'
                        ? 'Caution sector active. Maintain elevated awareness of personal belongings.'
                        : 'Emergency SOS alert active and broadcasting to Police HQ.'}
                    </p>

                    <div className="pt-1 flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-slate-100">
                      <span>Location: {alert.location.lat.toFixed(4)}, {alert.location.lng.toFixed(4)}</span>
                      <Link href="/safety" className="text-indigo-600 font-bold hover:underline">
                        View Map →
                      </Link>
                    </div>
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
