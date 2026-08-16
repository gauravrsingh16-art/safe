'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Building2,
  LayoutDashboard,
  MapPin,
  Users,
  AlertTriangle,
  Layers,
  BarChart3,
  Sparkles,
  Radio,
  ArrowLeft,
} from 'lucide-react';
import { useSafety } from '@/context/SafetyContext';

export const AdminHeaderNav: React.FC = () => {
  const pathname = usePathname();
  const { incidents } = useSafety();

  const activeCriticalCount = incidents.filter((i) => i.severity === 'CRITICAL' && i.status !== 'RESOLVED').length;

  const adminLinks = [
    { label: 'HQ Overview', href: '/admin', icon: LayoutDashboard },
    { label: 'Live Map', href: '/admin/map', icon: MapPin },
    { label: 'Tourists', href: '/admin/tourists', icon: Users },
    {
      label: 'Incidents',
      href: '/admin/incidents',
      icon: AlertTriangle,
      badge: activeCriticalCount > 0 ? activeCriticalCount : undefined,
    },
    { label: 'Safety Zones', href: '/admin/zones', icon: Layers },
    { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
    { label: 'AI Intelligence', href: '/admin/ai', icon: Sparkles },
    { label: 'Broadcasts', href: '/admin/alerts', icon: Radio },
  ];

  return (
    <header className="bg-white border-b border-slate-200 text-slate-900 sticky top-0 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-mono font-extrabold text-blue-600 uppercase tracking-widest block">
                Command HQ Portal
              </span>
              <span className="text-base font-black tracking-tight text-slate-900">Safe Yatra Authority Control</span>
            </div>
          </div>

          {/* Quick Actions & Demo Switcher */}
          <div className="flex items-center gap-4">
            <Link
              href="/home"
              className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 border border-slate-200 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Switch to Tourist App</span>
            </Link>

            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
              <span>Active Incidents: {incidents.filter((i) => i.status !== 'RESOLVED').length}</span>
            </div>
          </div>
        </div>

        {/* Sub-Navigation Links Bar */}
        <nav className="flex items-center gap-1 overflow-x-auto py-2 scrollbar-none border-t border-slate-100">
          {adminLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
                {link.badge !== undefined && (
                  <span className="px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-mono animate-pulse">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
