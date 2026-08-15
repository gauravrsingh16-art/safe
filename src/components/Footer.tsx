'use client';

import React from 'react';
import Link from 'next/link';
import { Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 font-sans py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-blue-600 flex items-center justify-center shadow">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">SAFE YATRA</span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Smart Tourist Safety Monitoring & Incident Response System. Real-time geo-fencing, AI risk telemetry, Polygon blockchain digital identity, and direct command-center emergency dispatch.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs text-emerald-400 font-mono">
              <span>Smart India Hackathon 2026</span>
              <span>•</span>
              <span>Problem Statement PS86</span>
              <span>•</span>
              <span>Team MAVERICKS</span>
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <h4 className="font-bold text-white text-sm mb-4">Platform Modules</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/tourist/dashboard" className="hover:text-emerald-400 transition">
                  Tourist Safety Hub
                </Link>
              </li>
              <li>
                <Link href="/tourist/digital-id" className="hover:text-emerald-400 transition">
                  Digital Tourist ID
                </Link>
              </li>
              <li>
                <Link href="/authority/dashboard" className="hover:text-emerald-400 transition">
                  Authority Command Center
                </Link>
              </li>
              <li>
                <Link href="/admin/zones" className="hover:text-emerald-400 transition">
                  Safety Zone Management
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal / Contact */}
          <div>
            <h4 className="font-bold text-white text-sm mb-4">Emergency & Privacy</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/emergency" className="hover:text-emerald-400 transition">
                  National Tourist Helpline (1363)
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-emerald-400 transition">
                  Privacy & Data Governance
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-emerald-400 transition">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 SAFE YATRA. Developed for Smart India Hackathon 2026 (PS86) by Team MAVERICKS.</p>
          <div className="flex items-center gap-4">
            <span>Built with Next.js 14, Leaflet & Web Audio API</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
