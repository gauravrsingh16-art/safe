'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AdminHeaderNav } from '@/components/layout/AdminHeaderNav';
import { useSafety } from '@/context/SafetyContext';
import {
  Users,
  AlertTriangle,
  ShieldAlert,
  CheckCircle2,
  Radio,
  Sparkles,
  MapPin,
  TrendingUp,
  Layers,
  Building2,
} from 'lucide-react';
import { MapComponent } from '@/components/MapComponent';
import { CITY_DATASETS } from '@/lib/cityData';
import { MOCK_AI_INSIGHTS } from '@/lib/mockData';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function AdminDashboardPage() {
  const { touristLocation, currentZoneType, safetyZones, incidents, respondToIncident, resolveIncident } = useSafety();
  const [selectedDistrictKey, setSelectedDistrictKey] = useState<string>('mumbai');

  const currentDistrict = CITY_DATASETS[selectedDistrictKey] || CITY_DATASETS['mumbai'];
  const activeIncidents = incidents.filter((i) => i.status !== 'RESOLVED');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white pb-16">
      <AdminHeaderNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        
        {/* Header Title & District Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono font-extrabold text-blue-600 uppercase tracking-widest block">
              REAL-TIME DISPATCH MONITORING HQ
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {currentDistrict.cityName} District Command HQ
            </h1>
          </div>

          {/* 6-District Switcher Carousel */}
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

        {/* Top Analytics Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
          <Card className="p-4 bg-white border-slate-200 shadow-xs space-y-1">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[10px] font-mono uppercase font-bold">Active Tourists</span>
              <Users size={16} className="text-blue-600" />
            </div>
            <span className="text-2xl font-black text-slate-900">1,248</span>
            <span className="text-[10px] text-emerald-700 font-bold block">↑ +14% live radar</span>
          </Card>

          <Card className="p-4 bg-white border-slate-200 shadow-xs space-y-1">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[10px] font-mono uppercase font-bold">Active Incidents</span>
              <AlertTriangle size={16} className="text-red-600" />
            </div>
            <span className="text-2xl font-black text-red-600">{activeIncidents.length}</span>
            <span className="text-[10px] text-red-700 font-bold block">Requires Dispatch</span>
          </Card>

          <Card className="p-4 bg-white border-slate-200 shadow-xs space-y-1">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[10px] font-mono uppercase font-bold">Critical SOS</span>
              <ShieldAlert size={16} className="text-rose-600" />
            </div>
            <span className="text-2xl font-black text-rose-600">
              {incidents.filter((i) => i.severity === 'CRITICAL' && i.status !== 'RESOLVED').length}
            </span>
            <span className="text-[10px] text-rose-700 font-bold block">High Priority</span>
          </Card>

          <Card className="p-4 bg-white border-slate-200 shadow-xs space-y-1">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[10px] font-mono uppercase font-bold">Open Reports</span>
              <TrendingUp size={16} className="text-amber-600" />
            </div>
            <span className="text-2xl font-black text-amber-600">3</span>
            <span className="text-[10px] text-slate-500 block font-medium">Under Audit</span>
          </Card>

          <Card className="p-4 bg-white border-slate-200 shadow-xs space-y-1">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[10px] font-mono uppercase font-bold">Resolved Today</span>
              <CheckCircle2 size={16} className="text-emerald-600" />
            </div>
            <span className="text-2xl font-black text-emerald-600">14</span>
            <span className="text-[10px] text-emerald-700 font-bold block">100% Response</span>
          </Card>

          <Card className="p-4 bg-white border-slate-200 shadow-xs space-y-1">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[10px] font-mono uppercase font-bold">Hazard Zones</span>
              <Layers size={16} className="text-indigo-600" />
            </div>
            <span className="text-2xl font-black text-indigo-600">
              {currentDistrict.safetyZones.filter((z) => z.type === 'RED').length}
            </span>
            <span className="text-[10px] text-slate-500 block font-medium">Active Boundaries</span>
          </Card>
        </div>

        {/* Middle Section: Live Telemetry Map & AI Queue */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Live Telemetry Map */}
          <div className="lg:col-span-7 space-y-3">
            <Card className="p-4 bg-white border-slate-200 space-y-3 shadow-xs rounded-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Radio className="w-4 h-4 text-emerald-600 animate-pulse" />
                  <h3 className="font-extrabold text-slate-900 text-base">
                    {currentDistrict.cityName} Tourist Location Telemetry
                  </h3>
                </div>
                <Link href="/admin/map" className="text-xs font-bold text-blue-600 hover:underline">
                  Full Map View →
                </Link>
              </div>

              <div className="h-[380px] rounded-xl overflow-hidden border border-slate-200">
                <MapComponent
                  center={currentDistrict.center}
                  zoom={13}
                  touristLocation={currentDistrict.center}
                  currentZoneType="SAFE"
                  safetyZones={currentDistrict.safetyZones}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600 px-1 pt-1 font-mono">
                <span>District GPS Center: {currentDistrict.center.lat.toFixed(4)}, {currentDistrict.center.lng.toFixed(4)}</span>
                <span className="text-emerald-700 font-bold">● {currentDistrict.safetyZones.length} Geo-Zones Active</span>
              </div>
            </Card>
          </div>

          {/* AI Priority Queue Panel */}
          <div className="lg:col-span-5 space-y-3">
            <Card className="p-5 bg-white border-slate-200 space-y-4 shadow-xs rounded-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <h3 className="font-extrabold text-slate-900 text-base">AI Priority Incident Queue</h3>
                </div>
                <Badge variant="warning" className="font-mono text-[10px]">
                  AI DISPATCH
                </Badge>
              </div>

              <div className="space-y-3">
                {incidents.slice(0, 4).map((inc) => (
                  <div
                    key={inc.id}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900">{inc.touristName}</span>
                      <Badge variant={inc.severity === 'CRITICAL' ? 'danger' : 'warning'}>
                        {inc.severity}
                      </Badge>
                    </div>

                    <p className="text-slate-600 text-[11px] font-medium leading-relaxed">{inc.notes}</p>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-200">
                      <span className="font-mono text-[10px] text-slate-500">Status: {inc.status}</span>

                      {inc.status !== 'RESOLVED' && (
                        <div className="flex items-center gap-1.5">
                          {inc.status === 'DETECTED' || inc.status === 'ALERTED' ? (
                            <Button
                              onClick={() => respondToIncident(inc.id)}
                              variant="primary"
                              size="sm"
                              className="text-[10px] py-1 px-2.5 font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                            >
                              Dispatch Unit
                            </Button>
                          ) : (
                            <Button
                              onClick={() => resolveIncident(inc.id)}
                              variant="safe"
                              size="sm"
                              className="text-[10px] py-1 px-2.5 font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg"
                            >
                              Resolve Incident
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/admin/incidents" className="block pt-1">
                <Button variant="outline" size="sm" className="w-full text-xs font-bold text-slate-700 border-slate-300 hover:bg-slate-50">
                  Manage All Incidents ({incidents.length}) →
                </Button>
              </Link>
            </Card>
          </div>
        </div>

        {/* AI Anomaly Insights Banner */}
        <Card className="p-5 bg-gradient-to-r from-blue-50 via-slate-50 to-indigo-50 border-blue-200 space-y-3 rounded-2xl">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <h3 className="font-extrabold text-slate-900 text-base">AI Safety Intelligence Anomaly Summary</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {MOCK_AI_INSIGHTS.map((insight) => (
              <div key={insight.id} className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1 shadow-xs">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-900 text-xs">{insight.title}</span>
                  <span className="font-mono text-[10px] text-amber-700 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                    {insight.confidence}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed font-medium">{insight.summary}</p>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
}
