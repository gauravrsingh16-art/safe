'use client';

import React from 'react';
import { AdminHeaderNav } from '@/components/layout/AdminHeaderNav';
import { BarChart3, TrendingUp, Clock, ShieldCheck, Activity, Users } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function AdminAnalyticsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-12">
      <AdminHeaderNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-mono font-bold text-blue-400 uppercase tracking-widest block">
              ANALYTICS & SAFETY INSIGHTS
            </span>
            <h1 className="text-2xl font-black text-white">District Safety Trends & Telemetry</h1>
          </div>

          <Badge variant="safe">Live Aggregate Metrics</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-5 bg-slate-900 border border-slate-800 space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-white text-base flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                <span>Weekly Incident Load</span>
              </h3>
              <span className="text-[10px] font-mono text-slate-400">Past 7 Days</span>
            </div>

            <div className="h-40 bg-slate-950 rounded-xl p-4 flex items-end justify-between gap-2 border border-slate-800 text-[10px] font-mono text-slate-400">
              <div className="w-full bg-blue-600/80 rounded-t h-[30%] text-center pt-1">Mon</div>
              <div className="w-full bg-blue-600/80 rounded-t h-[45%] text-center pt-1">Tue</div>
              <div className="w-full bg-blue-600/80 rounded-t h-[25%] text-center pt-1">Wed</div>
              <div className="w-full bg-blue-600/80 rounded-t h-[60%] text-center pt-1">Thu</div>
              <div className="w-full bg-blue-600/80 rounded-t h-[80%] text-center pt-1">Fri</div>
              <div className="w-full bg-amber-500/80 rounded-t h-[95%] text-center pt-1">Sat</div>
              <div className="w-full bg-amber-500/80 rounded-t h-[90%] text-center pt-1">Sun</div>
            </div>
          </Card>

          <Card className="p-5 bg-slate-900 border border-slate-800 space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-white text-base flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-400" />
                <span>Response Time KPI</span>
              </h3>
              <span className="text-[10px] font-mono text-emerald-400 font-bold">Target: &lt;5 min</span>
            </div>

            <div className="text-center py-6 space-y-1">
              <span className="text-4xl font-black text-emerald-400 font-mono">3.4 Min</span>
              <span className="text-xs text-slate-400 block font-medium">Average dispatch patrol arrival time</span>
            </div>
          </Card>

          <Card className="p-5 bg-slate-900 border border-slate-800 space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-white text-base flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-400" />
                <span>Safety Index Score</span>
              </h3>
              <span className="text-[10px] font-mono text-indigo-400 font-bold">+2.4% MoM</span>
            </div>

            <div className="text-center py-6 space-y-1">
              <span className="text-4xl font-black text-indigo-400 font-mono">96.8%</span>
              <span className="text-xs text-slate-400 block font-medium">Positive verified safety index rating</span>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
