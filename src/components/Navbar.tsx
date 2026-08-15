'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSafety } from '@/context/SafetyContext';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Shield, ShieldAlert, PhoneCall, UserCheck, Menu, X, Bell, Siren } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export const Navbar: React.FC = () => {
  const { currentUser, currentZoneType, switchRole, alerts, isOfflineMode, triggerSOS } = useSafety();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [alertsDrawerOpen, setAlertsDrawerOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white transition-colors duration-200">
      {/* Offline Mode Alert Bar */}
      {isOfflineMode && (
        <div className="bg-amber-500 text-slate-950 text-xs font-bold py-1 px-4 text-center flex items-center justify-center gap-2">
          <span>⚠️ OFFLINE SAFETY MODE: Local Geofencing & GPS Active. Offline Event Queue Running.</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-emerald-500 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                SAFE YATRA
              </span>
              <span className="block text-[10px] text-slate-500 dark:text-slate-400 font-bold tracking-widest uppercase">
                SIH 2026 • PS86
              </span>
            </div>
          </Link>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Live Status Badge */}
            <Badge
              variant={currentZoneType === 'RED' ? 'danger' : currentZoneType === 'WARNING' ? 'warning' : 'safe'}
              pulse={true}
              size="md"
            >
              {currentZoneType} ZONE
            </Badge>

            {/* Notification Bell */}
            <button
              onClick={() => setAlertsDrawerOpen(!alertsDrawerOpen)}
              className="relative p-2.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 transition"
              title="Alert Notifications"
            >
              <Bell size={18} />
              {alerts.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center shadow-md animate-pulse">
                  {alerts.length}
                </span>
              )}
            </button>

            {/* Light / Dark Mode Toggle */}
            <ThemeToggle />

            {/* User Profile Pill & Role Switcher */}
            <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1.5 pl-3 rounded-xl">
              <UserCheck size={16} className="text-blue-600 dark:text-emerald-400" />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{currentUser.name}</span>
              <button
                onClick={() => switchRole(currentUser.role === 'TOURIST' ? 'AUTHORITY' : 'TOURIST')}
                className="text-[10px] bg-blue-600 text-white hover:bg-blue-500 px-2 py-0.5 rounded-lg font-mono font-bold transition"
                title="Click to toggle role"
              >
                {currentUser.role}
              </button>
            </div>
          </div>

          {/* Mobile Right Controls */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white p-2 rounded-xl border border-slate-200 dark:border-slate-800"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-5 space-y-3 text-sm animate-fadeIn">
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
            <div className="flex items-center gap-2">
              <UserCheck size={16} className="text-blue-600 dark:text-emerald-400" />
              <span className="text-xs font-bold">{currentUser.name} ({currentUser.role})</span>
            </div>
            <button
              onClick={() => switchRole(currentUser.role === 'TOURIST' ? 'AUTHORITY' : 'TOURIST')}
              className="text-xs text-blue-600 dark:text-blue-400 font-bold underline"
            >
              Switch Role
            </button>
          </div>

          <Link
            href="/tourist/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-700 dark:text-slate-200 font-semibold hover:text-blue-600 dark:hover:text-blue-400"
          >
            Tourist Safety Dashboard
          </Link>
          <Link
            href="/live-map"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-700 dark:text-slate-200 font-semibold hover:text-blue-600 dark:hover:text-blue-400"
          >
            Live Safety Map 📍
          </Link>
          <Link
            href="/tourist/digital-id"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-700 dark:text-slate-200 font-semibold hover:text-blue-600 dark:hover:text-blue-400"
          >
            Digital Tourist ID
          </Link>
          <Link
            href="/authority/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-700 dark:text-slate-200 font-semibold hover:text-blue-600 dark:hover:text-blue-400"
          >
            Authority Command HQ
          </Link>
          <Link
            href="/admin/zones"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-700 dark:text-slate-200 font-semibold hover:text-blue-600 dark:hover:text-blue-400"
          >
            Zone Management
          </Link>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              triggerSOS();
            }}
            type="button"
            className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-extrabold rounded-xl shadow-lg flex items-center justify-center gap-2"
          >
            <Siren size={18} />
            <span>TRIGGER SOS EMERGENCY</span>
          </button>
        </div>
      )}

      {/* Notifications Dropdown */}
      {alertsDrawerOpen && (
        <div className="absolute right-4 top-16 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-4 text-xs z-50 animate-fadeIn">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800 mb-3">
            <span className="font-bold text-slate-900 dark:text-slate-200 text-sm">System Alerts</span>
            <button onClick={() => setAlertsDrawerOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
              <X size={16} />
            </button>
          </div>
          {alerts.length === 0 ? (
            <p className="text-slate-500 text-center py-4">No active alerts recorded yet.</p>
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {alerts.map((alt) => (
                <div key={alt.id} className="p-2.5 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 flex items-start gap-2">
                  <ShieldAlert size={16} className="text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-slate-200">{alt.type}</div>
                    <div className="text-slate-500 dark:text-slate-400">{alt.zoneName || 'Geo-Fence Boundary'}</div>
                    <div className="text-[10px] text-slate-400 mt-1">{new Date(alt.timestamp).toLocaleTimeString()}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </header>
  );
};
