'use client';

import React from 'react';
import { Incident, IncidentStatus } from '@/types';
import { ShieldAlert, Bell, Zap, CheckCircle2 } from 'lucide-react';

interface IncidentTimelineProps {
  incident: Incident;
  onRespond?: (id: string) => void;
  onResolve?: (id: string) => void;
}

const STAGES: { status: IncidentStatus; label: string; subtext: string; icon: React.ReactNode }[] = [
  {
    status: 'DETECTED',
    label: 'DETECTED',
    subtext: 'Geo-fence anomaly detected by system telemetry',
    icon: <ShieldAlert className="w-5 h-5 text-red-400" />,
  },
  {
    status: 'ALERTED',
    label: 'ALERTED',
    subtext: 'Tourist and central authority command notified',
    icon: <Bell className="w-5 h-5 text-amber-400" />,
  },
  {
    status: 'RESPONDING',
    label: 'RESPONDING',
    subtext: 'Rapid Response Patrol Unit dispatched en route',
    icon: <Zap className="w-5 h-5 text-blue-400" />,
  },
  {
    status: 'RESOLVED',
    label: 'RESOLVED',
    subtext: 'Incident safely closed & tourist status restored',
    icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
  },
];

export const IncidentTimeline: React.FC<IncidentTimelineProps> = ({ incident, onRespond, onResolve }) => {
  const getStageIndex = (status: IncidentStatus) => {
    switch (status) {
      case 'DETECTED':
        return 0;
      case 'ALERTED':
        return 1;
      case 'RESPONDING':
        return 2;
      case 'RESOLVED':
        return 3;
      default:
        return 0;
    }
  };

  const currentIndex = getStageIndex(incident.status);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white space-y-6 font-sans">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <span className="text-[10px] font-mono text-slate-400 uppercase">Incident ID: {incident.id}</span>
          <h4 className="font-extrabold text-lg text-slate-100">{incident.touristName}</h4>
          <p className="text-xs text-slate-400">Zone: {incident.zoneName}</p>
        </div>

        <div className="text-right">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
              incident.status === 'RESOLVED'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                : incident.status === 'RESPONDING'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40 animate-pulse'
                : 'bg-red-500/20 text-red-400 border border-red-500/40 animate-pulse'
            }`}
          >
            {incident.status}
          </span>
          <span className="block text-[10px] text-slate-500 mt-1 font-mono">
            {new Date(incident.updatedTimestamp).toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Visual Timeline Stepper */}
      <div className="relative">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative z-10">
          {STAGES.map((stage, idx) => {
            const isCompleted = idx <= currentIndex;
            const isCurrent = idx === currentIndex;

            return (
              <div
                key={stage.status}
                className={`p-4 rounded-2xl border transition-all duration-300 ${
                  isCurrent
                    ? 'bg-slate-800 border-blue-500/80 shadow-lg scale-102'
                    : isCompleted
                    ? 'bg-slate-900/90 border-slate-700'
                    : 'bg-slate-950/50 border-slate-850 opacity-40'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      isCompleted ? 'bg-slate-800 border border-slate-700' : 'bg-slate-950'
                    }`}
                  >
                    {stage.icon}
                  </div>
                  <span className="font-bold text-xs tracking-wider uppercase text-slate-200">
                    {stage.label}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">{stage.subtext}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons for Authority */}
      {incident.status !== 'RESOLVED' && (
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
          {(incident.status === 'DETECTED' || incident.status === 'ALERTED') && onRespond && (
            <button
              onClick={() => onRespond(incident.id)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow transition"
            >
              Dispatch Response Unit
            </button>
          )}

          {onResolve && (
            <button
              onClick={() => onResolve(incident.id)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition"
            >
              Mark Incident as Resolved
            </button>
          )}
        </div>
      )}
    </div>
  );
};
