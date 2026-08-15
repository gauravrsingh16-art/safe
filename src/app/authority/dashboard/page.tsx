'use client';

import React, { useEffect, useState } from 'react';
import { useSafety } from '@/context/SafetyContext';
import { MapComponent } from '@/components/MapComponent';
import { IncidentTimeline } from '@/components/IncidentTimeline';
import { LiveTouristTelemetry } from '@/types';
import {
  ShieldAlert,
  ShieldCheck,
  PhoneCall,
  Users,
  AlertTriangle,
  Radio,
  Clock,
  RefreshCw,
  Siren,
  Building2,
  TrendingUp,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export default function AuthorityDashboard() {
  const {
    touristLocation,
    currentZoneType,
    safetyZones,
    incidents,
    activeIncident,
    respondToIncident,
    resolveIncident,
    triggerRedZoneSimulation,
    resetDemoState,
    currentUser,
  } = useSafety();

  const [liveTourists, setLiveTourists] = useState<LiveTouristTelemetry[]>([]);
  const [isPolling, setIsPolling] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchLiveTelemetry = async () => {
      try {
        setIsPolling(true);
        const res = await fetch('/api/authority/tourists/live');
        const data = await res.json();
        if (isMounted && data.success && Array.isArray(data.tourists)) {
          setLiveTourists(data.tourists);
        }
      } catch {
        // Fallback
      } finally {
        if (isMounted) setIsPolling(false);
      }
    };

    fetchLiveTelemetry();
    const interval = setInterval(fetchLiveTelemetry, 5000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const activeIncidentsList = incidents.filter((i) => i.status !== 'RESOLVED');
  const criticalIncident = activeIncidentsList.find((i) => i.severity === 'CRITICAL') || activeIncident;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-extrabold uppercase tracking-wider">
              COMMAND CENTER • POLICE & TOURISM DISPATCH
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
            Authority Command HQ
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold flex items-center gap-2">
            <Radio size={14} className="text-emerald-500 animate-pulse" />
            <span>Officer: {currentUser.name}</span>
          </div>
          <Button onClick={resetDemoState} variant="outline" size="sm">
            Reset State
          </Button>
        </div>
      </div>

      {/* Requirement 15 KPI Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        
        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">ACTIVE TOURISTS</span>
            <Users size={18} className="text-blue-500" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-black text-slate-900 dark:text-white">1,248</span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5">
              <TrendingUp size={12} /> +12%
            </span>
          </div>
        </Card>

        <Card className="p-4 space-y-2 border-emerald-500/30">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">SAFE</span>
            <ShieldCheck size={18} className="text-emerald-500" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400">1,187</span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">95.1%</span>
          </div>
        </Card>

        <Card className="p-4 space-y-2 border-amber-500/30">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">WARNING</span>
            <AlertTriangle size={18} className="text-amber-500" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-black text-amber-600 dark:text-amber-400">54</span>
            <span className="text-xs text-amber-600 dark:text-amber-400 font-bold">4.3%</span>
          </div>
        </Card>

        <Card className="p-4 space-y-2 border-red-500/40">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">RED ZONE</span>
            <ShieldAlert size={18} className="text-red-500" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-black text-red-600 dark:text-red-500">7</span>
            <Badge variant="danger">High Priority</Badge>
          </div>
        </Card>

        <Card className="p-4 space-y-2 border-red-600">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">ACTIVE SOS</span>
            <Siren size={18} className="text-red-600 animate-pulse" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-black text-red-600 animate-pulse">2</span>
            <Badge variant="danger" pulse={true}>CRITICAL</Badge>
          </div>
        </Card>

      </div>

      {/* Main Command Center Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Large Monitoring Map (7 Cols) */}
        <Card className="lg:col-span-7 p-6 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Building2 size={20} className="text-blue-500" />
              <h2 className="text-lg font-black text-slate-900 dark:text-white">Command Center Live Map</h2>
            </div>

            <div className="flex items-center gap-2">
              <Button onClick={triggerRedZoneSimulation} variant="danger" size="sm">
                Inject Red Zone Alert
              </Button>
            </div>
          </div>

          <div className="h-[460px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-inner">
            <MapComponent
              center={touristLocation}
              zoom={14}
              touristLocation={touristLocation}
              currentZoneType={currentZoneType}
              safetyZones={safetyZones}
              isAuthorityView={true}
            />
          </div>
        </Card>

        {/* Right Side: Critical Incidents Queue (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {criticalIncident ? (
            <IncidentTimeline
              incident={criticalIncident}
              onRespond={respondToIncident}
              onResolve={resolveIncident}
            />
          ) : (
            <Card className="p-6 text-center space-y-2">
              <ShieldCheck size={36} className="text-emerald-500 mx-auto" />
              <h3 className="font-bold text-slate-900 dark:text-white text-base">All Zones Monitored & Safe</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">No active unresolved emergency dispatches.</p>
            </Card>
          )}

          {/* Incident Feed List */}
          <Card className="p-6 space-y-4">
            <h3 className="font-extrabold text-slate-900 dark:text-white text-base">Critical Incidents Feed</h3>
            <div className="space-y-3 max-h-72 overflow-y-auto">
              {incidents.map((inc) => (
                <div
                  key={inc.id}
                  className={`p-3.5 rounded-2xl border transition ${
                    inc.status === 'RESOLVED'
                      ? 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 opacity-60'
                      : 'bg-red-500/10 border-red-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-extrabold text-slate-900 dark:text-white">{inc.touristName}</span>
                    <Badge variant={inc.status === 'RESOLVED' ? 'safe' : 'danger'}>
                      {inc.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{inc.zoneName}</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono mt-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                    <span>{inc.id}</span>
                    <span>{new Date(inc.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>

    </div>
  );
}
