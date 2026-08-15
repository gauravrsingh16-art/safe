'use client';

import React from 'react';
import { Lock, ShieldCheck, EyeOff, FileText, CheckCircle2 } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 font-sans text-white">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Privacy & Data Governance Framework</h1>
        <p className="text-sm text-slate-400 mt-1">
          Safe Yatra is engineered under strict privacy-by-design principles adhering to national digital safety standards.
        </p>
      </div>

      <div className="space-y-6">
        {[
          {
            title: 'Explicit Location Permission Scope',
            desc: 'GPS location tracking operates strictly under user consent via browser Geolocation API. Location access can be paused or revoked at any time by the tourist.',
            icon: <ShieldCheck className="text-emerald-400" size={24} />,
          },
          {
            title: 'Encrypted Telemetry & Cryptographic Identity',
            desc: 'Personal identity payloads are hashed using SHA-256 before ledger anchoring. Passport details are never stored in plain-text public ledgers.',
            icon: <Lock className="text-purple-400" size={24} />,
          },
          {
            title: 'Role-Based Access Control (RBAC)',
            desc: 'Only authorized Tourism Police officers and registered emergency dispatch command centers can view real-time location telemetry during active red-zone alerts or SOS distress triggers.',
            icon: <EyeOff className="text-blue-400" size={24} />,
          },
          {
            title: 'Minimal Data Retention & Purge Control',
            desc: 'Geo-location event logs are retained strictly for the duration of active travel itineraries and purged automatically following incident resolution.',
            icon: <FileText className="text-teal-400" size={24} />,
          },
        ].map((item, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex items-start gap-4 shadow-lg">
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 shrink-0">{item.icon}</div>
            <div className="space-y-1">
              <h3 className="font-bold text-lg text-white">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
