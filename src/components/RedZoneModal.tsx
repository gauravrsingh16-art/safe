'use client';

import React from 'react';
import { useSafety } from '@/context/SafetyContext';
import { ShieldAlert, Volume2, VolumeX, Navigation, PhoneCall, X, Siren } from 'lucide-react';
import { audioSiren } from '@/lib/audioSiren';
import { Button } from '@/components/ui/Button';

export const RedZoneModal: React.FC = () => {
  const {
    isRedAlertModalOpen,
    setIsRedAlertModalOpen,
    matchedZone,
    isAudioMuted,
    setIsAudioMuted,
    triggerSOS,
    triggerSafeZoneSimulation,
  } = useSafety();

  if (!isRedAlertModalOpen) return null;

  const handleMuteToggle = () => {
    if (isAudioMuted) {
      audioSiren.startSiren();
      setIsAudioMuted(false);
    } else {
      audioSiren.stopSiren();
      setIsAudioMuted(true);
    }
  };

  const handleEvacuateSafeRoute = () => {
    audioSiren.stopSiren();
    triggerSafeZoneSimulation();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-lg animate-fadeIn font-sans">
      <div className="relative max-w-md w-full bg-slate-900 border-2 border-red-600 rounded-3xl shadow-2xl overflow-hidden text-white animate-beacon space-y-4">
        
        {/* Top Header */}
        <div className="bg-gradient-to-r from-red-700 via-rose-600 to-red-800 px-6 py-6 text-center space-y-2 border-b border-red-500/50">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-white text-3xl mx-auto shadow-inner animate-bounce">
            🚨
          </div>
          <h2 className="font-black text-2xl tracking-tight text-white uppercase">
            RED ZONE ALERT
          </h2>
          <p className="text-xs font-bold text-red-100 uppercase tracking-widest">
            High-Risk Zone Entered
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4 text-center">
          <p className="text-sm font-semibold text-slate-200 leading-relaxed">
            You have entered a high-risk area: <br />
            <strong className="text-red-400 text-base">&ldquo;{matchedZone?.name || 'Restricted Zone'}&rdquo;</strong>
          </p>

          <p className="text-xs text-slate-400">
            Please move to a safer location immediately. Authority dispatch team has been notified.
          </p>

          {/* Distance Indicator */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono font-bold text-amber-400">
            <span>📍 120m from safe boundary</span>
          </div>

          {/* Actions */}
          <div className="space-y-3 pt-2">
            <Button
              onClick={handleEvacuateSafeRoute}
              variant="primary"
              size="lg"
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500"
              leftIcon={<Navigation size={18} />}
            >
              VIEW SAFE ROUTE
            </Button>

            <Button
              onClick={triggerSOS}
              variant="danger"
              size="lg"
              className="w-full"
              leftIcon={<Siren size={18} />}
            >
              🆘 EMERGENCY
            </Button>

            <button
              onClick={handleMuteToggle}
              className="text-xs text-slate-400 hover:text-slate-200 font-semibold transition pt-1 block mx-auto"
            >
              {isAudioMuted ? '🔊 Unmute Siren Sound' : '🔇 Mute Alert Siren'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
