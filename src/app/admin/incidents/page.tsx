'use client';

import React, { useState } from 'react';
import { AdminHeaderNav } from '@/components/layout/AdminHeaderNav';
import { useSafety } from '@/context/SafetyContext';
import { AlertTriangle, Sparkles, CheckCircle2, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function AdminIncidentsPage() {
  const { incidents, respondToIncident, resolveIncident } = useSafety();
  const [filterSeverity, setFilterSeverity] = useState<string>('ALL');

  const filteredIncidents = incidents.filter((inc) =>
    filterSeverity === 'ALL' ? true : inc.severity === filterSeverity
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12">
      <AdminHeaderNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono font-extrabold text-blue-600 uppercase tracking-widest block">
              DISPATCH COMMAND
            </span>
            <h1 className="text-2xl font-black text-slate-900">Incident Priority Management</h1>
          </div>

          {/* Severity Filter */}
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-slate-500" />
            <div className="flex gap-1 bg-white p-1 rounded-xl border border-slate-200 text-xs font-bold shadow-xs">
              {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map((sev) => (
                <button
                  key={sev}
                  onClick={() => setFilterSeverity(sev)}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    filterSeverity === sev
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* AI Priority Banner */}
        <Card className="p-4 bg-gradient-to-r from-red-50 via-slate-50 to-indigo-50 border-red-200 space-y-1.5 rounded-2xl shadow-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-red-600" />
            <h3 className="font-extrabold text-slate-900 text-sm">AI Incident Prioritization Active</h3>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed font-medium">
            Incidents are dynamically ranked by tourist proximity to high-risk zones, SOS distress triggers, and automated telemetry breach alerts.
          </p>
        </Card>

        {/* Incidents List */}
        <div className="space-y-4">
          {filteredIncidents.map((inc) => (
            <Card key={inc.id} className="p-5 bg-white border-slate-200 space-y-4 shadow-xs rounded-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                      inc.severity === 'CRITICAL'
                        ? 'bg-red-100 text-red-700 border border-red-300 animate-pulse'
                        : 'bg-amber-100 text-amber-800 border border-amber-300'
                    }`}
                  >
                    <AlertTriangle size={20} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">{inc.zoneName}</h3>
                    <span className="text-xs font-mono text-slate-500">{inc.id} • {new Date(inc.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>

                <Badge variant={inc.severity === 'CRITICAL' ? 'danger' : 'warning'}>
                  {inc.severity} PRIORITY
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs text-slate-800 font-sans">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-mono">Tourist Name</span>
                  <span className="font-bold text-slate-900">{inc.touristName}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-mono">Emergency Phone</span>
                  <span className="font-mono font-bold text-blue-600">{inc.touristPhone}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-mono">Current Status</span>
                  <span className="font-mono font-bold text-emerald-700">{inc.status}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-mono">Assigned Unit</span>
                  <span className="font-semibold text-slate-800">{inc.responseUnit || 'Unassigned'}</span>
                </div>
              </div>

              <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 font-medium leading-relaxed">
                {inc.notes}
              </p>

              {/* Action Bar */}
              <div className="flex items-center justify-end gap-3 pt-2">
                {inc.status !== 'RESOLVED' ? (
                  <>
                    {inc.status !== 'RESPONDING' && (
                      <Button onClick={() => respondToIncident(inc.id)} variant="primary" size="sm" className="font-bold text-xs">
                        Dispatch Patrol Unit
                      </Button>
                    )}
                    <Button onClick={() => resolveIncident(inc.id)} variant="safe" size="sm" className="font-bold text-xs">
                      Mark Resolved
                    </Button>
                  </>
                ) : (
                  <span className="text-xs font-mono text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 size={16} /> INCIDENT RESOLVED & ARCHIVED
                  </span>
                )}
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
