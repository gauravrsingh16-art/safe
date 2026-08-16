'use client';

import React, { useState } from 'react';
import { TouristBottomNav } from './TouristBottomNav';
import { usePathname } from 'next/navigation';
import { Shield, Radio, Siren, VolumeX, Bell } from 'lucide-react';
import { useSafety } from '@/context/SafetyContext';
import { RedZoneModal } from '@/components/RedZoneModal';
import { SOSConfirmationModal } from '@/components/SOSConfirmationModal';
import Link from 'next/link';

interface MobileShellProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  showBack?: boolean;
}

export const MobileShell: React.FC<MobileShellProps> = ({ children, title, subtitle }) => {
  const pathname = usePathname();
  const { currentZoneType, triggerSOS, activeIncident, isSirenPlaying, stopAudioSiren, alerts } = useSafety();
  const [isSOSConfirmOpen, setIsSOSConfirmOpen] = useState(false);

  // Hide bottom nav on landing page or full admin routes
  const isHideNav = pathname === '/' || pathname.startsWith('/admin') || pathname === '/login';

  return (
    <div className="min-h-screen bg-slate-200/60 sm:bg-slate-100 flex justify-center items-center sm:py-6 sm:px-4 font-sans selection:bg-indigo-600 selection:text-white">
      {/* Mobile Frame Container: Fullscreen on mobile (<640px), centered phone frame on desktop (>=640px) */}
      <div className="w-full sm:max-w-[440px] min-h-screen sm:min-h-[860px] sm:max-h-[900px] sm:h-[880px] bg-slate-50 sm:rounded-[40px] sm:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.18)] sm:border-[8px] sm:border-slate-800 flex flex-col relative overflow-hidden text-slate-900">

        {/* Red Alert Modal Contained Inside Mobile Shell Container */}
        <RedZoneModal />

        {/* 2-Step SOS Confirmation Modal */}
        <SOSConfirmationModal
          isOpen={isSOSConfirmOpen}
          onClose={() => setIsSOSConfirmOpen(false)}
          onConfirm={() => {
            triggerSOS();
          }}
        />

        {/* Persistent Red Alarm Banner if Siren Active or Red Zone */}
        {(isSirenPlaying || currentZoneType === 'RED') && (
          <div className="bg-red-600 text-white px-4 py-2 text-xs font-bold flex items-center justify-between z-40 animate-pulse shadow-md shrink-0">
            <div className="flex items-center gap-2">
              <Siren className="w-4 h-4 text-white animate-bounce" />
              <span>🚨 RED HAZARD ALARM ACTIVE</span>
            </div>
            <button
              onClick={stopAudioSiren}
              className="px-3 py-1 bg-white text-red-700 hover:bg-slate-100 font-extrabold rounded-lg text-xs flex items-center gap-1 shadow-sm transition active:scale-95"
            >
              <VolumeX size={14} />
              <span>Mute Siren 🔇</span>
            </button>
          </div>
        )}

        {/* Top Phone Status Bar */}
        <div className="hidden sm:flex items-center justify-between px-6 pt-2.5 pb-1 bg-slate-100 text-[11px] text-slate-500 font-mono tracking-tight select-none border-b border-slate-200/80 shrink-0">
          <span className="font-bold text-slate-700">SAFE YATRA v2.0</span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-semibold text-slate-600">GPS LIVE</span>
          </div>
        </div>

        {/* Top Header if title passed */}
        {title && (
          <div className="px-4 pt-3 pb-3 bg-white border-b border-slate-200 flex items-center justify-between sticky top-0 z-30 shadow-xs shrink-0">
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
                <Shield className="w-5 h-5 text-indigo-600" />
                {title}
              </h1>
              {subtitle && <p className="text-[11px] text-slate-500 font-medium">{subtitle}</p>}
            </div>

            {/* Header Right Action Group: Notification Bell + 2-Step Verified SOS */}
            <div className="flex items-center gap-2">
              {/* Notification Bell */}
              <Link href="/notifications" className="relative p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition">
                <Bell size={18} />
                {alerts.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-600 text-white font-bold text-[10px] rounded-full flex items-center justify-center animate-pulse">
                    {alerts.length}
                  </span>
                )}
              </Link>

              {/* 2-Step Verified SOS Header Button */}
              <button
                onClick={() => setIsSOSConfirmOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-xs hover:scale-105 active:scale-95 transition-all"
                title="Trigger Emergency SOS Verification"
              >
                <Siren className="w-3.5 h-3.5 animate-bounce" />
                <span>SOS</span>
              </button>
            </div>
          </div>
        )}

        {/* Active Emergency Dispatch Ribbon */}
        {activeIncident && activeIncident.status !== 'RESOLVED' && (
          <div className="bg-amber-500 text-slate-900 px-4 py-2 text-xs flex items-center justify-between font-bold sticky top-0 z-30 shadow-xs shrink-0">
            <div className="flex items-center gap-2 truncate">
              <Radio className="w-4 h-4 shrink-0 animate-ping text-slate-900" />
              <span className="truncate">Active Incident: {activeIncident.zoneName}</span>
            </div>
            <Link href="/sos" className="underline font-extrabold text-[11px] text-slate-900 hover:text-slate-800">
              DISPATCH STATUS →
            </Link>
          </div>
        )}

        {/* Main Content Area */}
        <main className={`flex-1 overflow-y-auto ${!isHideNav ? 'pb-24' : ''}`}>
          {children}
        </main>

        {/* Mobile Bottom Navigation */}
        {!isHideNav && <TouristBottomNav />}
      </div>
    </div>
  );
};
