'use client';

import React, { useState } from 'react';
import { useSafety } from '@/context/SafetyContext';
import { SafetyZone, ZoneType } from '@/types';
import { AdminHeaderNav } from '@/components/layout/AdminHeaderNav';
import { Shield, Plus, Trash2, Power, Layers } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function ZoneManagementPage() {
  const { safetyZones, addZone, deleteZone, toggleZoneActive } = useSafety();

  const [isAdding, setIsAdding] = useState(false);

  const [formData, setFormData] = useState<{
    name: string;
    type: ZoneType;
    latitude: number;
    longitude: number;
    radius: number;
    description: string;
    riskScore: number;
  }>({
    name: '',
    type: 'RED',
    latitude: 28.618,
    longitude: 77.202,
    radius: 400,
    description: '',
    riskScore: 85,
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;
    addZone({
      ...formData,
      active: true,
    });
    setIsAdding(false);
    setFormData({
      name: '',
      type: 'RED',
      latitude: 28.618,
      longitude: 77.202,
      radius: 400,
      description: '',
      riskScore: 85,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12">
      <AdminHeaderNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <span className="text-[11px] font-mono font-extrabold text-blue-600 uppercase tracking-widest block">
              BOUNDARY CONFIGURATION
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Geo-Fence Zone Administration
            </h1>
            <p className="text-xs text-slate-600 mt-1">
              Configure polygon & circular geo-fence boundaries, threat thresholds, and automated warning triggers.
            </p>
          </div>

          <button
            onClick={() => setIsAdding(!isAdding)}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-2 transition"
          >
            <Plus size={16} />
            <span>Create Safety Zone</span>
          </button>
        </div>

        {/* Add Zone Form Drawer */}
        {isAdding && (
          <form
            onSubmit={handleCreateSubmit}
            className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs"
          >
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Layers size={18} className="text-blue-600" />
              <h3 className="font-extrabold text-base text-slate-900">Define New Geo-Fence Boundary</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="text-slate-700 block mb-1 font-bold">Zone Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Railway Station Safe Corridor"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="text-slate-700 block mb-1 font-bold">Zone Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as ZoneType })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
                >
                  <option value="SAFE">SAFE CORRIDOR (LOW RISK)</option>
                  <option value="WARNING">WARNING SECTOR (MODERATE RISK)</option>
                  <option value="RED">RED HAZARD ZONE (HIGH RISK)</option>
                </select>
              </div>

              <div>
                <label className="text-slate-700 block mb-1 font-bold">Radius (Meters)</label>
                <input
                  type="number"
                  required
                  value={formData.radius}
                  onChange={(e) => setFormData({ ...formData, radius: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="text-slate-700 block mb-1 font-bold">Latitude</label>
                <input
                  type="number"
                  step="0.0001"
                  required
                  value={formData.latitude}
                  onChange={(e) => setFormData({ ...formData, latitude: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="text-slate-700 block mb-1 font-bold">Longitude</label>
                <input
                  type="number"
                  step="0.0001"
                  required
                  value={formData.longitude}
                  onChange={(e) => setFormData({ ...formData, longitude: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="text-slate-700 block mb-1 font-bold">Description</label>
                <input
                  type="text"
                  placeholder="Patrol frequency or advisory notes..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl border border-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold rounded-xl shadow-xs"
              >
                Save Zone to Telemetry
              </button>
            </div>
          </form>
        )}

        {/* Zone Table List */}
        <Card className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-slate-100 border-b border-slate-200 text-slate-700 uppercase font-mono font-bold">
                <tr>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6">Zone Name</th>
                  <th className="py-4 px-6">Type</th>
                  <th className="py-4 px-6">Coordinates</th>
                  <th className="py-4 px-6">Radius</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {safetyZones.map((z) => (
                  <tr key={z.id} className="hover:bg-slate-50 transition">
                    <td className="py-4 px-6">
                      <button
                        onClick={() => toggleZoneActive(z.id)}
                        className={`p-1.5 rounded-lg border transition ${
                          z.active
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                            : 'bg-slate-100 text-slate-400 border-slate-200'
                        }`}
                        title={z.active ? 'Active Geo-Fence' : 'Disabled'}
                      >
                        <Power size={14} />
                      </button>
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-900">
                      {z.name}
                      <span className="block text-[11px] text-slate-500 font-medium mt-0.5">{z.description}</span>
                    </td>
                    <td className="py-4 px-6">
                      <Badge variant={z.type === 'RED' ? 'danger' : z.type === 'WARNING' ? 'warning' : 'safe'}>
                        {z.type}
                      </Badge>
                    </td>
                    <td className="py-4 px-6 font-mono text-slate-600">
                      {z.latitude.toFixed(4)}, {z.longitude.toFixed(4)}
                    </td>
                    <td className="py-4 px-6 font-mono text-slate-800">{z.radius} meters</td>
                    <td className="py-4 px-6 text-right space-x-2">
                      <button
                        onClick={() => deleteZone(z.id)}
                        className="p-1.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-lg transition"
                        title="Delete Zone"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </main>
    </div>
  );
}
