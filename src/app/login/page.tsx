'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Shield, Eye, EyeOff, ArrowRight, Loader2, Mail, Lock, CheckCircle2, Navigation, CreditCard, AlertOctagon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/tourist/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!data.success) {
        if (data.requiresVerification) {
          const params = new URLSearchParams({
            email: data.email,
            purpose: 'EMAIL_VERIFICATION',
          });
          router.push(`/verify-email?${params.toString()}`);
          return;
        }
        setError(data.error || 'Invalid credentials. Please try again.');
        setIsSubmitting(false);
        return;
      }

      const user = data.user;
      if (user.role === 'AUTHORITY') {
        router.push('/authority/dashboard');
      } else if (user.role === 'ADMIN') {
        router.push('/admin/zones');
      } else {
        router.push(redirect);
      }
    } catch {
      setError('Network connection error. Please check your connection.');
      setIsSubmitting(false);
    }
  };

  const fillDemoUser = (userEmail: string) => {
    setEmail(userEmail);
    setPassword('demo1234');
    setError(null);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 lg:p-8">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* LEFT PANEL — BRAND HERO & VISUAL (6 COLS) */}
        <div className="lg:col-span-6 space-y-6 hidden lg:block pr-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
            <Shield className="w-4 h-4 text-blue-500" />
            <span>Smart Tourist Safety Platform</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
              SAFE YATRA
            </h1>
            <p className="text-xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500 bg-clip-text text-transparent">
              Travel Freely. Stay Protected.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
              Next-generation smart tourist safety monitoring powered by live location telemetry, automated geo-fencing, AI risk analysis, and 1-click emergency command dispatch.
            </p>
          </div>

          {/* Floating Live Feature Cards Grid */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-md flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-500 shrink-0">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-900 dark:text-white">Live Safety</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Monitoring Active</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-md flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-500/15 flex items-center justify-center text-blue-500 shrink-0">
                <Navigation size={20} />
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-900 dark:text-white">GPS Active</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">High Accuracy</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-md flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/15 flex items-center justify-center text-indigo-500 shrink-0">
                <CreditCard size={20} />
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-900 dark:text-white">Digital ID</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Polygon Blockchain</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-md flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-500/15 flex items-center justify-center text-red-500 shrink-0">
                <AlertOctagon size={20} />
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-900 dark:text-white">Emergency Ready</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">1-Click SOS Signal</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL — AUTH CARD (6 COLS) */}
        <div className="lg:col-span-6 w-full">
          <Card className="p-6 lg:p-8 space-y-6 shadow-2xl border border-slate-200 dark:border-slate-800">
            {/* Header */}
            <div className="space-y-1 text-center lg:text-left">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Welcome Back 👋
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Sign in to continue your safe journey.
              </p>
            </div>

            {/* Error Feedback */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-xs text-red-600 dark:text-red-400 font-semibold animate-fadeIn">
                {error}
              </div>
            )}

            {/* Auth Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Email / Mobile Number"
                type="email"
                required
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(null); }}
                placeholder="your.email@example.com"
                leftIcon={<Mail size={18} />}
              />

              <div className="space-y-1">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(null); }}
                  placeholder="••••••••••••"
                  leftIcon={<Lock size={18} />}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 focus:outline-none"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  }
                />
              </div>

              {/* Options */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-400">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Remember me</span>
                </label>
                <Link href="/forgot-password" className="text-blue-600 dark:text-blue-400 hover:underline font-semibold">
                  Forgot Password?
                </Link>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                isLoading={isSubmitting}
                rightIcon={<ArrowRight size={18} />}
              >
                SIGN IN →
              </Button>
            </form>

            {/* SIH Demo Quick Accounts helper */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                ⚡ Quick SIH Demo Sign In:
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => fillDemoUser('tourist@safeyatra.gov.in')}
                  className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/30 hover:bg-blue-500/20 font-mono text-[11px] font-bold"
                >
                  Tourist Account
                </button>
                <button
                  type="button"
                  onClick={() => fillDemoUser('authority@safeyatra.gov.in')}
                  className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 font-mono text-[11px] font-bold"
                >
                  Authority Account
                </button>
              </div>
            </div>

            {/* Sign Up Link */}
            <div className="text-center text-sm text-slate-600 dark:text-slate-400 pt-1">
              New to Safe Yatra?{' '}
              <Link href="/register" className="text-blue-600 dark:text-blue-400 hover:underline font-bold">
                Create an account
              </Link>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
