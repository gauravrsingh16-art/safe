'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, ShieldAlert, Luggage, User } from 'lucide-react';
import { useSafety } from '@/context/SafetyContext';

export const TouristBottomNav: React.FC = () => {
  const pathname = usePathname();
  const { currentZoneType } = useSafety();

  const navItems = [
    { label: 'Home', href: '/home', icon: Home },
    { label: 'Explore', href: '/explore', icon: Compass },
    { label: 'Safety', href: '/safety', icon: ShieldAlert, badge: currentZoneType === 'RED' ? 'RED' : undefined },
    { label: 'Trips', href: '/trips', icon: Luggage },
    { label: 'Profile', href: '/profile', icon: User },
  ];

  return (
    <nav className="absolute bottom-0 inset-x-0 bg-white border-t border-slate-200 px-2 py-2 z-40 flex items-center justify-around shadow-sm">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href || (item.href !== '/home' && pathname.startsWith(item.href));

        return (
          <Link
            key={item.label}
            href={item.href}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all relative ${
              isActive
                ? 'text-blue-600 font-extrabold scale-105'
                : 'text-slate-500 hover:text-slate-900 font-medium'
            }`}
          >
            <div className="relative">
              <Icon className="w-5 h-5" />
              {item.badge === 'RED' && (
                <span className="absolute -top-1 -right-1.5 w-3 h-3 rounded-full bg-red-600 border-2 border-white animate-ping" />
              )}
            </div>
            <span className="text-[10px] tracking-tight mt-0.5">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
