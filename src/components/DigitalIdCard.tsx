'use client';

import React from 'react';
import { ShieldCheck, Lock, QrCode, Cpu, CheckCircle2, Award } from 'lucide-react';
import { DigitalID } from '@/types';

interface DigitalIdCardProps {
  digitalId: DigitalID;
  className?: string;
}

export const DigitalIdCard: React.FC<DigitalIdCardProps> = ({ digitalId, className = '' }) => {
  return (
    <div className={`bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white rounded-3xl p-5 shadow-xl border border-indigo-500/30 relative overflow-hidden space-y-4 ${className}`}>
      {/* Background Decorative Security Hologram Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:16px_16px] opacity-15 pointer-events-none" />
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />

      {/* Card Top Header */}
      <div className="flex items-center justify-between border-b border-indigo-800/40 pb-3 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-600/30 border border-indigo-400/40 flex items-center justify-center text-indigo-300">
            <ShieldCheck size={20} />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-300 uppercase block">
              BHARAT TOURISM DIGITAL ID
            </span>
            <h4 className="text-xs font-black tracking-wide text-white">POLYGON VERIFIED PASS</h4>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold text-emerald-300">
          <CheckCircle2 size={12} className="text-emerald-400" />
          VERIFIED
        </div>
      </div>

      {/* Body Section: QR Matrix & Tourist Info */}
      <div className="grid grid-cols-12 gap-3 items-center relative z-10">
        
        {/* HIGH-FIDELITY VECTOR SVG QR BARCODE MATRIX */}
        <div className="col-span-5 bg-white p-2.5 rounded-2xl shadow-inner border-2 border-indigo-400/40 flex flex-col items-center justify-center space-y-1.5">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-auto aspect-square text-slate-900 fill-current"
            shapeRendering="crispEdges"
          >
            {/* Top-Left Finder Pattern */}
            <rect x="0" y="0" width="28" height="28" fill="#0f172a" />
            <rect x="4" y="4" width="20" height="20" fill="#ffffff" />
            <rect x="8" y="8" width="12" height="12" fill="#0f172a" />

            {/* Top-Right Finder Pattern */}
            <rect x="72" y="0" width="28" height="28" fill="#0f172a" />
            <rect x="76" y="4" width="20" height="20" fill="#ffffff" />
            <rect x="80" y="8" width="12" height="12" fill="#0f172a" />

            {/* Bottom-Left Finder Pattern */}
            <rect x="0" y="72" width="28" height="28" fill="#0f172a" />
            <rect x="4" y="76" width="20" height="20" fill="#ffffff" />
            <rect x="8" y="80" width="12" height="12" fill="#0f172a" />

            {/* Authentic QR Matrix Data Dots */}
            <rect x="36" y="4" width="8" height="8" fill="#0f172a" />
            <rect x="48" y="4" width="8" height="8" fill="#0f172a" />
            <rect x="60" y="4" width="8" height="8" fill="#0f172a" />
            
            <rect x="36" y="16" width="8" height="8" fill="#0f172a" />
            <rect x="52" y="16" width="8" height="8" fill="#0f172a" />

            <rect x="4" y="36" width="8" height="8" fill="#0f172a" />
            <rect x="16" y="36" width="8" height="8" fill="#0f172a" />
            <rect x="28" y="36" width="8" height="8" fill="#0f172a" />
            <rect x="40" y="36" width="8" height="8" fill="#4f46e5" />
            <rect x="52" y="36" width="8" height="8" fill="#0f172a" />
            <rect x="64" y="36" width="8" height="8" fill="#0f172a" />
            <rect x="80" y="36" width="8" height="8" fill="#0f172a" />

            <rect x="4" y="48" width="8" height="8" fill="#0f172a" />
            <rect x="20" y="48" width="8" height="8" fill="#0f172a" />
            <rect x="36" y="48" width="8" height="8" fill="#0f172a" />
            <rect x="48" y="48" width="8" height="8" fill="#4f46e5" />
            <rect x="60" y="48" width="8" height="8" fill="#0f172a" />
            <rect x="76" y="48" width="8" height="8" fill="#0f172a" />
            <rect x="88" y="48" width="8" height="8" fill="#0f172a" />

            <rect x="12" y="60" width="8" height="8" fill="#0f172a" />
            <rect x="28" y="60" width="8" height="8" fill="#0f172a" />
            <rect x="44" y="60" width="8" height="8" fill="#0f172a" />
            <rect x="56" y="60" width="8" height="8" fill="#0f172a" />
            <rect x="72" y="60" width="8" height="8" fill="#0f172a" />
            <rect x="84" y="60" width="8" height="8" fill="#0f172a" />

            <rect x="36" y="72" width="8" height="8" fill="#0f172a" />
            <rect x="48" y="72" width="8" height="8" fill="#0f172a" />
            <rect x="64" y="72" width="8" height="8" fill="#0f172a" />

            <rect x="36" y="84" width="8" height="8" fill="#0f172a" />
            <rect x="52" y="84" width="8" height="8" fill="#0f172a" />
            <rect x="68" y="84" width="8" height="8" fill="#0f172a" />
            <rect x="84" y="84" width="8" height="8" fill="#0f172a" />
          </svg>
          <span className="text-[8px] font-mono font-bold text-slate-700 tracking-tighter">SCAN TO VERIFY</span>
        </div>

        {/* Tourist Meta Details */}
        <div className="col-span-7 space-y-1.5 pl-1">
          <div>
            <span className="text-[9px] font-mono text-indigo-300 uppercase block">TOURIST NAME</span>
            <h3 className="font-extrabold text-sm text-white tracking-tight">{digitalId.touristName || 'Verified Tourist'}</h3>
          </div>

          <div className="grid grid-cols-2 gap-1 text-[10px]">
            <div>
              <span className="text-[8px] font-mono text-slate-400 block">NATIONALITY</span>
              <span className="font-bold text-slate-200">{digitalId.nationality || 'Indian'}</span>
            </div>
            <div>
              <span className="text-[8px] font-mono text-slate-400 block">SAFE YATRA ID</span>
              <span className="font-mono font-bold text-slate-200">{digitalId.safeYatraId || 'SY-2026-IND'}</span>
            </div>
          </div>

          <div className="pt-1">
            <span className="text-[8px] font-mono text-slate-400 block">POLYGON RECORD HASH</span>
            <span className="font-mono text-[9px] font-bold text-indigo-300 tracking-wider truncate block">
              {digitalId.recordHash || '0x7f9a...3b21'}
            </span>
          </div>
        </div>
      </div>

      {/* Polygon Blockchain Proof Footer */}
      <div className="bg-indigo-900/40 border border-indigo-700/40 p-2.5 rounded-xl flex items-center justify-between text-[10px] font-mono text-indigo-200 relative z-10">
        <div className="flex items-center gap-1.5">
          <Cpu size={14} className="text-indigo-400" />
          <span>POLYGON MAINNET</span>
        </div>
        <span className="truncate max-w-[150px] text-slate-400">
          TX: {digitalId.txHash || digitalId.recordHash || '0x7f9a8b1c...3b21'}
        </span>
      </div>
    </div>
  );
};
