'use client';

import React from 'react';
import Link from 'next/link';
import { useSafety } from '@/context/SafetyContext';
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  MapPin,
  Sparkles,
  ArrowRight,
  Fingerprint,
  Briefcase,
  AlertTriangle,
  Building2,
  PhoneCall,
  CheckCircle2,
  Radio,
  Clock,
  Compass,
  FileWarning,
  UserPlus,
  LogIn,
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
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-600 selection:text-white pb-20">
      
      {/* LANDING PAGE HEADER NAV */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-extrabold shadow-xs transition-transform duration-200 hover:scale-105">
              <Shield size={22} />
            </div>
            <div>
              <span className="font-extrabold text-lg text-slate-900 tracking-tight">Safe Yatra</span>
              <span className="text-[10px] block font-mono text-slate-500 font-semibold -mt-1 uppercase">Tourist Protection Platform</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link href="/login" onClick={() => unlockAudio()}>
              <Button variant="outline" size="sm" className="font-bold text-xs border-slate-300 text-slate-700 hover:bg-slate-100 rounded-xl" leftIcon={<LogIn size={14} />}>
                Sign In
              </Button>
            </Link>
            <Link href="/register" onClick={() => unlockAudio()}>
              <Button variant="primary" size="sm" className="font-bold text-xs bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs" leftIcon={<UserPlus size={14} />}>
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* 1. HERO SECTION */}
      <section className="relative pt-10 md:pt-16 pb-14 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column - Product Storytelling */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <Badge variant="safe" size="md" className="inline-flex items-center gap-2 font-mono bg-indigo-50 text-indigo-800 border-indigo-200/80 rounded-full px-3.5 py-1">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                SIH HACKATHON PROTOTYPE • TOURIST SAFETY PLATFORM
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Travel Freely.{' '}
                <br className="hidden sm:block" />
                Explore Confidently.{' '}
                <br />
                <span className="text-indigo-600">Stay Protected.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed font-normal">
                Safe Yatra unifies tourist safety, real-time geo-fencing radar, AI risk intelligence, Polygon digital identity, incident reporting, and authority emergency dispatch into one clean platform.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link href="/register" onClick={() => unlockAudio()} className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto font-extrabold shadow-sm px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all duration-200 hover:-translate-y-0.5" rightIcon={<ArrowRight size={18} />}>
                    Get Started as Tourist
                  </Button>
                </Link>

                <Link href="/login" onClick={() => unlockAudio()} className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto font-bold border-slate-300 text-slate-800 hover:bg-white rounded-xl py-3.5 px-6">
                    ⚡ Quick Demo Login
                  </Button>
                </Link>
              </div>

              {/* Core Pillars */}
              <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4 text-left bg-slate-100/60 p-3.5 rounded-2xl border border-slate-200/60">
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Geo-Fencing</span>
                  <span className="font-extrabold text-emerald-700 text-xs">Real-time Radar</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Identity</span>
                  <span className="font-extrabold text-indigo-700 text-xs">Polygon Pass</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Authority Sync</span>
                  <span className="font-extrabold text-slate-800 text-xs">Command HQ</span>
                </div>
              </div>
            </div>

            {/* Right Column - Interactive Telemetry Preview */}
            <div className="lg:col-span-6">
              <Card className="p-4 bg-white border border-slate-200/90 shadow-sm space-y-3 rounded-2xl transition-all duration-200 hover:shadow-md">
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <Radio className="w-4 h-4 text-emerald-600 animate-pulse" />
                    <span className="text-xs font-mono font-bold text-slate-800 uppercase">Live Map Telemetry Preview</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button onClick={triggerSafeZoneSimulation} variant="outline" size="sm" className="text-xs py-1 border-slate-300 text-slate-700 rounded-lg">
                      🟢 Safe Zone
                    </Button>
                    <Button onClick={triggerRedZoneSimulation} variant="danger" size="sm" className="text-xs py-1 rounded-lg animate-pulse">
                      🚨 Red Hazard
                    </Button>
                  </div>
                </div>

                <div className="h-[360px] rounded-xl overflow-hidden border border-slate-200 shadow-inner">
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

      {/* 2. THE PROBLEM SECTION */}
      <section className="py-16 bg-slate-100/70 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2.5 max-w-3xl mx-auto mb-12">
            <Badge variant="danger" className="font-mono bg-red-50 text-red-700 border-red-200 rounded-full px-3 py-1">REAL-WORLD CHALLENGES</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why Tourist Safety Demands Innovation
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Millions of tourists visit unfamiliar cities each year without real-time safety visibility, language-friendly emergency tools, or rapid authority dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: MapPin,
                color: 'text-red-600 bg-red-50 border-red-200',
                title: 'Unknown Unsafe Areas',
                desc: 'Tourists inadvertently enter scam-prone or crime-heavy zones without prior automated warnings.',
              },
              {
                icon: Clock,
                color: 'text-amber-600 bg-amber-50 border-amber-200',
                title: 'Delayed Panic Response',
                desc: 'Traditional emergency calls delay help due to unclear location descriptions in unfamiliar terrain.',
              },
              {
                icon: PhoneCall,
                color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
                title: 'Communication Gaps',
                desc: 'Language barriers hinder fast coordination between international visitors and local officers.',
              },
              {
                icon: FileWarning,
                color: 'text-purple-600 bg-purple-50 border-purple-200',
                title: 'Unverified Credentials',
                desc: 'Lack of instant digital tourist identity slows down hospital triage and emergency verification.',
              },
            ].map((item, i) => (
              <Card key={i} className="p-6 bg-white border border-slate-200/80 space-y-3 rounded-2xl shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${item.color}`}>
                  <item.icon size={22} />
                </div>
                <h3 className="font-extrabold text-base text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SOLUTION SECTION */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <Badge variant="safe" className="font-mono bg-emerald-50 text-emerald-800 border-emerald-200 rounded-full px-3 py-1">THE INTEGRATED SOLUTION</Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Combining Intelligent Travel Planning with Live Protection
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Safe Yatra is not just a safety app—it is an end-to-end travel companion. Tourists receive personalized AI travel recommendations, safe itineraries, and live geo-fence protection, while authorities receive centralized command visibility.
              </p>

              <div className="space-y-3 pt-1">
                {[
                  'Digital Polygon identity card with tamper-proof QR code',
                  'Sub-second Haversine geo-fencing for safe, warning, and red hazard zones',
                  'AI safety score calculation based on real-time location telemetry',
                  'One-tap SOS emergency broadcast directly to local police dispatchers',
                ].map((text, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-slate-800">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-5 bg-white border border-slate-200/80 shadow-xs space-y-2.5 rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:shadow-sm">
                  <Fingerprint className="w-8 h-8 text-indigo-600" />
                  <h4 className="font-bold text-sm text-slate-900">Polygon Identity</h4>
                  <p className="text-xs text-slate-600">Verifiable digital credentials on Polygon blockchain network.</p>
                </Card>

                <Card className="p-5 bg-white border border-slate-200/80 shadow-xs space-y-2.5 rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:shadow-sm">
                  <ShieldCheck className="w-8 h-8 text-emerald-600" />
                  <h4 className="font-bold text-sm text-slate-900">Active Geo-Fence</h4>
                  <p className="text-xs text-slate-600">Edge-triggered alarm siren upon red zone entry.</p>
                </Card>

                <Card className="p-5 bg-white border border-slate-200/80 shadow-xs space-y-2.5 rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:shadow-sm">
                  <Sparkles className="w-8 h-8 text-amber-600" />
                  <h4 className="font-bold text-sm text-slate-900">AI Itineraries</h4>
                  <p className="text-xs text-slate-600">Personalized safe travel and dining recommendations.</p>
                </Card>

                <Card className="p-5 bg-white border border-slate-200/80 shadow-xs space-y-2.5 rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:shadow-sm">
                  <ShieldAlert className="w-8 h-8 text-red-600" />
                  <h4 className="font-bold text-sm text-slate-900">Authority HQ Sync</h4>
                  <p className="text-xs text-slate-600">Direct dispatcher link with live GPS telemetry.</p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="how-it-works" className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2.5 max-w-3xl mx-auto mb-12">
            <Badge variant="safe" className="font-mono bg-indigo-50 text-indigo-800 border-indigo-200 rounded-full px-3 py-1">SIMPLE 5-STEP JOURNEY</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              How Safe Yatra Protects Your Journey
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { step: '01', title: 'Digital ID', desc: 'Create Polygon identity credential.', icon: Fingerprint, color: 'text-indigo-600' },
              { step: '02', title: 'Plan Trip', desc: 'Input destination & travel dates.', icon: Briefcase, color: 'text-indigo-600' },
              { step: '03', title: 'AI Insights', desc: 'Get safe place & food recommendations.', icon: Compass, color: 'text-emerald-600' },
              { step: '04', title: 'Live Alerts', desc: 'Receive sub-second geo-fence warnings.', icon: AlertTriangle, color: 'text-amber-600' },
              { step: '05', title: 'Instant Help', desc: 'One-tap SOS alerts dispatchers.', icon: ShieldAlert, color: 'text-red-600' },
            ].map((item) => (
              <Card key={item.step} className="p-5 bg-slate-50 border border-slate-200/80 space-y-2.5 rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-md">
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-xs ${item.color}`}>
                    <item.icon size={20} />
                  </div>
                  <span className="text-xs font-mono font-extrabold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">{item.step}</span>
                </div>
                <h4 className="font-extrabold text-sm text-slate-900">{item.title}</h4>
                <p className="text-xs text-slate-600 font-medium leading-snug">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AUTHORITY ECOSYSTEM SECTION (SOFT GREYISH THEME - NO DARK BLUE BOX) */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-100/90 rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-sm relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-4">
                <Badge variant="warning" className="font-mono bg-amber-100 text-amber-900 border-amber-300 rounded-full px-3 py-1">FOR POLICE & TOURISM AUTHORITIES</Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                  Centralized Command & Patrol Response HQ
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  Safe Yatra equips law enforcement and tourism departments with a high-visibility command dashboard. Track active tourist density, receive AI incident priority queues, manage dynamic safety zones, and broadcast advisories instantly.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link href="/admin">
                    <Button variant="secondary" size="md" className="font-extrabold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-xs">
                      Open Authority HQ Portal
                    </Button>
                  </Link>
                  <Link href="/admin/map">
                    <Button variant="outline" size="md" className="font-bold text-slate-700 border-slate-300 hover:bg-white rounded-xl">
                      View Live Telemetry Map
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200/90 space-y-3.5 shadow-xs">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <span className="text-xs font-mono font-extrabold text-indigo-700 uppercase">DISPATCH CONTROL PANEL</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                    <span className="text-slate-700 font-semibold">Active Tourists Tracked</span>
                    <span className="font-extrabold text-emerald-700 font-mono">1,248 Live</span>
                  </div>

                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                    <span className="text-slate-700 font-semibold">AI Priority Queue</span>
                    <span className="font-extrabold text-amber-700 font-mono">2 Alerts Pending</span>
                  </div>

                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                    <span className="text-slate-700 font-semibold">Patrol Units En Route</span>
                    <span className="font-extrabold text-indigo-700 font-mono">Unit #01 Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA BANNER (SOFT OFF-WHITE GRADIENT - NO DARK BLUE BOX) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-50/80 via-slate-50 to-blue-50/80 p-8 sm:p-12 text-center border border-indigo-100/90 shadow-xs space-y-5">
          <div className="max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">Experience the Safe Yatra Demo</h2>
            <p className="text-sm text-slate-600 font-medium">
              Test the complete Tourist Sign-Up → Polygon Digital ID → Geo-Fence Alert → SOS Emergency → Authority Dispatch flow now.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3.5 pt-2">
            <Link href="/register" onClick={() => unlockAudio()}>
              <Button variant="primary" size="lg" className="w-full sm:w-auto font-extrabold py-3.5 px-8 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs" leftIcon={<UserPlus size={18} />}>
                Create Tourist Account
              </Button>
            </Link>
            <Link href="/login" onClick={() => unlockAudio()}>
              <Button variant="outline" size="lg" className="w-full sm:w-auto font-bold py-3.5 px-8 bg-white border-slate-300 text-slate-800 hover:bg-slate-100 rounded-xl" leftIcon={<LogIn size={18} />}>
                Sign In to Prototype
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
