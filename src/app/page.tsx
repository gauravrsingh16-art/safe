'use client';

import React from 'react';
import Link from 'next/link';
import { useSafety } from '@/context/SafetyContext';
import {
  ShieldAlert,
  ShieldCheck,
  PhoneCall,
  MapPin,
  Cpu,
  ArrowRight,
  Lock,
  Radio,
  Clock,
  ChevronRight,
  HelpCircle,
} from 'lucide-react';
import { MapComponent } from '@/components/MapComponent';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function LandingPage() {
  const {
    touristLocation,
    currentZoneType,
    safetyZones,
    triggerRedZoneSimulation,
    triggerSafeZoneSimulation,
    unlockAudio,
  } = useSafety();

  return (
    <div className="space-y-20 pb-16 font-sans">
      {/* HERO SECTION */}
      <section className="relative pt-10 md:pt-16 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <Badge variant="safe" pulse={true} size="md">
                SIH 2026 OFFICIAL PROTOTYPE • PS86
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                Travel Freely.{' '}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500">
                  Stay Protected.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                Safe Yatra combines real-time geo-fencing, AI-powered risk analysis, and secure Polygon digital identity to protect tourists throughout their journey across India.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link href="/tourist/dashboard" onClick={() => unlockAudio()}>
                  <Button variant="primary" size="lg" className="w-full sm:w-auto" rightIcon={<ArrowRight size={20} />}>
                    Start Your Safe Journey
                  </Button>
                </Link>

                <Link href="#how-it-works">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    See How It Works
                  </Button>
                </Link>
              </div>

              {/* Quick Specs */}
              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-4 text-left">
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block">Geo-Fencing</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 text-sm">Sub-Second Check</span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block">Identity</span>
                  <span className="font-bold text-indigo-600 dark:text-purple-400 text-sm">Polygon Proof</span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block">Dispatch</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400 text-sm">Command Sync</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Hero Map Preview */}
            <div className="lg:col-span-6">
              <Card className="p-4 shadow-2xl space-y-3">
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <Radio className="w-4 h-4 text-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-200">LIVE TELEMETRY DEMO</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button onClick={triggerSafeZoneSimulation} variant="outline" size="sm">
                      🟢 Safe
                    </Button>
                    <Button onClick={triggerRedZoneSimulation} variant="danger" size="sm" className="animate-pulse">
                      🚨 Red Zone
                    </Button>
                  </div>
                </div>

                <div className="h-[380px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
                  <MapComponent
                    center={touristLocation}
                    zoom={14}
                    touristLocation={touristLocation}
                    currentZoneType={currentZoneType}
                    safetyZones={safetyZones}
                  />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-12">
          <Badge variant="danger">Real-World Challenges</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">Tourism Should Feel Safe.</h2>
          <p className="text-slate-600 dark:text-slate-400 text-base">
            Millions of tourists travel through unfamiliar terrain with limited safety visibility and communication bottlenecks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-500">
              <MapPin size={24} />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Unsafe Locations</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Tourists may unknowingly wander into high-risk zones without prior automated warnings.
            </p>
          </Card>

          <Card className="p-6 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500">
              <Clock size={24} />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Delayed Assistance</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Manual emergency calls delay response times when victim coordinates cannot be pinpointed.
            </p>
          </Card>

          <Card className="p-6 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-500">
              <PhoneCall size={24} />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Communication Gaps</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Language barriers prevent tourists from effectively communicating emergency details.
            </p>
          </Card>

          <Card className="p-6 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-indigo-500">
              <Lock size={24} />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Identity Verification</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Lack of digital identity credentials slows verification during emergency medical triage.
            </p>
          </Card>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-12">
          <Badge variant="safe">End-to-End Architecture</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">One Platform. Complete Safety.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { step: '01', title: 'Digital Tourist ID', desc: 'Polygon blockchain verified identity card.', icon: <Lock className="text-indigo-500" /> },
            { step: '02', title: 'Real-Time Geo-Fence', desc: 'Haversine boundary monitoring.', icon: <MapPin className="text-emerald-500" /> },
            { step: '03', title: 'AI Risk Analysis', desc: 'Multi-factor risk scoring engine.', icon: <Cpu className="text-blue-500" /> },
            { step: '04', title: 'SOS Alarm', desc: 'Instant panic signal with live GPS.', icon: <ShieldAlert className="text-red-500" /> },
            { step: '05', title: 'Authority Command', desc: 'Patrol dispatch to incident resolution.', icon: <ShieldCheck className="text-teal-500" /> },
          ].map((item) => (
            <Card key={item.step} className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">{item.icon}</div>
                <span className="text-xs font-mono font-bold text-slate-400">{item.step}</span>
              </div>
              <h4 className="font-extrabold text-base text-slate-900 dark:text-white">{item.title}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-900 p-8 sm:p-12 text-center text-white space-y-6 shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Ready to Experience Safe Yatra?</h2>
          <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto">
            Test the complete Tourist → Geo-Fence Warning → Red Zone Alarm → Authority Command Center flow now.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link href="/tourist/dashboard">
              <Button variant="warning" size="lg" className="w-full sm:w-auto">
                Launch Tourist Safety Hub
              </Button>
            </Link>
            <Link href="/authority/dashboard">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Launch Authority Command HQ
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
