'use client';

import React, { useState } from 'react';
import { Compass, Sparkles, MapPin, ShieldCheck, Sun, Users, Utensils, Landmark, PhoneCall, Building2 } from 'lucide-react';
import { MobileShell } from '@/components/layout/MobileShell';
import { CITY_DATASETS } from '@/lib/cityData';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function ExplorePage() {
  const [selectedCityKey, setSelectedCityKey] = useState<string>('mumbai');
  const [activeTab, setActiveTab] = useState<'places' | 'dining' | 'helpline'>('places');

  const currentCity = CITY_DATASETS[selectedCityKey] || CITY_DATASETS['mumbai'];

  return (
    <MobileShell title="Explore City" subtitle="AI Travel Recommendations & Verified Safety">
      <div className="p-4 space-y-5">
        
        {/* City Selector Selector Carousel */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-mono uppercase font-bold text-slate-500 block px-1">
            SELECT TRIP DESTINATION (6 CITIES)
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {Object.entries(CITY_DATASETS).map(([key, dataset]) => (
              <button
                key={key}
                onClick={() => setSelectedCityKey(key)}
                className={`py-1.5 px-3 rounded-xl text-xs font-extrabold transition shrink-0 flex items-center gap-1.5 border ${
                  selectedCityKey === key
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Building2 size={12} />
                <span>{dataset.cityName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200">
          <button
            onClick={() => setActiveTab('places')}
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-extrabold transition flex items-center justify-center gap-1.5 ${
              activeTab === 'places'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Landmark size={14} />
            <span>Sights ({currentCity.sights.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('dining')}
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-extrabold transition flex items-center justify-center gap-1.5 ${
              activeTab === 'dining'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Utensils size={14} />
            <span>Dining ({currentCity.safeDining.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('helpline')}
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-extrabold transition flex items-center justify-center gap-1.5 ${
              activeTab === 'helpline'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PhoneCall size={14} />
            <span>Helplines ({currentCity.helplines.length})</span>
          </button>
        </div>

        {/* Weather & Crowd Density Widget */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-3 bg-white border border-slate-200 shadow-xs space-y-1 rounded-2xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-bold text-slate-500">Weather</span>
              <Sun size={18} className="text-amber-500" />
            </div>
            <span className="text-base font-extrabold text-slate-900 block">29°C Pleasant</span>
            <span className="text-[10px] text-slate-500 block">Clear skies in {currentCity.cityName}</span>
          </Card>

          <Card className="p-3 bg-white border border-slate-200 shadow-xs space-y-1 rounded-2xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-bold text-slate-500">Crowd Index</span>
              <Users size={18} className="text-emerald-600" />
            </div>
            <span className="text-base font-extrabold text-slate-900 block">Optimal</span>
            <span className="text-[10px] text-slate-500 block">Safe corridors verified</span>
          </Card>
        </div>

        {/* Tab Content: Places */}
        {activeTab === 'places' && (
          <div className="space-y-3">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center justify-between">
              <span>Verified Spots in {currentCity.cityName}</span>
              <span className="text-xs text-indigo-600 font-bold">{currentCity.sights.length} Verified</span>
            </h3>

            {currentCity.sights.map((place) => (
              <Card key={place.id} className="p-4 bg-white border border-slate-200 shadow-xs rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-sm text-slate-900">{place.name}</h4>
                  <Badge variant={place.zoneType === 'SAFE' ? 'safe' : 'warning'}>
                    {place.safetyStatus || 'Verified Safe'}
                  </Badge>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{place.description}</p>
                
                <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                  <div className="text-[11px] font-mono text-slate-500">
                    <span>⭐ {place.rating} / 5.0</span>
                  </div>

                  <Link href="/safety">
                    <Button variant="outline" size="sm" className="text-xs font-bold py-1 px-3 border-indigo-200 text-indigo-700 hover:bg-indigo-50" leftIcon={<MapPin size={14} />}>
                      View Safety Radar
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Tab Content: Dining */}
        {activeTab === 'dining' && (
          <div className="space-y-3">
            <h3 className="font-extrabold text-slate-900 text-sm">Hygiene & Safety Certified Dining ({currentCity.cityName})</h3>
            {currentCity.safeDining.map((rest) => (
              <Card key={rest.id} className="p-4 bg-white border border-slate-200 shadow-xs rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-sm text-slate-900">{rest.name}</h4>
                  <Badge variant="safe">Hygiene Certified</Badge>
                </div>
                <p className="text-xs text-slate-600">Cuisine: {rest.cuisine} • {rest.address}</p>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-1 border-t border-slate-100">
                  <span>Hygiene Score: {rest.hygieneScore}/100</span>
                  <span>⭐ {rest.rating} / 5.0</span>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Tab Content: Helplines */}
        {activeTab === 'helpline' && (
          <div className="space-y-3">
            <h3 className="font-extrabold text-slate-900 text-sm">Emergency Numbers in {currentCity.cityName}</h3>
            {currentCity.helplines.map((h) => (
              <Card key={h.id} className="p-4 bg-white border border-slate-200 shadow-xs rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900">{h.name}</h4>
                  <p className="text-xs text-slate-500">{h.address}</p>
                </div>
                <a
                  href={`tel:${h.phone}`}
                  className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition active:scale-95 shrink-0"
                >
                  <PhoneCall size={14} />
                  <span>{h.phone}</span>
                </a>
              </Card>
            ))}
          </div>
        )}
      </div>
    </MobileShell>
  );
}
