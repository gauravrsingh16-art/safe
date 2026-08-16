'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Fingerprint, QrCode, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useSafety } from '@/context/SafetyContext';
import { MobileShell } from '@/components/layout/MobileShell';
import { DigitalIdCard } from '@/components/DigitalIdCard';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function OnboardingPage() {
  const router = useRouter();
  const { currentUser, digitalId } = useSafety();

  return (
    <MobileShell title="Digital Tourist Pass" subtitle="Step 1 of 2: Identity Setup">
      <div className="p-4 space-y-5">
        
        {/* Onboarding Header Banner */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 text-slate-900 space-y-2 shadow-xs">
          <div className="flex items-center justify-between">
            <Badge variant="safe" className="bg-emerald-50 text-emerald-800 border-emerald-200 font-mono text-[10px]">
              VERIFIED TOURIST IDENTITY
            </Badge>
            <Fingerprint className="w-5 h-5 text-blue-600" />
          </div>
          <h2 className="text-lg font-extrabold tracking-tight">Your Polygon Blockchain Identity Pass</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Your unique identity has been cryptographically generated on Polygon. It links your trip details, safety status, and emergency contacts to authority emergency dispatchers.
          </p>
        </div>

        {/* Digital ID Display */}
        <DigitalIdCard digitalId={digitalId} />

        {/* Action Button to Continue to Tourist Home */}
        <div className="pt-1">
          <Link href="/home">
            <Button
              variant="primary"
              size="lg"
              className="w-full font-bold py-3.5 text-sm shadow-xs flex items-center justify-center gap-2"
            >
              <span>Identity Ready — Enter Tourist Hub</span>
              <ArrowRight size={18} />
            </Button>
          </Link>
        </div>

        <p className="text-center text-[10px] text-slate-400 font-mono">
          Simulated Polygon Testnet Record • Hackathon Verified
        </p>
      </div>
    </MobileShell>
  );
}
