'use client';

import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'safe' | 'warning' | 'danger' | 'info' | 'neutral';
  pulse?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  pulse = false,
  size = 'md',
  className = '',
}) => {
  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[11px] font-semibold',
    md: 'px-3 py-1 text-xs font-bold',
  };

  const variantStyles = {
    safe: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30',
    warning: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30',
    danger: 'bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/30',
    info: 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30',
    neutral: 'bg-slate-500/15 text-slate-700 dark:text-slate-300 border border-slate-500/20',
  };

  const pulseDotColors = {
    safe: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500 animate-ping',
    info: 'bg-blue-500',
    neutral: 'bg-slate-400',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}>
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${pulseDotColors[variant]}`}></span>
          <span className={`relative inline-flex rounded-full h-2 w-2 ${pulseDotColors[variant]}`}></span>
        </span>
      )}
      {children}
    </span>
  );
};
