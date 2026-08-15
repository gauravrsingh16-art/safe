'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSafety } from '@/context/SafetyContext';
import { LayoutDashboard, Map, CreditCard, Shield, Siren } from 'lucide-react';

export const MobileNav: React.FC = () => {
  const pathname = usePathname();
  const { triggerSOS } = useSafety();

  const isAuthPage =
    pathname === '/login' ||
    pathname === '/register' ||
    pathname === '/verify-email' ||
    pathname === '/forgot-password' ||
    pathname === '/verify-reset-otp' ||
    pathname === '/onboarding';

  if (isAuthPage) return null;

  const items = [
    { label: 'Dashboard', href: '/tourist/dashboard', icon: LayoutDashboard },
    { label: 'Map', href: '/live-map', icon: Map },
    { label: 'ID Card', href: '/tourist/digital-id', icon: CreditCard },
    { label: 'Safety', href: '/emergency', icon: Shield },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-950/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 px-2 py-2 flex items-center justify-around shadow-2xl">
      {items.slice(0, 2).map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition ${
              isActive ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Icon size={20} />
            <span className="text-[10px]">{item.label}</span>
          </Link>
        );
      })}

      {/* Center SOS Button */}
      <button
        onClick={triggerSOS}
        type="button"
        className="relative -top-5 w-14 h-14 rounded-full bg-gradient-to-tr from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white flex flex-col items-center justify-center shadow-xl shadow-red-500/40 border-2 border-white dark:border-slate-950 active:scale-90 transition animate-beacon"
      >
        <Siren size={20} className="animate-pulse" />
        <span className="text-[9px] font-black tracking-tighter">SOS</span>
      </button>

      {items.slice(2).map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition ${
              isActive ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Icon size={20} />
            <span className="text-[10px]">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
};
