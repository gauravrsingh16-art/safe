'use client';

import React from 'react';
import Link from 'next/link';
import { Luggage, Plus, ChevronRight, Calendar, Users, ShieldCheck } from 'lucide-react';
import { MobileShell } from '@/components/layout/MobileShell';
import { useSafety } from '@/context/SafetyContext';
import { Trip } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function TripsPage() {
  const { trips } = useSafety();

  return (
    <MobileShell title="My Trips & Passes" subtitle="Trip Management & Digital Passes">
      <div className="p-4 space-y-5">
        
        {/* Header Action */}
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-slate-900">Active & Planned Trips</h2>
          <Link href="/trips/create">
            <Button variant="primary" size="sm" className="font-bold text-xs bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl" leftIcon={<Plus size={14} />}>
              Create Trip
            </Button>
          </Link>
        </div>

        {/* Trips List */}
        {trips.length === 0 ? (
          <Card className="p-6 bg-white border border-slate-200 shadow-xs text-center space-y-4 rounded-2xl">
            <div className="w-14 h-14 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
              <Luggage size={28} />
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-base text-slate-900">No Trips Created Yet</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Create a digital trip pass for your journey to get AI safe place recommendations & live authority telemetry.
              </p>
            </div>
            <Link href="/trips/create" className="inline-block pt-1">
              <Button variant="primary" size="lg" className="font-bold text-xs py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl" leftIcon={<Plus size={16} />}>
                Create Your First Trip Pass
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="space-y-4">
            {trips.map((trip: Trip) => (
              <Card key={trip.id} className="p-4 bg-white border border-slate-200 space-y-3 shadow-xs rounded-2xl">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                      <Luggage size={20} />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base text-slate-900">{trip.destination}</h3>
                      <span className="text-[10px] font-mono text-slate-400 block font-semibold">{trip.tripPassCode}</span>
                    </div>
                  </div>

                  <Badge variant={trip.status === 'ACTIVE' ? 'safe' : 'info'} size="sm">
                    {trip.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-medium">Start Date</span>
                    <span className="font-bold text-slate-800">{trip.startDate}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-medium">Duration</span>
                    <span className="font-bold text-slate-800">{trip.durationDays} Days</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-medium">Travelers</span>
                    <span className="font-bold text-slate-800">{trip.travelersCount} Persons</span>
                  </div>
                </div>

                {trip.interests && (
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {trip.interests.map((interest: string) => (
                      <span key={interest} className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-medium border border-slate-200">
                        {interest}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-600 font-bold">
                    <ShieldCheck size={14} />
                    <span>Pass Verified</span>
                  </div>

                  <Link href={`/trips/${trip.id}`}>
                    <Button variant="outline" size="sm" className="text-xs font-bold border-slate-300 rounded-xl" rightIcon={<ChevronRight size={14} />}>
                      Trip Pass & AI Plan
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </MobileShell>
  );
}
