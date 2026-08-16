import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { SafetyZone, ZoneType } from '@/types';
import { EMERGENCY_SERVICES } from '@/lib/initialData';

// Fix default Leaflet icon paths
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

interface LeafletMapInternalProps {
  center: { lat: number; lng: number };
  zoom: number;
  touristLocation: { lat: number; lng: number };
  currentZoneType: ZoneType;
  safetyZones: SafetyZone[];
  onLocationSelect?: (lat: number, lng: number) => void;
  isAuthorityView?: boolean;
}

// Component to dynamically re-center map when location updates
function MapRecenter({ center }: { center: { lat: number; lng: number } }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([center.lat, center.lng], map.getZoom(), {
      animate: true,
      duration: 1,
    });
  }, [center, map]);
  return null;
}

// Custom Leaflet Vector SVG Icons (No Emojis)
const createTouristIcon = (zoneType: ZoneType) => {
  const colorClass =
    zoneType === 'RED' ? 'bg-red-500 animate-ping' : zoneType === 'WARNING' ? 'bg-amber-500' : 'bg-emerald-500';

  return L.divIcon({
    className: 'custom-tourist-marker',
    html: `
      <div class="relative flex items-center justify-center w-8 h-8">
        <div class="absolute w-8 h-8 rounded-full ${colorClass} opacity-75"></div>
        <div class="relative w-6 h-6 rounded-full bg-blue-600 border-2 border-white shadow-lg flex items-center justify-center text-white">
          <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        </div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

const policeIcon = L.divIcon({
  className: 'custom-police-marker',
  html: `
    <div class="w-7 h-7 rounded-full bg-blue-700 text-white flex items-center justify-center shadow-md border-2 border-white">
      <svg class="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    </div>
  `,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

const hospitalIcon = L.divIcon({
  className: 'custom-hospital-marker',
  html: `
    <div class="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center shadow-md border-2 border-white">
      <svg class="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
    </div>
  `,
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
      style={{ height: '460px', width: '100%' }}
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
              <div className="p-1 font-sans space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-slate-900 text-xs">{zone.name}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold text-white uppercase ${
                      zone.type === 'RED'
                        ? 'bg-red-600'
                        : zone.type === 'WARNING'
                        ? 'bg-amber-600'
                        : 'bg-emerald-600'
                    }`}
                  >
                    {zone.type}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{zone.description}</p>
                {zone.reason && (
                  <div className="bg-slate-100 p-1.5 rounded text-[11px] text-slate-800 font-medium border border-slate-200">
                    <strong>Safety Reason:</strong> {zone.reason}
                  </div>
                )}
                <div className="text-[10px] font-mono font-semibold text-slate-500 pt-1 flex justify-between">
                  <span>Radius: {zone.radius}m</span>
                  <span>Risk Score: {zone.riskScore}/100</span>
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
          <div className="p-1 font-sans space-y-1">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider font-mono">
              Live Telemetry Position
            </h4>
            <p className="text-xs text-slate-600 font-mono">
              Lat: {touristLocation.lat.toFixed(4)}, Lng: {touristLocation.lng.toFixed(4)}
            </p>
            <span
              className={`inline-block px-2 py-0.5 text-[10px] font-mono font-bold text-white rounded uppercase ${
                currentZoneType === 'RED'
                  ? 'bg-red-600'
                  : currentZoneType === 'WARNING'
                  ? 'bg-amber-600'
                  : 'bg-emerald-600'
              }`}
            >
              ZONE STATUS: {currentZoneType}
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
            <div className="p-1 font-sans space-y-1">
              <h4 className="font-bold text-slate-900 text-xs">{es.name}</h4>
              <p className="text-[11px] text-slate-600">{es.address}</p>
              <div className="text-[11px] font-mono font-bold text-blue-600">Helpline: {es.phone}</div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};
