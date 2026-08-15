'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { StepProgress } from '@/components/StepProgress';
import { MapPin, Bell, Shield, ArrowRight, CheckCircle2, Siren, Navigation } from 'lucide-react';
import { audioSiren } from '@/lib/audioSiren';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useSafety } from '@/context/SafetyContext';

const STEPS = ['Create Account', 'Verify Email', 'Permissions', 'Digital ID', 'Start Journey'];

export default function OnboardingPage() {
  const router = useRouter();
  const { requestLiveLocationPermission, unlockAudio } = useSafety();
  const [currentSubStep, setCurrentSubStep] = useState(0);

  const handleEnableLocation = () => {
    requestLiveLocationPermission();
    setCurrentSubStep(1);
  };

  const handleEnableNotifications = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        await Notification.requestPermission();
      } catch {}
    }
    await unlockAudio();
    setCurrentSubStep(2);
  };

  const handleGenerateId = () => {
    setCurrentSubStep(3);
    setTimeout(() => {
      router.push('/tourist/dashboard');
    }, 1800);
  };

  const featureCards = [
    {
      icon: <MapPin className="w-6 h-6 text-blue-500" />,
      title: '📍 Location',
      desc: 'Enable live location tracking for real-time risk assessment.',
    },
    {
      icon: <Bell className="w-6 h-6 text-amber-500" />,
      title: '🔔 Alerts',
      desc: 'Receive instant notifications when entering risk boundaries.',
    },
    {
      icon: <Navigation className="w-6 h-6 text-emerald-500" />,
      title: '🗺️ Geo-Fencing',
      desc: 'Know when you enter warning or red dangerous zones.',
    },
    {
      icon: <Siren className="w-6 h-6 text-red-500" />,
      title: '🆘 Emergency',
      desc: 'Use SOS trigger when immediate emergency response is needed.',
    },
  ];

  if (currentSubStep === 3) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
        <div className="w-full max-w-lg text-center space-y-6 animate-fadeIn">
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mx-auto shadow-2xl">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">You&apos;re Ready for a Safe Journey!</h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md mx-auto">
            Your Digital Tourist ID is generated, GPS tracking is online, and automated emergency protection is active.
          </p>
          <Button
            onClick={() => router.push('/tourist/dashboard')}
            variant="primary"
            size="lg"
            className="w-full max-w-xs mx-auto"
            rightIcon={<ArrowRight size={18} />}
          >
            START JOURNEY →
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 lg:p-8">
      <div className="w-full max-w-3xl space-y-6">
        <StepProgress currentStep={currentSubStep + 3} steps={STEPS} />

        <Card className="p-6 lg:p-8 space-y-6 shadow-2xl border border-slate-200 dark:border-slate-800">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Welcome to Safe Yatra
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Configure your essential tourist safety permissions in seconds.
            </p>
          </div>

          {/* 4 Feature Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {featureCards.map((card, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl border transition-all ${
                  currentSubStep === idx
                    ? 'bg-blue-500/10 border-blue-500/50 shadow-md'
                    : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                    {card.icon}
                  </div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{card.title}</h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

          {/* Action Step Control */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            {currentSubStep === 0 && (
              <Button
                onClick={handleEnableLocation}
                variant="primary"
                size="lg"
                className="w-full"
                rightIcon={<ArrowRight size={18} />}
              >
                Enable Live Location Access
              </Button>
            )}

            {currentSubStep === 1 && (
              <Button
                onClick={handleEnableNotifications}
                variant="primary"
                size="lg"
                className="w-full"
                rightIcon={<ArrowRight size={18} />}
              >
                Enable Alerts & Audio Siren
              </Button>
            )}

            {currentSubStep === 2 && (
              <Button
                onClick={handleGenerateId}
                variant="primary"
                size="lg"
                className="w-full"
                rightIcon={<ArrowRight size={18} />}
              >
                Generate Safe Yatra Digital ID →
              </Button>
            )}

            <div className="text-center">
              <button
                onClick={() => setCurrentSubStep((prev) => Math.min(prev + 1, 2))}
                className="text-xs text-slate-500 dark:text-slate-400 hover:underline font-semibold"
              >
                Skip step for now →
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
