'use client';

import React, { useEffect, useState } from 'react';
import { useSafety } from '@/context/SafetyContext';
import { Shield, Mail, Phone, CheckCircle2, XCircle, CreditCard, User, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { currentUser, digitalId } = useSafety();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
    } catch {
      setLoggingOut(false);
    }
  };

  const verificationItems = [
    {
      label: 'Email',
      verified: currentUser.emailVerified ?? true,
      icon: <Mail size={18} />,
    },
    {
      label: 'Mobile',
      verified: currentUser.phoneVerified ?? false,
      icon: <Phone size={18} />,
    },
    {
      label: 'Digital ID',
      verified: true,
      icon: <CreditCard size={18} />,
    },
    {
      label: 'Account',
      verified: true,
      icon: <User size={18} />,
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 font-sans text-white">
      <h1 className="text-3xl font-extrabold text-white tracking-tight">Profile & Identity Verification</h1>

      {/* User Info Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-blue-600 flex items-center justify-center text-white text-2xl font-black shadow-lg">
            {currentUser.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white">{currentUser.name}</h2>
            <p className="text-sm text-slate-400">{currentUser.email}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-mono bg-slate-800 px-2 py-0.5 rounded text-emerald-400">
                {currentUser.safeYatraId}
              </span>
              <span className="text-xs bg-slate-800 px-2 py-0.5 rounded text-slate-400 uppercase">
                {currentUser.role}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs pt-4 border-t border-slate-800">
          <div>
            <span className="text-slate-400 block">Phone</span>
            <span className="font-semibold text-slate-200">{currentUser.phone}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Nationality</span>
            <span className="font-semibold text-slate-200">{currentUser.nationality}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Emergency Contact</span>
            <span className="font-semibold text-slate-200">{currentUser.emergencyContact}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Blockchain Hash</span>
            <span className="font-mono text-purple-400 truncate block">{digitalId.recordHash.slice(0, 20)}...</span>
          </div>
        </div>
      </div>

      {/* Identity Verification Status */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-emerald-400" />
          <h3 className="font-bold text-lg text-white">Identity Verification Status</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {verificationItems.map((item) => (
            <div
              key={item.label}
              className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-center space-y-2"
            >
              <div className="flex items-center justify-center text-slate-400">{item.icon}</div>
              <span className="block text-xs font-semibold text-slate-300">{item.label}</span>
              <div className="flex items-center justify-center gap-1">
                {item.verified ? (
                  <>
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span className="text-xs font-bold text-emerald-400">Verified</span>
                  </>
                ) : (
                  <>
                    <XCircle size={14} className="text-slate-500" />
                    <span className="text-xs font-semibold text-slate-500">Not Verified</span>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Logout */}
      <div className="flex justify-end">
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm rounded-xl flex items-center gap-2 transition disabled:opacity-50"
        >
          <LogOut size={16} />
          <span>{loggingOut ? 'Logging out...' : 'Log Out'}</span>
        </button>
      </div>
    </div>
  );
}
