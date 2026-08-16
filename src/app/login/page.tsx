'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Shield, Mail, Lock, ArrowRight, Sparkles, UserCheck, Eye, EyeOff, Zap } from 'lucide-react';
import { useSafety } from '@/context/SafetyContext';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';

export default function SimulatedLoginPage() {
  const router = useRouter();
  const { currentUser, switchRole, unlockAudio } = useSafety();

  const [emailOrPhone, setEmailOrPhone] = useState('demo.tourist@safeyatra.in');
  const [password, setPassword] = useState('safeyatra2026');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleManualLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await unlockAudio();
    switchRole('TOURIST');

    setTimeout(() => {
      setIsSubmitting(false);
      router.push('/onboarding');
    }, 400);
  };

  const handleQuickDemoLogin = async () => {
    await unlockAudio();
    switchRole('TOURIST');
    router.push('/onboarding');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4 font-sans text-slate-900">
      <div className="w-full max-w-md space-y-5">
        
        {/* Header Branding */}
        <div className="text-center space-y-2">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-indigo-600 items-center justify-center text-white font-extrabold shadow-xs mb-1">
            <Shield size={24} />
          </div>
          <div>
            <Badge variant="safe" className="font-mono bg-indigo-50 text-indigo-800 border-indigo-200 rounded-full px-3 py-0.5">SAFE YATRA DEMO</Badge>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 mt-1">Sign In to Your Account</h1>
          </div>
          <p className="text-xs text-slate-600 max-w-xs mx-auto">
            Access your Polygon Digital Tourist Pass, AI safe itineraries, and live geo-fence protection.
          </p>
        </div>

        {/* Sign In Form Card */}
        <Card className="p-6 bg-white border border-slate-200/90 shadow-sm space-y-5 rounded-2xl">
          <form onSubmit={handleManualLogin} className="space-y-4">
            <Input
              label="Email Address or Phone"
              type="text"
              required
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              placeholder="tourist@example.com or +91 98765 43210"
              leftIcon={<Mail size={18} />}
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              leftIcon={<Lock size={18} />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              }
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full font-extrabold py-3 text-sm bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs"
              isLoading={isSubmitting}
              rightIcon={<ArrowRight size={16} />}
            >
              Sign In as Tourist
            </Button>
          </form>

          <div className="relative my-3 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <span className="relative bg-white px-3 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
              Quick Judge Access
            </span>
          </div>

          {/* Quick 1-Tap Login */}
          <Button
            onClick={handleQuickDemoLogin}
            variant="secondary"
            size="lg"
            className="w-full font-extrabold py-3 text-xs bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-xs"
            leftIcon={<Zap size={16} className="text-amber-400 fill-amber-400" />}
            rightIcon={<ArrowRight size={16} />}
          >
            ⚡ Quick 1-Tap Tourist Demo Login
          </Button>

          {/* Sign Up Link */}
          <div className="pt-2 border-t border-slate-100 text-center text-xs text-slate-600 font-medium">
            Don't have a tourist pass yet?{' '}
            <Link href="/register" className="text-indigo-600 hover:text-indigo-700 font-extrabold underline">
              Create Tourist Account
            </Link>
          </div>
        </Card>

        {/* Footer Note */}
        <p className="text-center text-[11px] text-slate-500 font-mono">
          Smart India Hackathon 2026 • Problem Statement PS86
        </p>
      </div>
    </div>
  );
}
