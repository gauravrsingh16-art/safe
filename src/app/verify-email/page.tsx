'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { StepProgress } from '@/components/StepProgress';
import { OtpInput } from '@/components/OtpInput';
import { Shield, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const STEPS = ['Create Account', 'Verify Email', 'Permissions', 'Digital ID', 'Start Journey'];
const OTP_EXPIRY_SECONDS = 5 * 60; // 5 minutes

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const email = searchParams.get('email') || '';
  const maskedEmail = searchParams.get('masked') || email;
  const purpose = (searchParams.get('purpose') || 'EMAIL_VERIFICATION') as string;
  const emailWarning = searchParams.get('emailWarning') === '1';

  const [otpDigits, setOtpDigits] = useState<string[]>(Array(6).fill(''));
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState<string | null>(
    emailWarning ? 'Email provider not configured. Set RESEND_API_KEY in .env.local to receive the OTP email.' : null
  );
  const [attemptsRemaining, setAttemptsRemaining] = useState<number | null>(null);
  const [isVerified, setIsVerified] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(OTP_EXPIRY_SECONDS);

  useEffect(() => {
    if (isVerified || secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isVerified, secondsLeft]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const handleVerify = async (otp?: string) => {
    const code = otp || otpDigits.join('');
    if (code.length !== 6) {
      setError('Please enter all 6 digits.');
      return;
    }

    setIsVerifying(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: code, purpose }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.error || 'Verification failed.');
        if (data.attemptsRemaining !== undefined) {
          setAttemptsRemaining(data.attemptsRemaining);
        }
        setOtpDigits(Array(6).fill(''));
        setIsVerifying(false);
        return;
      }

      setIsVerified(true);
      setIsVerifying(false);

      setTimeout(() => {
        router.push('/onboarding');
      }, 1200);
    } catch {
      setError('Network error. Please try again.');
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    setIsResending(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/resend-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, purpose }),
      });

      const data = await res.json();

      if (!data.success && data.error) {
        setError(data.error);
      } else {
        setSecondsLeft(OTP_EXPIRY_SECONDS);
        setOtpDigits(Array(6).fill(''));
        setAttemptsRemaining(null);
        if (!data.emailConfigured) {
          setError('Email provider not configured. Set RESEND_API_KEY in .env.local');
        }
      }
    } catch {
      setError('Failed to resend. Please try again.');
    }

    setIsResending(false);
  };

  if (isVerified) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
        <div className="w-full max-w-md text-center space-y-6 animate-fadeIn">
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mx-auto shadow-xl">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">Email Verified!</h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            Your tourist identity is verified. Redirecting to onboarding...
          </p>
          <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 lg:p-8">
      <div className="w-full max-w-xl space-y-6">
        <StepProgress currentStep={2} steps={STEPS} />

        <Card className="p-6 lg:p-8 space-y-6 shadow-2xl border border-slate-200 dark:border-slate-800">
          <div className="text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-emerald-500 flex items-center justify-center mx-auto shadow-lg shadow-blue-500/20">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Verify Your Email</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Enter the 6-digit verification code sent to your email.
            </p>
            <div className="inline-block bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-1.5 rounded-xl">
              <span className="text-sm font-mono font-extrabold text-blue-600 dark:text-emerald-400">{maskedEmail}</span>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3.5 text-xs text-red-600 dark:text-red-400 font-semibold flex items-start gap-2 animate-fadeIn">
              <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="py-4">
            <OtpInput
              value={otpDigits}
              onChange={setOtpDigits}
              onComplete={handleVerify}
              disabled={isVerifying}
              hasError={!!error && !emailWarning}
            />
          </div>

          <div className="flex items-center justify-between text-xs font-semibold">
            <div>
              {secondsLeft > 0 ? (
                <span className="text-slate-600 dark:text-slate-400">
                  Code expires in <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{formatTime(secondsLeft)}</span>
                </span>
              ) : (
                <span className="text-red-500 font-bold">Code expired — click resend code</span>
              )}
            </div>

            {attemptsRemaining !== null && (
              <span className="text-amber-600 dark:text-amber-400 font-bold">
                {attemptsRemaining} attempt{attemptsRemaining !== 1 ? 's' : ''} left
              </span>
            )}
          </div>

          <Button
            onClick={() => handleVerify()}
            disabled={isVerifying || otpDigits.join('').length !== 6}
            variant="primary"
            size="lg"
            className="w-full"
            isLoading={isVerifying}
          >
            VERIFY OTP
          </Button>

          <div className="text-center pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={handleResend}
              disabled={isResending || (secondsLeft > 0 && secondsLeft < OTP_EXPIRY_SECONDS - 30)}
              className="text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-emerald-400 font-bold transition flex items-center gap-1.5 mx-auto disabled:opacity-40"
            >
              <RefreshCw size={14} className={isResending ? 'animate-spin' : ''} />
              <span>{isResending ? 'Sending...' : 'Resend Code'}</span>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}
