'use client';

import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Circle, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { SafetyZone, ZoneType } from '@/types';
import { EMERGENCY_SERVICES } from '@/lib/initialData';

interface LeafletMapInternalProps {
  center: { lat: number; lng: number };
  zoom: number;
  touristLocation: { lat: number; lng: number };
  currentZoneType: ZoneType;
  safetyZones: SafetyZone[];
  onLocationSelect?: (lat: number, lng: number) => void;
  isAuthorityView?: boolean;
}

// Controller to smoothly pan map when tourist location changes
function MapRecenter({ center }: { center: { lat: number; lng: number } }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([center.lat, center.lng], map.getZoom(), { animate: true, duration: 1 });
  }, [center, map]);
  return null;
}

// Custom Leaflet Icons
const createTouristIcon = (zoneType: ZoneType) => {
  const colorClass =
    zoneType === 'RED' ? 'bg-red-500 animate-ping' : zoneType === 'WARNING' ? 'bg-amber-500' : 'bg-emerald-500';

  return L.divIcon({
    className: 'custom-tourist-marker',
    html: `
      <div class="relative flex items-center justify-center w-8 h-8">
        <div class="absolute w-8 h-8 rounded-full ${colorClass} opacity-75"></div>
        <div class="relative w-5 h-5 rounded-full bg-blue-600 border-2 border-white shadow-lg flex items-center justify-center text-white text-xs font-bold">
          📍
        </div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

const policeIcon = L.divIcon({
  className: 'custom-police-marker',
  html: `<div class="w-7 h-7 rounded-full bg-blue-700 text-white flex items-center justify-center text-sm shadow-md border-2 border-white">🚓</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

const hospitalIcon = L.divIcon({
  className: 'custom-hospital-marker',
  html: `<div class="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-sm shadow-md border-2 border-white">🏥</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

export const LeafletMapInternal: React.FC<LeafletMapInternalProps> = ({
  center,
  zoom,
  touristLocation,
  currentZoneType,
  safetyZones,
  onLocationSelect,
  isAuthorityView = false,
}) => {
  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={zoom}
      scrollWheelZoom={true}
      className="w-full h-full rounded-xl z-0 overflow-hidden shadow-inner"
      style={{ minHeight: '380px' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapRecenter center={touristLocation} />

      {/* Render Geo-Fence Safety Zones */}
      {safetyZones.map((zone) => {
        let pathOptions = {
          color: '#10b981',
          fillColor: '#10b981',
          fillOpacity: 0.15,
          weight: 2,
        };

        if (zone.type === 'WARNING') {
          pathOptions = {
            color: '#f59e0b',
            fillColor: '#f59e0b',
            fillOpacity: 0.2,
            weight: 2,
          };
        } else if (zone.type === 'RED') {
          pathOptions = {
            color: '#ef4444',
            fillColor: '#ef4444',
            fillOpacity: 0.35,
            weight: 3,
          };
        }

        return (
          <Circle
            key={zone.id}
            center={[zone.latitude, zone.longitude]}
            radius={zone.radius}
            pathOptions={pathOptions}
          >
            <Popup>
              <div className="p-1">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <span>{zone.type === 'RED' ? '🔴' : zone.type === 'WARNING' ? '🟡' : '🟢'}</span>
                  <span>{zone.name}</span>
                </div>
                <p className="text-xs text-slate-600 mt-1">{zone.description}</p>
                <div className="text-xs font-semibold text-slate-500 mt-1">
                  Radius: {zone.radius}m | Risk Score: {zone.riskScore}/100
                </div>
              </div>
            </Popup>
          </Circle>
        );
      })}

      {/* Tourist Location Marker */}
      <Marker
        position={[touristLocation.lat, touristLocation.lng]}
        icon={createTouristIcon(currentZoneType)}
      >
        <Popup>
          <div className="p-1 font-sans">
            <h4 className="font-bold text-slate-900 text-sm">📍 Live Tourist Position</h4>
            <p className="text-xs text-slate-600 mt-1">
              Lat: {touristLocation.lat.toFixed(4)}, Lng: {touristLocation.lng.toFixed(4)}
            </p>
            <span
              className={`inline-block px-2 py-0.5 mt-2 text-xs font-bold text-white rounded ${
                currentZoneType === 'RED'
                  ? 'bg-red-600'
                  : currentZoneType === 'WARNING'
                  ? 'bg-amber-600'
                  : 'bg-emerald-600'
              }`}
            >
              STATUS: {currentZoneType}
            </span>
          </div>
        </Popup>
      </Marker>

      {/* Render Emergency Services Points */}
      {EMERGENCY_SERVICES.map((es) => (
        <Marker
          key={es.id}
          position={[es.latitude, es.longitude]}
          icon={es.type === 'POLICE' ? policeIcon : hospitalIcon}
        >
          <Popup>
            <div className="p-1 font-sans">
              <h4 className="font-bold text-slate-900">{es.name}</h4>
              <p className="text-xs text-slate-600">{es.address}</p>
              <div className="text-xs font-bold text-blue-600 mt-1">📞 Helpline: {es.phone}</div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};
