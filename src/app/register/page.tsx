'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { StepProgress } from '@/components/StepProgress';
import { Shield, Eye, EyeOff, ArrowRight, User, Mail, Phone, Globe, PhoneCall, Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

const STEPS = ['Create Account', 'Verify Email', 'Permissions', 'Digital ID', 'Start Journey'];

export default function RegisterPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    nationality: '',
    emergencyContact: '',
    password: '',
    confirmPassword: '',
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

    if (!form.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          nationality: form.nationality,
          emergencyContact: form.emergencyContact,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.error || 'Registration failed.');
        setIsSubmitting(false);
        return;
      }

      const params = new URLSearchParams({
        email: form.email,
        masked: data.maskedEmail || '',
        purpose: 'EMAIL_VERIFICATION',
      });

      if (!data.emailConfigured) {
        params.set('emailWarning', '1');
      }

      router.push(`/verify-email?${params.toString()}`);
    } catch {
      setError('Network error. Please check your connection.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 lg:p-8">
      <div className="w-full max-w-2xl space-y-6">
        
        {/* Step Progress Bar */}
        <StepProgress currentStep={1} steps={STEPS} />

        {/* Form Container Card */}
        <Card className="p-6 lg:p-8 space-y-6 shadow-2xl border border-slate-200 dark:border-slate-800">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-emerald-500 flex items-center justify-center mx-auto shadow-lg shadow-blue-500/20">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Create Your Safe Yatra Account
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Your journey to safer travel starts here.
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3.5 text-xs text-red-600 dark:text-red-400 font-semibold animate-fadeIn">
              {error}
            </div>
          )}

          {/* Form Grid */}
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
                label="Emergency Contact"
                type="tel"
                required
                value={form.emergencyContact}
                onChange={(e) => handleChange('emergencyContact', e.target.value)}
                placeholder="+91 98111 22334"
                leftIcon={<PhoneCall size={18} />}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />

              <Input
                label="Confirm Password"
                type="password"
                required
                minLength={6}
                value={form.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                placeholder="Repeat password"
                leftIcon={<Lock size={18} />}
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              isLoading={isSubmitting}
              rightIcon={<ArrowRight size={18} />}
            >
              CREATE ACCOUNT & VERIFY EMAIL →
            </Button>
          </form>

          {/* Footer Link */}
          <div className="text-center text-sm text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
            Already have an account?{' '}
            <Link href="/login" className="text-blue-600 dark:text-blue-400 hover:underline font-bold">
              Sign In
            </Link>
          </div>
        </Card>

      </div>
    </div>
  );
}
