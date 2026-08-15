'use client';

import React from 'react';
import { EMERGENCY_SERVICES } from '@/lib/initialData';
import { PhoneCall, Shield, Hospital, Phone, MapPin } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function EmergencyPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 font-sans">
      <div>
        <h1 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          National Emergency Directory
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Direct dispatch channels to Indian Police Services, AIIMS Emergency Care, Fire Control, and Tourist Helpline.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {EMERGENCY_SERVICES.map((es) => (
          <Card key={es.id} className="p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow ${
                    es.type === 'POLICE'
                      ? 'bg-blue-500/10 text-blue-500 border border-blue-500/30'
                      : es.type === 'HOSPITAL'
                      ? 'bg-red-500/10 text-red-500 border border-red-500/30'
                      : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30'
                  }`}
                >
                  {es.type === 'POLICE' ? (
                    <Shield size={24} />
                  ) : es.type === 'HOSPITAL' ? (
                    <Hospital size={24} />
                  ) : (
                    <Phone size={24} />
                  )}
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">{es.name}</h3>
                  <Badge variant={es.type === 'HOSPITAL' ? 'danger' : 'info'} size="sm">
                    {es.type}
                  </Badge>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-1.5 leading-relaxed">
              <MapPin size={16} className="text-slate-400 shrink-0 mt-0.5" />
              <span>{es.address}</span>
            </p>

            <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs text-slate-500 font-mono">Distance: ~{es.distanceKm} km</span>
              <a href={`tel:${es.phone}`}>
                <Button variant="danger" size="sm" leftIcon={<PhoneCall size={14} />}>
                  Call {es.phone}
                </Button>
              </a>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
