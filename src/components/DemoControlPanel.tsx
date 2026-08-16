'use client';

import React, { useState } from 'react';
import { useSafety } from '@/context/SafetyContext';
import { ShieldAlert, ShieldCheck, Zap, AlertTriangle, PhoneCall, CheckCircle2, RotateCcw, ChevronDown, ChevronUp, Cpu, Radio, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export const DemoControlPanel: React.FC = () => {
  const {
    currentZoneType,
    triggerRedZoneSimulation,
    triggerWarningZoneSimulation,
    triggerSafeZoneSimulation,
    createRedZoneAtCurrentLocation,
    triggerSOS,
    respondToIncident,
    resolveIncident,
    resetDemoState,
    incidents,
    switchRole,
    currentUser,
    unlockAudio,
    isAudioUnlocked,
  } = useSafety();

  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const activeUnresolvedIncident = incidents.find((i) => i.status !== 'RESOLVED');

  if (!isExpanded) {
    return (
      <div className="fixed bottom-16 sm:bottom-6 right-3 z-50 font-sans select-none">
        <button
          onClick={() => setIsExpanded(true)}
          className="px-3 py-1.5 bg-slate-900/95 hover:bg-slate-900 border border-slate-700 hover:border-emerald-500/60 text-slate-200 hover:text-white text-xs font-bold rounded-full shadow-xl flex items-center gap-2 transition-all cursor-pointer backdrop-blur-md hover:scale-105 active:scale-95 group"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="font-semibold text-slate-200 group-hover:text-emerald-400 transition-colors">
            Demo Controls ⚙
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-16 sm:bottom-6 right-3 z-50 max-w-lg w-[calc(100vw-2rem)] sm:w-auto font-sans">
      <div className="bg-slate-950/95 backdrop-blur-md border-2 border-emerald-500/40 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 text-white">
        {/* Header Bar */}
        <div
          onClick={() => setIsExpanded(false)}
          className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between cursor-pointer hover:bg-slate-850 transition"
        >
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs uppercase tracking-wider text-emerald-400">SIH 2026 Demo Panel</span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold px-2 py-0.5 rounded border border-emerald-500/30">
                PS86 LIVE
              </span>
            </div>
          </div>

          <button className="text-slate-400 hover:text-white p-1">
            <ChevronDown size={18} />
          </button>
        </div>

        {/* Panel Body */}
        {isExpanded && (
          <div className="p-4 space-y-3 max-h-[75vh] overflow-y-auto">
            {/* Quick Audio Unlock Warning */}
            {!isAudioUnlocked && (
              <button
                onClick={unlockAudio}
                className="w-full py-1.5 px-3 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs rounded-lg flex items-center justify-center gap-2 font-medium transition"
              >
                <span>🔊 Click to Enable Siren Sound</span>
              </button>
            )}

            {/* Current Active Role Switcher */}
            <div className="flex items-center justify-between bg-slate-900 p-2 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400 font-medium">Role:</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => switchRole('TOURIST')}
                  className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition ${
                    currentUser.role === 'TOURIST'
                      ? 'bg-blue-600 text-white shadow'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Tourist App
                </button>
                <button
                  onClick={() => switchRole('AUTHORITY')}
                  className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition ${
                    currentUser.role === 'AUTHORITY'
                      ? 'bg-purple-600 text-white shadow'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Authority HQ
                </button>
              </div>
            </div>

            {/* Real Location Judge Demo Feature */}
            <button
              onClick={createRedZoneAtCurrentLocation}
              className="w-full py-2 px-3 bg-gradient-to-r from-red-700 via-red-600 to-rose-700 hover:from-red-600 hover:to-rose-600 border border-red-500 text-white text-xs font-black rounded-xl shadow flex items-center justify-center gap-2 transition animate-pulse"
              title="Creates a 100m Red Zone centered directly on your actual current device GPS"
            >
              <MapPin size={16} />
              <span>📍 Create Red Zone at Current GPS</span>
            </button>

            {/* Main Action Demo Buttons */}
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                1-Click Preset Simulations:
              </p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={triggerSafeZoneSimulation}
                  className="px-2.5 py-2 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-600/50 text-emerald-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition active:scale-95 shadow"
                >
                  <ShieldCheck size={14} className="text-emerald-400" />
                  <span>1. Safe</span>
                </button>

                <button
                  onClick={triggerWarningZoneSimulation}
                  className="px-2.5 py-2 bg-amber-950/80 hover:bg-amber-900 border border-amber-600/50 text-amber-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition active:scale-95 shadow"
                >
                  <AlertTriangle size={14} className="text-amber-400" />
                  <span>2. Warning</span>
                </button>

                <button
                  onClick={triggerRedZoneSimulation}
                  className="px-2.5 py-2 bg-red-950/90 hover:bg-red-900 border-2 border-red-500 text-red-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-95 shadow-lg"
                >
                  <ShieldAlert size={14} className="text-red-400" />
                  <span>3. RED ZONE</span>
                </button>
              </div>
            </div>

            {/* Emergency & Incident Management Actions */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={triggerSOS}
                className="px-3 py-2 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition"
              >
                <PhoneCall size={14} />
                <span>Manual SOS</span>
              </button>

              {activeUnresolvedIncident ? (
                activeUnresolvedIncident.status === 'DETECTED' || activeUnresolvedIncident.status === 'ALERTED' ? (
                  <button
                    onClick={() => respondToIncident(activeUnresolvedIncident.id)}
                    className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition"
                  >
                    <Zap size={14} />
                    <span>Start Response</span>
                  </button>
                ) : (
                  <button
                    onClick={() => resolveIncident(activeUnresolvedIncident.id)}
                    className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition"
                  >
                    <CheckCircle2 size={14} />
                    <span>Resolve Incident</span>
                  </button>
                )
              ) : (
                <button
                  onClick={resetDemoState}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition"
                >
                  <RotateCcw size={14} />
                  <span>Reset Demo</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
