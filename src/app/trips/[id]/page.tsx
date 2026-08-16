'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  Luggage,
  ShieldCheck,
  QrCode,
  MapPin,
  Calendar,
  Users,
  Compass,
  Utensils,
  BookOpen,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Landmark,
  Radio,
} from 'lucide-react';
import { useSafety } from '@/context/SafetyContext';
import { MobileShell } from '@/components/layout/MobileShell';
import { INITIAL_TRIPS } from '@/lib/mockData';
import { getCityDataset, generateCityAIItinerary } from '@/lib/cityData';
import { MapComponent } from '@/components/MapComponent';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function TripDetailPage() {
  const params = useParams();
  const { currentUser, trips, activeTrip } = useSafety();
  const [activeTab, setActiveTab] = useState<'PASS' | 'MAP' | 'ITINERARY' | 'PLACES' | 'DINING'>('PASS');

  const trip =
    trips.find((t) => t.id === params.id) ||
    INITIAL_TRIPS.find((t) => t.id === params.id) ||
    activeTrip || {
      id: String(params.id || 'TRIP-DEMO'),
      touristId: currentUser.id,
      destination: 'Mumbai, Maharashtra',
      startDate: new Date().toISOString().slice(0, 10),
      endDate: new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10),
      durationDays: 5,
      travelersCount: 2,
      status: 'ACTIVE' as const,
      interests: ['Heritage', 'Culture', 'Local Eats'],
      tripPassCode: `PASS-${String(params.id || 'DEMO').slice(-4)}`,
      riskStatus: 'LOW' as const,
    };

  // Get city dataset & dynamic AI itinerary for this trip's destination
  const cityData = getCityDataset(trip.destination);
  const cityItinerary = generateCityAIItinerary(cityData.cityCode, trip.interests);

  return (
    <MobileShell title="Trip Details & Pass" subtitle={trip.destination}>
      <div className="p-4 space-y-4">
        
        {/* Back Link */}
        <Link href="/trips" className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-900">
          <ArrowLeft size={14} /> Back to Trips
        </Link>

        {/* Tab Navigation */}
        <div className="flex rounded-2xl bg-slate-200/80 p-1 font-bold text-xs overflow-x-auto no-scrollbar">
          {[
            { id: 'PASS', label: 'Trip Pass' },
            { id: 'MAP', label: 'Safety Map' },
            { id: 'ITINERARY', label: 'AI Plan' },
            { id: 'PLACES', label: 'Places' },
            { id: 'DINING', label: 'Dining' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 py-2 px-2 rounded-xl transition-all whitespace-nowrap text-center ${
                activeTab === tab.id
                  ? 'bg-white text-indigo-600 shadow-xs font-extrabold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: TRIP PASS */}
        {activeTab === 'PASS' && (
          <div className="space-y-4">
            {/* Visual Digital Pass Card */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 text-slate-900 shadow-xs space-y-5 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] font-mono font-bold text-indigo-600 uppercase tracking-widest block">
                    OFFICIAL TOURIST TRIP PASS
                  </span>
                  <h2 className="text-lg font-extrabold tracking-tight text-slate-900 uppercase">{trip.destination.split(',')[0]} TRIP PASS</h2>
                </div>
                <Badge variant="safe" className="bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono text-[10px]">
                  VERIFIED PASS
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-medium">Tourist Name</span>
                  <span className="font-extrabold text-slate-900 text-sm">{currentUser.name}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-medium">Safe Yatra ID</span>
                  <span className="font-mono font-bold text-indigo-700">{currentUser.safeYatraId}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-medium">Validity Period</span>
                  <span className="font-semibold text-slate-800">{trip.startDate} → {trip.endDate}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-medium">Pass Code</span>
                  <span className="font-mono font-bold text-emerald-700">{trip.tripPassCode}</span>
                </div>
              </div>

              {/* QR Code Container */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-extrabold">
                    <ShieldCheck size={16} />
                    <span>Geo-Safety Active ({cityData.cityName})</span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-mono max-w-[200px]">
                    Scannable by police & verified hotel desks in {cityData.cityName}.
                  </p>
                </div>

                <div className="w-18 h-18 bg-white p-1.5 rounded-xl flex items-center justify-center border border-slate-200 shadow-xs">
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
                  </svg>
                </div>
              </div>
            </div>

            {/* Destination Safety Status Card */}
            <Card className="p-4 space-y-2 bg-white border border-slate-200 shadow-xs rounded-2xl text-xs">
              <h4 className="font-extrabold text-slate-900 flex items-center gap-1.5">
                <Sparkles size={16} className="text-amber-500" /> {cityData.cityName} Safety Radar
              </h4>
              <p className="text-slate-600 leading-relaxed">
                {cityData.cityName} is monitored under <strong>Verified High-Safety Tourist Telemetry</strong> with {cityData.safetyZones.length} active geo-fenced safety corridors and 24/7 Police patrol.
              </p>
              <Button
                onClick={() => setActiveTab('MAP')}
                variant="outline"
                size="sm"
                className="w-full text-xs font-bold text-indigo-700 border-indigo-200 hover:bg-indigo-50 mt-1"
                leftIcon={<MapPin size={14} />}
              >
                View {cityData.cityName} Interactive Safety Map
              </Button>
            </Card>
          </div>
        )}

        {/* TAB 2: INTERACTIVE SAFETY MAP WITH ZONES */}
        {activeTab === 'MAP' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-emerald-600 animate-pulse" />
                <h3 className="font-extrabold text-slate-900 text-sm">{cityData.cityName} Safety Zones</h3>
              </div>
              <Badge variant="safe">{cityData.safetyZones.length} Active Zones</Badge>
            </div>

            {/* Enlarged Map Component */}
            <div className="h-[400px] rounded-2xl overflow-hidden border border-slate-200 shadow-xs relative">
              <MapComponent
                center={cityData.center}
                zoom={13}
                touristLocation={cityData.center}
                currentZoneType="SAFE"
                safetyZones={cityData.safetyZones}
              />
            </div>

            {/* Zone List Breakdown */}
            <div className="space-y-2 pt-1">
              {cityData.safetyZones.map((z) => (
                <Card key={z.id} className="p-3 bg-white border border-slate-200 shadow-xs rounded-xl text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-slate-900 flex items-center gap-1.5">
                      <span>{z.type === 'RED' ? '🚨' : z.type === 'WARNING' ? '⚡' : '🟢'}</span>
                      <span>{z.name}</span>
                    </span>
                    <Badge variant={z.type === 'RED' ? 'danger' : z.type === 'WARNING' ? 'warning' : 'safe'}>
                      Risk: {z.riskScore}/100
                    </Badge>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{z.reason}</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: DYNAMIC AI ITINERARY */}
        {activeTab === 'ITINERARY' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 text-base">AI Suggested Day Plan for {cityData.cityName}</h3>
              <Badge variant="safe" className="bg-emerald-50 text-emerald-800 border-emerald-200">AI Optimized</Badge>
            </div>

            {cityItinerary.map((day) => (
              <Card key={day.dayNumber} className="p-4 bg-white border border-slate-200 shadow-xs rounded-2xl space-y-3">
                <div className="border-b border-slate-100 pb-2">
                  <span className="text-[10px] font-mono font-bold text-indigo-600 block uppercase">
                    DAY {day.dayNumber}
                  </span>
                  <h4 className="font-extrabold text-sm text-slate-900">{day.title}</h4>
                </div>

                <div className="space-y-3">
                  {day.activities.map((act, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs border-l-2 border-indigo-500 pl-3">
                      <div className="shrink-0 w-16 font-mono font-bold text-slate-500 text-[11px]">{act.time}</div>
                      <div className="space-y-0.5">
                        <span className="font-bold text-slate-900 block">{act.title}</span>
                        <span className="text-slate-500 text-[11px] block">📍 {act.location}</span>
                        {act.safetyNote && (
                          <span className="inline-block text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full mt-1">
                            🛡️ {act.safetyNote}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* TAB 4: CITY PLACES / SIGHTS */}
        {activeTab === 'PLACES' && (
          <div className="space-y-3">
            <h3 className="font-extrabold text-slate-900 text-base">Verified Safe Sights in {cityData.cityName}</h3>
            {cityData.sights.map((place) => (
              <Card key={place.id} className="p-4 bg-white border border-slate-200 shadow-xs rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-sm text-slate-900">{place.name}</h4>
                  <Badge variant={place.zoneType === 'SAFE' ? 'safe' : 'warning'}>
                    {place.safetyStatus || 'Verified Safe'}
                  </Badge>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{place.description}</p>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-1 border-t border-slate-100">
                  <span>Best Time: {place.bestTimeToVisit}</span>
                  <span className="text-amber-500 font-bold">⭐ {place.rating} / 5</span>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* TAB 5: CITY SAFE DINING */}
        {activeTab === 'DINING' && (
          <div className="space-y-3">
            <h3 className="font-extrabold text-slate-900 text-base">Verified Safe Dining in {cityData.cityName}</h3>
            {cityData.safeDining.map((rst) => (
              <Card key={rst.id} className="p-4 bg-white border border-slate-200 shadow-xs rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-sm text-slate-900">{rst.name}</h4>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    Hygiene Score: {rst.hygieneScore}%
                  </span>
                </div>
                <p className="text-xs text-slate-500">{rst.cuisine} • {rst.address}</p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {rst.popularDishes.map((dish) => (
                    <span key={dish} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-medium">
                      🍲 {dish}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </MobileShell>
  );
}
