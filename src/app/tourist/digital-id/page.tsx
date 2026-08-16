'use client';

import React from 'react';
import { useSafety } from '@/context/SafetyContext';
import { DigitalIdCard } from '@/components/DigitalIdCard';

export default function DigitalIdPage() {
  const { digitalId } = useSafety();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 font-sans">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Digital Tourist Identity</h1>
        <p className="text-sm text-slate-500 mt-1">
          Cryptographically signed Polygon blockchain tourist identity credential for emergency verification across tourism departments, hotels, and police stations.
        </p>
      </div>

      <DigitalIdCard digitalId={digitalId} />
    </div>
  );
}
