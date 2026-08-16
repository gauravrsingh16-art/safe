'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Shield, User, Mail, Phone, Globe, PhoneCall, Lock, ArrowRight, Eye, EyeOff, Sparkles, Zap } from 'lucide-react';
import { useSafety } from '@/context/SafetyContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function RegisterPage() {
  const router = useRouter();
  const { unlockAudio, switchRole } = useSafety();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: 'Demo Tourist',
    email: 'tourist@safeyatra.in',
    phone: '+91 98765 43210',
    nationality: 'Indian',
    emergencyContact: '+91 98111 22334',
    password: 'password123',
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.name || !form.email || !form.phone || !form.nationality || !form.emergencyContact || !form.password) {
      setError('All fields are required.');
      return;
    }

    setIsSubmitting(true);
    await unlockAudio();
    switchRole('TOURIST');

    setTimeout(() => {
      setIsSubmitting(false);
      router.push('/onboarding');
    }, 500);
  };

  const handleQuickRegister = async () => {
    await unlockAudio();
    switchRole('TOURIST');
    router.push('/onboarding');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4 font-sans text-slate-900">
      <div className="w-full max-w-lg space-y-5">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-indigo-600 items-center justify-center text-white font-extrabold shadow-xs mb-1">
            <Shield size={24} />
          </div>
          <div>
            <Badge variant="safe" className="font-mono bg-indigo-50 text-indigo-800 border-indigo-200 rounded-full px-3 py-0.5">NEW TOURIST PASS</Badge>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 mt-1">Create Tourist Account</h1>
          </div>
          <p className="text-xs text-slate-600 max-w-xs mx-auto">
            Mint your tamper-proof Polygon Digital Tourist ID & start your journey.
          </p>
        </div>

        {/* Form Container Card */}
        <Card className="p-6 bg-white border border-slate-200/90 shadow-sm space-y-5 rounded-2xl">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700 font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              required
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="e.g. Gaurav Sharma"
              leftIcon={<User size={18} />}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Email Address"
                type="email"
                required
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="your.email@example.com"
                leftIcon={<Mail size={18} />}
              />

              <Input
                label="Mobile Number"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="+91 98765 43210"
                leftIcon={<Phone size={18} />}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Nationality"
                type="text"
                required
                value={form.nationality}
                onChange={(e) => handleChange('nationality', e.target.value)}
                placeholder="e.g. Indian"
                leftIcon={<Globe size={18} />}
              />

              <Input
                label="Emergency Contact Phone"
                type="tel"
                required
                value={form.emergencyContact}
                onChange={(e) => handleChange('emergencyContact', e.target.value)}
                placeholder="+91 98111 22334"
                leftIcon={<PhoneCall size={18} />}
              />
            </div>

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              required
              minLength={6}
              value={form.password}
              onChange={(e) => handleChange('password', e.target.value)}
              placeholder="Min 6 characters"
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
              className="w-full font-extrabold py-3 text-sm bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs mt-2"
              isLoading={isSubmitting}
              rightIcon={<ArrowRight size={18} />}
            >
              Create Account & Mint Digital ID →
            </Button>
          </form>

          <div className="relative my-2 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <span className="relative bg-white px-3 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
              Quick Judge Access
            </span>
          </div>

          <Button
            onClick={handleQuickRegister}
            variant="secondary"
            size="lg"
            className="w-full font-extrabold py-3 text-xs bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-xs"
            leftIcon={<Zap size={16} className="text-amber-400 fill-amber-400" />}
            rightIcon={<ArrowRight size={16} />}
          >
            ⚡ Quick 1-Tap Account Creation & Login
          </Button>

          {/* Footer Link */}
          <div className="text-center text-xs text-slate-600 font-medium pt-2 border-t border-slate-100">
            Already have an account?{' '}
            <Link href="/login" className="text-indigo-600 hover:text-indigo-700 font-extrabold underline">
              Sign In
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
