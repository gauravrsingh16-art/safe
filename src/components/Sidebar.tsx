'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSafety } from '@/context/SafetyContext';
import {
  LayoutDashboard,
  Compass,
  MapPin,
  Map,
  Shield,
  CreditCard,
  Bell,
  AlertTriangle,
  Award,
  Siren,
  ShieldCheck,
  Building2,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { currentZoneType, triggerSOS, currentUser } = useSafety();

  const isAuthPage = pathname === '/login' || pathname === '/register' || pathname === '/verify-email' || pathname === '/forgot-password' || pathname === '/verify-reset-otp' || pathname === '/onboarding';

  if (isAuthPage) return null;

  const navItems = [
    { label: 'Dashboard', href: '/tourist/dashboard', icon: LayoutDashboard },
    { label: 'Live Safety Map', href: '/live-map', icon: Map, badge: 'LIVE' },
    { label: 'Digital Tourist ID', href: '/tourist/digital-id', icon: CreditCard },
    { label: 'Safety & Help', href: '/emergency', icon: Shield },
    { label: 'Authority HQ', href: '/authority/dashboard', icon: Building2 },
    { label: 'Zone Admin', href: '/admin/zones', icon: ShieldCheck },
    { label: 'Profile', href: '/tourist/profile', icon: Compass },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-950/95 min-h-[calc(100vh-4rem)] p-4 shrink-0 transition-colors duration-200">
      {/* User Mini Profile Card */}
      <div className="p-3 mb-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow">
          {currentUser.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{currentUser.name}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{currentUser.email}</p>
        </div>
      </div>

      {/* Safety Status Pill */}
      <div className={`mb-6 p-3 rounded-xl border flex items-center justify-between ${
        currentZoneType === 'RED'
          ? 'bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400 animate-pulse'
          : currentZoneType === 'WARNING'
          ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400'
          : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
      }`}>
        <div className="flex items-center gap-2 text-xs font-bold">
          <span className={`w-2.5 h-2.5 rounded-full ${
            currentZoneType === 'RED' ? 'bg-red-500 animate-ping' : currentZoneType === 'WARNING' ? 'bg-amber-500' : 'bg-emerald-500'
          }`} />
          <span>Status: {currentZoneType} ZONE</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/20'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={18} className={isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Floating SOS Button */}
      <div className="pt-4 mt-auto border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={triggerSOS}
          type="button"
          className="w-full py-3.5 px-4 bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold rounded-2xl shadow-xl shadow-red-600/30 flex items-center justify-center gap-2.5 transition-transform active:scale-95 group animate-beacon"
        >
          <Siren className="w-5 h-5 text-white animate-bounce" />
          <span className="tracking-wider text-base">🆘 SOS EMERGENCY</span>
        </button>
      </div>
    </aside>
  );
};
