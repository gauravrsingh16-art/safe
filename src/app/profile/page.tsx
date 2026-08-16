'use client';

import React from 'react';
import Link from 'next/link';
import { User, ShieldCheck, PhoneCall, QrCode, LogOut, ArrowLeft, Fingerprint, ChevronRight } from 'lucide-react';
import { useSafety } from '@/context/SafetyContext';
import { MobileShell } from '@/components/layout/MobileShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function ProfilePage() {
  const { currentUser, digitalId } = useSafety();

  return (
    <MobileShell title="Tourist Profile" subtitle="Digital Identity & Credentials">
      <div className="p-4 space-y-5">
        
        {/* User Card */}
        <Card className="p-5 bg-white border border-slate-200 shadow-xs space-y-4 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-indigo-50 border border-indigo-200 flex items-center justify-center font-extrabold text-xl text-indigo-700">
              {currentUser.name.charAt(0)}
            </div>
            <div>
              <h2 className="font-extrabold text-lg text-slate-900">{currentUser.name}</h2>
              <span className="text-xs font-mono text-slate-500 block">ID: {currentUser.safeYatraId}</span>
              <Badge variant="safe" size="sm" className="mt-1 bg-emerald-50 text-emerald-800 border-emerald-200">
                {currentUser.nationality} Tourist
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs pt-3 border-t border-slate-200 bg-slate-50 p-3 rounded-xl">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-medium">Mobile Number</span>
              <span className="font-bold text-slate-800">{currentUser.phone}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-medium">Emergency Contact</span>
              <span className="font-bold text-slate-800">{currentUser.emergencyContact}</span>
            </div>
          </div>
        </Card>

        {/* Polygon Proof Box */}
        <Card className="p-4 bg-white border border-slate-200 space-y-3 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-indigo-600 font-bold flex items-center gap-1.5">
              <Fingerprint size={16} /> POLYGON PROOF HASH
            </span>
            <Badge variant="safe" className="bg-emerald-50 text-emerald-800 border-emerald-200 font-mono text-[10px]">VERIFIED</Badge>
          </div>
          <p className="text-xs font-mono text-slate-600 truncate bg-slate-50 p-2.5 rounded-lg border border-slate-100">{digitalId.recordHash}</p>
          
          <Link href="/onboarding" className="block pt-1">
            <Button variant="outline" size="sm" className="w-full font-bold text-xs py-2 border-indigo-200 text-indigo-700 hover:bg-indigo-50" rightIcon={<ChevronRight size={14} />}>
              View Polygon Digital Pass Card
            </Button>
          </Link>
        </Card>

        {/* Persona Switch / Exit */}
        <Link href="/login">
          <Button variant="outline" size="lg" className="w-full font-bold text-xs border-slate-300 text-slate-700 hover:bg-slate-100" leftIcon={<LogOut size={16} />}>
            Switch Persona / Return to Prototype Start
          </Button>
        </Link>
      </div>
    </MobileShell>
  );
}
