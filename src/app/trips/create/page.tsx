'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Luggage, Calendar, Users, MapPin, Sparkles, ArrowRight, Check } from 'lucide-react';
import { MobileShell } from '@/components/layout/MobileShell';
import { useSafety } from '@/context/SafetyContext';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function CreateTripPage() {
  const router = useRouter();
  const { createTrip } = useSafety();

  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [endDate, setEndDate] = useState(
    new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
  );
  const [travelers, setTravelers] = useState('2');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Heritage', 'Culture']);
  const [isGenerating, setIsGenerating] = useState(false);

  const availableInterests = ['Heritage', 'Street Food', 'Culture', 'Nature', 'Shopping', 'Architecture'];

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const handleCreateTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;

    setIsGenerating(true);

    setTimeout(() => {
      const newTrip = createTrip({
        destination: destination.trim(),
        startDate,
        endDate,
        travelersCount: parseInt(travelers) || 1,
        interests: selectedInterests,
      });

      setIsGenerating(false);
      router.push(`/trips/${newTrip.id}`);
    }, 600);
  };

  return (
    <MobileShell title="Plan New Trip" subtitle="Generate Trip Pass & AI Itinerary">
      <form onSubmit={handleCreateTrip} className="p-4 space-y-5">
        
        {/* Banner */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 text-slate-900 space-y-1 shadow-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <h3 className="font-extrabold text-sm">Smart Trip Pass Generator</h3>
          </div>
          <p className="text-xs text-slate-600">
            Generating a trip automatically provisions AI safe recommendations and an official digital Trip Pass for authority validation.
          </p>
        </div>

        {/* Inputs */}
        <Card className="p-5 space-y-4 bg-white border border-slate-200 shadow-xs rounded-2xl">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <MapPin size={14} className="text-blue-600" /> Destination
            </label>
            <Input
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Indore, MP"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Calendar size={14} className="text-blue-600" /> Start Date
              </label>
              <Input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Calendar size={14} className="text-blue-600" /> End Date
              </label>
              <Input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Users size={14} className="text-blue-600" /> Number of Travelers
            </label>
            <Input
              type="number"
              min="1"
              max="20"
              value={travelers}
              onChange={(e) => setTravelers(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2 pt-1">
            <label className="text-xs font-bold text-slate-800 block">
              Travel Interests & Preferences
            </label>
            <div className="flex flex-wrap gap-2">
              {availableInterests.map((interest) => {
                const isSelected = selectedInterests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1 border ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {isSelected && <Check size={12} />}
                    <span>{interest}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Submit */}
        <Button
          type="submit"
          isLoading={isGenerating}
          variant="primary"
          size="lg"
          className="w-full font-bold py-3.5 text-sm shadow-xs"
          rightIcon={<ArrowRight size={18} />}
        >
          Generate Trip Pass & AI Recommendations
        </Button>
      </form>
    </MobileShell>
  );
}
