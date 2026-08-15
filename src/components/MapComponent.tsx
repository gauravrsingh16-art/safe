'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { SafetyZone, ZoneType } from '@/types';

interface MapComponentProps {
  center: { lat: number; lng: number };
  zoom: number;
  touristLocation: { lat: number; lng: number };
  currentZoneType: ZoneType;
  safetyZones: SafetyZone[];
  onLocationSelect?: (lat: number, lng: number) => void;
  isAuthorityView?: boolean;
}

const DynamicLeafletMap = dynamic(
  () => import('./LeafletMapInternal').then((mod) => mod.LeafletMapInternal),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[380px] bg-slate-900 animate-pulse rounded-xl flex items-center justify-center border border-slate-800">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
          <p className="text-xs text-slate-400 font-medium">Loading Safe Yatra Interactive Satellite Telemetry...</p>
        </div>
      </div>
    ),
  }
);

export const MapComponent: React.FC<MapComponentProps> = (props) => {
  return <DynamicLeafletMap {...props} />;
};
