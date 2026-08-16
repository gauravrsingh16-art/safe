'use client';

import React, { useState } from 'react';
import { FileWarning, CheckCircle2, ShieldAlert, MapPin, Send, Clock, ShieldCheck } from 'lucide-react';
import { useSafety } from '@/context/SafetyContext';
import { MobileShell } from '@/components/layout/MobileShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function IncidentReportPage() {
  const { currentUser, touristLocation, incidents, reportUserIncident } = useSafety();

  const [category, setCategory] = useState('Scam / Fraud');
  const [description, setDescription] = useState('');
  const [createdIncidentId, setCreatedIncidentId] = useState<string | null>(null);
  const [showNewReportForm, setShowNewReportForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Find the active report in shared state (by explicitly created ID or latest tourist report)
  const liveIncident =
    incidents.find((i) => i.id === createdIncidentId) ||
    incidents.find((i) => i.touristId === currentUser.id && i.id.startsWith('INC-REP')) ||
    null;

  const categories = [
    'Scam / Fraud',
    'Theft / Pickpocket',
    'Harassment',
    'Accident / Collision',
    'Medical Need',
    'Unsafe Location',
    'Lost Person',
    'Suspicious Activity',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const inc = reportUserIncident(category, description);
      setCreatedIncidentId(inc.id);
      setShowNewReportForm(false);
    }, 400);
  };

  return (
    <MobileShell title="Report Incident" subtitle="Community Safety & Police Assistance">
      <div className="p-4 space-y-5">
        
        {!showNewReportForm && liveIncident ? (
          <Card className="p-6 bg-white border border-slate-200 shadow-sm rounded-2xl space-y-4 text-center">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle2 size={32} />
            </div>

            <div className="space-y-1">
              <h3 className="font-extrabold text-lg text-slate-900">Incident Report Logged</h3>
              <p className="text-xs text-slate-500 font-mono">Report ID: {liveIncident.id}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl space-y-2.5 text-xs text-left border border-slate-200/60">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Category</span>
                <span className="font-bold text-slate-900">{liveIncident.notes?.split(']: ')[1]?.split(' — ')[0] || category}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Command Status</span>
                <span className={`font-black px-2 py-0.5 rounded text-[11px] ${
                  liveIncident.status === 'RESOLVED'
                    ? 'bg-emerald-100 text-emerald-800'
                    : liveIncident.status === 'RESPONDING'
                    ? 'bg-blue-100 text-blue-800 animate-pulse'
                    : 'bg-amber-100 text-amber-900'
                }`}>
                  {liveIncident.status === 'DETECTED' ? 'ASSIGNED TO POLICE HQ' : liveIncident.status}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Assigned Unit</span>
                <span className="font-bold text-blue-700">{liveIncident.responseUnit || 'Indore District RRU-02'}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">GPS Telemetry</span>
                <span className="font-mono font-medium text-slate-700">
                  {liveIncident.location.lat.toFixed(4)}, {liveIncident.location.lng.toFixed(4)}
                </span>
              </div>
            </div>

            {liveIncident.status === 'RESOLVED' && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-medium flex items-center justify-center gap-2">
                <ShieldCheck size={18} className="text-emerald-600 shrink-0" />
                <span>Authority confirmed incident resolution & tourist safety.</span>
              </div>
            )}

            <Button
              onClick={() => {
                setCreatedIncidentId(null);
                setShowNewReportForm(true);
              }}
              variant="outline"
              size="sm"
              className="w-full font-bold border-slate-300"
            >
              Submit Another Report
            </Button>
          </Card>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Card className="p-4 bg-white border border-slate-200 shadow-sm rounded-2xl space-y-3">
              <label className="text-xs font-bold text-slate-800 block">
                Select Incident Category
              </label>

              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`p-2.5 rounded-xl text-xs font-semibold text-left transition-all border ${
                      category === cat
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </Card>

            <Card className="p-4 bg-white border border-slate-200 shadow-sm rounded-2xl space-y-2">
              <label className="text-xs font-bold text-slate-800 block">
                Incident Description & Details
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what happened, nearby landmarks, or suspicious activity..."
                rows={4}
                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 outline-none text-slate-900"
              />
            </Card>

            <Button
              type="submit"
              isLoading={isSubmitting}
              variant="primary"
              size="lg"
              className="w-full font-bold py-3.5 text-sm shadow-sm"
              rightIcon={<Send size={16} />}
            >
              Submit Report to Police HQ
            </Button>
          </form>
        )}
      </div>
    </MobileShell>
  );
}
