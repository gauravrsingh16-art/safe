'use client';

import React, { useState } from 'react';
import { AdminHeaderNav } from '@/components/layout/AdminHeaderNav';
import { useSafety } from '@/context/SafetyContext';
import { MapComponent } from '@/components/MapComponent';
import { CITY_DATASETS } from '@/lib/cityData';
import { Radio, Users, ShieldAlert, Layers, Building2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function AdminLiveMapPage() {
  const { touristLocation, currentZoneType, safetyZones } = useSafety();
  const [selectedDistrictKey, setSelectedDistrictKey] = useState<string>('mumbai');

  const currentDistrict = CITY_DATASETS[selectedDistrictKey] || CITY_DATASETS['mumbai'];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12">
      <AdminHeaderNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-4">
        
        {/* Title & 6-District Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono font-extrabold text-blue-600 uppercase tracking-widest block">
              LIVE RADAR MONITORING
            </span>
            <h1 className="text-2xl font-black text-slate-900">{currentDistrict.cityName} Telemetry Map</h1>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {Object.entries(CITY_DATASETS).map(([key, dataset]) => (
              <button
                key={key}
                onClick={() => setSelectedDistrictKey(key)}
                className={`py-1.5 px-3 rounded-xl text-xs font-extrabold transition shrink-0 flex items-center gap-1.5 border ${
                  selectedDistrictKey === key
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Building2 size={13} />
                <span>{dataset.cityName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Enlarged Full Map View */}
        <Card className="p-4 bg-white border-slate-200 space-y-3 shadow-xs rounded-2xl">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-emerald-600 animate-pulse" />
              <span className="text-xs font-mono font-bold text-slate-700">
                {currentDistrict.cityName} GPS Radar ({currentDistrict.safetyZones.length} Active Geo-Fence Zones)
              </span>
            </div>

            <Badge variant="safe">1,248 Streams Active</Badge>
          </div>

          <div className="h-[600px] rounded-xl overflow-hidden border border-slate-200">
            <MapComponent
              center={currentDistrict.center}
              zoom={13}
              touristLocation={currentDistrict.center}
              currentZoneType="SAFE"
              safetyZones={currentDistrict.safetyZones}
            />
          </div>
        </Card>
      </main>
    </div>
  );
}
