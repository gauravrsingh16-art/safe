'use client';

import React from 'react';
import { AdminHeaderNav } from '@/components/layout/AdminHeaderNav';
import { Sparkles, ShieldCheck } from 'lucide-react';
import { MOCK_AI_INSIGHTS } from '@/lib/mockData';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function AdminAIPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12">
      <AdminHeaderNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        <div>
          <span className="text-[11px] font-mono font-extrabold text-blue-600 uppercase tracking-widest block">
            AI RISK PREDICTION ENGINE
          </span>
          <h1 className="text-2xl font-black text-slate-900">AI Intelligence & Anomaly Panel</h1>
        </div>

        <div className="space-y-4">
          {MOCK_AI_INSIGHTS.map((item) => (
            <Card key={item.id} className="p-5 bg-white border-slate-200 space-y-3 shadow-xs rounded-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-extrabold text-slate-900 text-base">{item.title}</h3>
                </div>
                <Badge variant={item.level === 'HIGH' ? 'danger' : 'warning'}>
                  Confidence: {item.confidence}
                </Badge>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed font-medium">{item.summary}</p>

              <div className="bg-emerald-50/80 p-3 rounded-xl border border-emerald-200 text-xs text-emerald-900 space-y-1">
                <span className="font-mono font-bold text-[10px] text-emerald-700 uppercase block">
                  Recommended Authority Action
                </span>
                <p className="font-bold">{item.recommendation}</p>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
