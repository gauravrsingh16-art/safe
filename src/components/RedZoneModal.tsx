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
    stopAudioSiren,
  } = useSafety();

  if (!isRedAlertModalOpen) return null;

  const handleSilenceAndClose = () => {
    stopAudioSiren();
    setIsRedAlertModalOpen(false);
  };

  const handleMuteToggle = () => {
    if (isAudioMuted) {
      audioSiren.startSiren();
      setIsAudioMuted(false);
    } else {
      stopAudioSiren();
    }
  };

  const handleEvacuateSafeRoute = () => {
    stopAudioSiren();
    setIsRedAlertModalOpen(false);
    triggerSafeZoneSimulation();
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-lg animate-fadeIn font-sans">
      <div className="relative max-w-md w-full bg-slate-900 border-2 border-red-600 rounded-3xl shadow-2xl overflow-hidden text-white space-y-4">
        
        {/* Top Header */}
        <div className="bg-gradient-to-r from-red-700 via-rose-600 to-red-800 px-6 py-5 text-center space-y-2 border-b border-red-500/50 relative">
          <button
            onClick={handleSilenceAndClose}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white bg-black/20 hover:bg-black/40 rounded-full transition"
            title="Silence Siren & Close Warning"
          >
            <X size={20} />
          </button>

          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-white text-3xl mx-auto shadow-inner animate-bounce">
            🚨
          </div>
          <h2 className="font-black text-2xl tracking-tight text-white uppercase">
            RED HAZARD ZONE BREACH
          </h2>
          <p className="text-xs font-bold text-red-100 uppercase tracking-widest">
            Edge-Triggered Geo-Fence Alert
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4 text-center">
          <div className="bg-red-950/60 border border-red-800/80 p-3.5 rounded-2xl space-y-1">
            <p className="text-xs font-semibold text-slate-300">
              You have stepped into a restricted/high-risk zone:
            </p>
            <p className="text-base font-extrabold text-red-400">
              &ldquo;{matchedZone?.name || 'High Hazard Sector'}&rdquo;
            </p>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed font-medium">
            🚨 Audio warning is sounding. Tap <strong>&ldquo;Silence Alarm&rdquo;</strong> anytime below to mute audio and review safe evacuation routes.
          </p>

          {/* PRIMARY UNMISSABLE MUTE SIREN BUTTON */}
          <Button
            onClick={handleSilenceAndClose}
            variant="outline"
            size="lg"
            className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-black text-sm rounded-2xl border-2 border-red-400 flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
            leftIcon={<VolumeX size={20} className="animate-pulse" />}
          >
            🔇 SILENCE ALARM & CLOSE WARNING
          </Button>

          {/* Additional Action Options */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <Button
              onClick={handleEvacuateSafeRoute}
              variant="primary"
              size="md"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl"
              leftIcon={<Navigation size={16} />}
            >
              Safe Corridor Route
            </Button>

            <Button
              onClick={triggerSOS}
              variant="danger"
              size="md"
              className="bg-rose-700 hover:bg-rose-800 text-white font-bold text-xs rounded-xl"
              leftIcon={<Siren size={16} />}
            >
              🆘 Trigger SOS
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
