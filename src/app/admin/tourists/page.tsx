'use client';

import React, { useState } from 'react';
import { AdminHeaderNav } from '@/components/layout/AdminHeaderNav';
import { useSafety } from '@/context/SafetyContext';
import { Users, Search, ShieldCheck, MapPin, Phone, Building2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function AdminTouristsPage() {
  const { currentUser, touristLocation } = useSafety();
  const [search, setSearch] = useState('');

  const mockTourists = [
    {
      id: currentUser.safeYatraId,
      name: currentUser.name,
      nationality: currentUser.nationality,
      phone: currentUser.phone,
      location: `${touristLocation.lat.toFixed(4)}, ${touristLocation.lng.toFixed(4)} (Live GPS Telemetry)`,
      riskScore: 86,
      status: 'PROTECTED',
      activeTrip: 'Verified Active Trip Pass',
    },
    {
      id: 'SY-9921-IND',
      name: 'Elena Rostova',
      nationality: 'Russia',
      phone: '+7 916 555 0192',
      location: '18.9220, 72.8347 (Colaba Promenade)',
      riskScore: 92,
      status: 'PROTECTED',
      activeTrip: 'Mumbai Coastal Tour',
    },
    {
      id: 'SY-4410-DEL',
      name: 'John Miller',
      nationality: 'USA',
      phone: '+1 415 555 2671',
      location: '28.6139, 77.2090 (Connaught Place)',
      riskScore: 78,
      status: 'CAUTION',
      activeTrip: 'Delhi Golden Triangle',
    },
    {
      id: 'SY-7712-BLR',
      name: 'Aarav Sharma',
      nationality: 'India',
      phone: '+91 98765 43210',
      location: '12.9784, 77.6408 (Indiranagar 100ft Rd)',
      riskScore: 95,
      status: 'PROTECTED',
      activeTrip: 'Bengaluru Tech & Heritage',
    },
  ];

  const filteredTourists = mockTourists.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase()) ||
      t.nationality.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12">
      <AdminHeaderNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono font-extrabold text-blue-600 uppercase tracking-widest block">
              REAL-TIME MONITORING
            </span>
            <h1 className="text-2xl font-black text-slate-900">Active Tourist Directory</h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search tourist name or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 pr-4 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500 w-64 shadow-xs"
              />
            </div>
            <Badge variant="safe">{filteredTourists.length} Active Telemetry Signals</Badge>
          </div>
        </div>

        {/* Tourist Roster Cards */}
        <div className="space-y-3">
          {filteredTourists.map((t) => (
            <Card key={t.id} className="p-4 bg-white border-slate-200 space-y-3 shadow-xs rounded-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center font-extrabold text-blue-600">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">{t.name}</h3>
                    <span className="text-xs font-mono text-slate-500">{t.id} • {t.nationality}</span>
                  </div>
                </div>

                <Badge variant={t.riskScore > 80 ? 'safe' : 'warning'} className="font-mono">
                  Safety Score: {t.riskScore}/100
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-2 border-t border-slate-100 text-slate-700 font-sans">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-mono font-bold">Current Location</span>
                  <span className="font-mono font-bold text-blue-600 flex items-center gap-1">
                    <MapPin size={13} /> {t.location}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-mono font-bold">Active Trip</span>
                  <span className="font-semibold text-slate-800">{t.activeTrip}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-mono font-bold">Emergency Contact</span>
                  <span className="font-mono font-semibold text-slate-700 flex items-center gap-1">
                    <Phone size={13} /> {t.phone}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
