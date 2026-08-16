'use client';

import React, { useState } from 'react';
import { Siren, PhoneCall, ShieldAlert, Radio, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { useSafety } from '@/context/SafetyContext';
import { MobileShell } from '@/components/layout/MobileShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function SOSPage() {
  const { currentUser, touristLocation, triggerSOS, activeIncident, resolveIncident } = useSafety();
  const [sosActivated, setSosActivated] = useState(false);

  const handleTriggerSOS = () => {
    triggerSOS();
    setSosActivated(true);
  };

  return (
    <MobileShell title="Emergency SOS" subtitle="Panic Mode & Distress Tracking">
      <div className="p-4 space-y-6">
        
        {/* Panic Button Container */}
        {!sosActivated ? (
          <div className="text-center space-y-6 py-6">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-red-600 uppercase tracking-widest block">
                EMERGENCY PANIC MODE
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">Require Immediate Help?</h2>
              <p className="text-xs text-slate-600 max-w-xs mx-auto">
                Pressing the SOS button instantly broadcasts your live GPS coordinates to local police patrol units and emergency contacts.
              </p>
            </div>

            {/* Giant SOS Button */}
            <div className="flex justify-center py-4">
              <button
                onClick={handleTriggerSOS}
                className="w-40 h-40 rounded-full bg-red-600 text-white font-extrabold text-2xl shadow-lg hover:scale-105 active:scale-95 transition-all flex flex-col items-center justify-center gap-2 border-4 border-white animate-pulse"
              >
                <Siren size={40} className="animate-bounce" />
                <span>HOLD SOS</span>
              </button>
            </div>

            <p className="text-[11px] font-mono text-slate-500 font-medium">
              Emergency Contact: {currentUser.emergencyContact}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Distress Broadcast Active Card */}
            <Card className="p-5 bg-white border-2 border-red-600 text-slate-900 space-y-4 shadow-sm rounded-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Radio className="w-5 h-5 text-red-600 animate-ping" />
                  <span className="font-extrabold text-base text-red-600">EMERGENCY BROADCAST ACTIVE</span>
                </div>
                <span className="text-xs font-mono bg-red-100 text-red-800 px-2.5 py-0.5 rounded-full font-bold">CRITICAL</span>
              </div>

              <div className="space-y-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Request ID</span>
                  <span className="font-mono font-bold text-slate-900">{activeIncident?.id || 'SOS-2026-8891'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Authority Notified</span>
                  <span className="font-bold text-emerald-700">Indore Police Control HQ</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Live Telemetry</span>
                  <span className="font-mono font-bold text-blue-700">
                    {touristLocation.lat.toFixed(4)}, {touristLocation.lng.toFixed(4)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Command Status</span>
                  <span className="font-bold text-amber-700">{activeIncident?.status || 'RESPONDING'}</span>
                </div>
              </div>

              <div className="bg-red-50 p-3 rounded-xl border border-red-200 text-xs text-red-800 font-medium">
                🚨 Emergency siren activated. Keep your phone screen on. Dispatchers are locking your telemetry.
              </div>
            </Card>

            <Button
              onClick={() => {
                if (activeIncident) resolveIncident(activeIncident.id);
                setSosActivated(false);
              }}
              variant="outline"
              size="lg"
              className="w-full font-bold text-xs border-slate-300"
            >
              Cancel Emergency / Confirm I Am Safe
            </Button>
          </div>
        )}
      </div>
    </MobileShell>
  );
}
