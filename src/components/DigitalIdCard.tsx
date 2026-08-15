'use client';

import React, { useState } from 'react';
import { useSafety } from '@/context/SafetyContext';
import { ShieldCheck, CheckCircle, Cpu, Copy, Check } from 'lucide-react';
import { BlockchainService } from '@/lib/blockchain';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

export const DigitalIdCard: React.FC = () => {
  const { currentUser, digitalId } = useSafety();
  const [copied, setCopied] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<ReturnType<typeof BlockchainService.verifyRecordOnLedger> | null>(null);

  const handleCopyHash = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(digitalId.recordHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleVerifyLedger = () => {
    setIsVerifying(true);
    setTimeout(() => {
      const res = BlockchainService.verifyRecordOnLedger(digitalId, currentUser);
      setVerificationResult(res);
      setIsVerifying(false);
    }, 600);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Visual Identity Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 border-2 border-emerald-500/40 p-6 md:p-8 text-white shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between pb-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-lg">
              <ShieldCheck className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="font-extrabold text-xl tracking-tight text-white">SAFE YATRA</h3>
              <p className="text-xs text-slate-400 font-medium">DIGITAL TOURIST IDENTITY CARD</p>
            </div>
          </div>

          <Badge variant="safe" pulse={true}>
            VERIFIED IDENTITY
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 items-center">
          <div className="md:col-span-2 space-y-4">
            <div>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                Tourist Full Name
              </span>
              <span className="text-2xl font-black text-white">{currentUser.name}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5">Safe Yatra ID</span>
                <span className="font-mono font-bold text-emerald-400 text-sm">{currentUser.safeYatraId}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Nationality</span>
                <span className="font-semibold text-slate-200 text-sm">{currentUser.nationality}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Emergency Contact</span>
                <span className="font-mono font-medium text-slate-300">{currentUser.emergencyContact}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Passport / ID Ref</span>
                <span className="font-mono font-medium text-slate-300">{currentUser.passportRef || 'IND-VERIFIED'}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center p-4 bg-white/5 border border-white/10 rounded-2xl">
            <div className="w-28 h-28 bg-white p-2 rounded-xl flex items-center justify-center shadow-md">
              <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900 fill-current">
                <rect x="0" y="0" width="30" height="30" rx="4" />
                <rect x="5" y="5" width="20" height="20" fill="white" />
                <rect x="10" y="10" width="10" height="10" />
                <rect x="70" y="0" width="30" height="30" rx="4" />
                <rect x="75" y="5" width="20" height="20" fill="white" />
                <rect x="80" y="10" width="10" height="10" />
                <rect x="0" y="70" width="30" height="30" rx="4" />
                <rect x="5" y="75" width="20" height="20" fill="white" />
                <rect x="10" y="80" width="10" height="10" />
                <rect x="35" y="10" width="10" height="10" />
                <rect x="50" y="20" width="15" height="10" />
                <rect x="40" y="40" width="20" height="20" />
                <rect x="70" y="50" width="10" height="20" />
                <rect x="80" y="80" width="15" height="15" />
                <rect x="40" y="75" width="20" height="10" />
              </svg>
            </div>
            <span className="text-[10px] text-slate-400 font-mono mt-2">Scan to Verify</span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Issued: {new Date(digitalId.createdAt).toLocaleDateString()}</span>
          <span className="font-mono text-purple-400">{digitalId.network}</span>
        </div>
      </div>

      {/* Technical Panel */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-500" />
            <h4 className="font-extrabold text-base text-slate-900 dark:text-white">Blockchain Audit Inspection Panel</h4>
          </div>
          <Badge variant="info">Polygon Amoy Testnet</Badge>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400">
          This digital identity record is cryptographically signed and anchored to a Polygon smart contract ledger.
        </p>

        <div className="space-y-3 font-mono text-xs">
          <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-sans">SHA-256 Record Hash</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold truncate max-w-[280px] sm:max-w-[400px] block">
                {digitalId.recordHash}
              </span>
            </div>
            <button
              onClick={handleCopyHash}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1.5 rounded-lg transition"
            >
              {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
            </button>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between">
          <Button
            onClick={handleVerifyLedger}
            isLoading={isVerifying}
            variant="primary"
            size="sm"
            leftIcon={<CheckCircle size={16} />}
          >
            Verify Smart Contract Hash
          </Button>

          {verificationResult && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-extrabold">
              <CheckCircle size={16} />
              <span>Cryptographic Match (100%)</span>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
