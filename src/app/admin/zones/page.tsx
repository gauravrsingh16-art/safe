'use client';

import React, { useState } from 'react';
import { useSafety } from '@/context/SafetyContext';
import { SafetyZone, ZoneType } from '@/types';
import { Shield, Plus, Trash2, Edit3, Power, Check, X } from 'lucide-react';

export default function ZoneManagementPage() {
  const { safetyZones, addZone, updateZone, deleteZone, toggleZoneActive } = useSafety();

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans text-white">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Geo-Fence Zone Administration</h1>
          <p className="text-sm text-slate-400 mt-1">
            Configure polygon and circular geo-fence parameters, threat boundaries, and automated alarm triggers.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow flex items-center gap-2 transition"
        >
          <Plus size={16} />
          <span>Create Safety Zone</span>
        </button>
      </div>

      {/* Add Zone Form Drawer */}
      {isAdding && (
        <form
          onSubmit={handleCreateSubmit}
          className="bg-slate-900 border-2 border-emerald-500/50 rounded-3xl p-6 space-y-4 shadow-2xl animate-fadeIn"
        >
          <h3 className="font-bold text-lg text-white">Define New Geo-Fence Boundary</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="text-slate-400 block mb-1 font-semibold">Zone Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Railway Station Perimeter"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-semibold">Zone Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as ZoneType })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="SAFE">🟢 SAFE ZONE</option>
                <option value="WARNING">🟡 WARNING ZONE</option>
                <option value="RED">🔴 RED HIGH-RISK ZONE</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-semibold">Radius (Meters)</label>
              <input
                type="number"
                required
                value={formData.radius}
                onChange={(e) => setFormData({ ...formData, radius: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-semibold">Latitude</label>
              <input
                type="number"
                step="0.0001"
                required
                value={formData.latitude}
                onChange={(e) => setFormData({ ...formData, latitude: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-semibold">Longitude</label>
              <input
                type="number"
                step="0.0001"
                required
                value={formData.longitude}
                onChange={(e) => setFormData({ ...formData, longitude: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-semibold">Description</label>
              <input
                type="text"
                placeholder="Safety details or advisory..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-semibold rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow"
            >
              Save Zone to Telemetry
            </button>
          </div>
        </form>
      )}

      {/* Zone Table List */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase font-semibold">
              <tr>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Zone Name</th>
                <th className="py-4 px-6">Type</th>
                <th className="py-4 px-6">Coordinates</th>
                <th className="py-4 px-6">Radius</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {safetyZones.map((z) => (
                <tr key={z.id} className="hover:bg-slate-850/50 transition">
                  <td className="py-4 px-6">
                    <button
                      onClick={() => toggleZoneActive(z.id)}
                      className={`p-1.5 rounded-lg border transition ${
                        z.active
                          ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                          : 'bg-slate-800 text-slate-500 border-slate-700'
                      }`}
                    >
                      <Power size={14} />
                    </button>
                  </td>
                  <td className="py-4 px-6 font-bold text-slate-200">
                    {z.name}
                    <span className="block text-[10px] text-slate-400 font-normal mt-0.5">{z.description}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                        z.type === 'RED'
                          ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                          : z.type === 'WARNING'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                          : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      }`}
                    >
                      {z.type}
                    </span>
                  </td>
                  <td className="py-4 px-6 font-mono text-slate-400">
                    {z.latitude.toFixed(4)}, {z.longitude.toFixed(4)}
                  </td>
                  <td className="py-4 px-6 font-mono text-slate-300">{z.radius} meters</td>
                  <td className="py-4 px-6 text-right space-x-2">
                    <button
                      onClick={() => deleteZone(z.id)}
                      className="p-1.5 bg-red-950/60 hover:bg-red-900 text-red-400 rounded-lg transition"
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
      </div>
    </div>
  );
}
