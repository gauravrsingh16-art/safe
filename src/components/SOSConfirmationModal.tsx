'use client';

import React, { useState, useEffect } from 'react';
import { useSafety } from '@/context/SafetyContext';
import { Siren, ShieldAlert, CheckCircle2, XCircle, Activity, Radio } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface SOSConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const SOSConfirmationModal: React.FC<SOSConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [countdown, setCountdown] = useState<number>(5);

  useEffect(() => {
    if (!isOpen) {
      setCountdown(5);
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn font-sans">
      <div className="relative w-full max-w-sm bg-slate-900 border-2 border-rose-600 rounded-3xl shadow-2xl overflow-hidden text-white space-y-4">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-700 to-red-800 px-5 py-5 text-center space-y-1 border-b border-rose-500/40">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white text-2xl mx-auto shadow-inner animate-pulse">
            🚨
          </div>
          <h3 className="font-extrabold text-xl tracking-tight text-white uppercase">
            CONFIRM SOS DISPATCH
          </h3>
          <p className="text-[11px] font-semibold text-rose-100">
            2-Step Safety Verification Check
          </p>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 text-center">
          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 space-y-1 text-left text-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="font-mono">TELEMETRY CHECK:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Activity size={12} className="animate-ping" /> MOTION ACTIVE
              </span>
            </div>
            <p className="text-slate-300 font-medium pt-1">
              Are you in immediate physical danger? Clicking confirm dispatches Police Rapid Response Unit & Ambulance to your live GPS coordinates.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5">
            <Button
              onClick={() => {
                onConfirm();
                onClose();
              }}
              variant="danger"
              size="lg"
              className="w-full py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-black text-sm rounded-xl shadow-lg animate-pulse"
              leftIcon={<Siren size={18} />}
            >
              ⚡ CONFIRM SOS DISPATCH NOW
            </Button>

            <Button
              onClick={onClose}
              variant="outline"
              size="md"
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700 font-bold text-xs rounded-xl"
              leftIcon={<XCircle size={16} />}
            >
              Cancel — Pressed by Mistake
            </Button>
          </div>

          <p className="text-[10px] text-slate-500 font-mono">
            Auto-verification active. Prevents accidental SOS triggers.
          </p>
        </div>
      </div>
    </div>
  );
};
