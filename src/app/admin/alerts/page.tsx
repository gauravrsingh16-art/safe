'use client';

import React, { useState } from 'react';
import { AdminHeaderNav } from '@/components/layout/AdminHeaderNav';
import { Radio, Send, CheckCircle2, Megaphone } from 'lucide-react';
import { INITIAL_BROADCASTS } from '@/lib/mockData';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';

export default function AdminAlertsPage() {
  const [broadcasts, setBroadcasts] = useState(INITIAL_BROADCASTS);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [region, setRegion] = useState('Indore Central');
  const [severity, setSeverity] = useState<'INFO' | 'WARNING' | 'CRITICAL'>('INFO');
  const [isSending, setIsSending] = useState(false);

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) return;
    setIsSending(true);

    setTimeout(() => {
      const newBrd = {
        id: `brd-${Date.now()}`,
        title,
        message,
        region,
        severity,
        timestamp: new Date().toISOString(),
        sender: 'Police Control Room',
        active: true,
      };
      setBroadcasts((prev) => [newBrd, ...prev]);
      setTitle('');
      setMessage('');
      setIsSending(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12">
      <AdminHeaderNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        <div>
          <span className="text-[11px] font-mono font-extrabold text-blue-600 uppercase tracking-widest block">
            GEOGRAPHIC BROADCAST SYSTEM
          </span>
          <h1 className="text-2xl font-black text-slate-900">Authority Mass Tourist Broadcasts</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* New Broadcast Form */}
          <div className="lg:col-span-5">
            <Card className="p-5 bg-white border-slate-200 space-y-4 shadow-xs rounded-2xl">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Megaphone className="w-5 h-5 text-blue-600" />
                <h3 className="font-extrabold text-slate-900 text-base">Broadcast New Advisory</h3>
              </div>

              <form onSubmit={handleSendBroadcast} className="space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-700 font-bold block">Advisory Title</label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Sarafa Market Heavy Crowd Warning"
                    required
                    className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-700 font-bold block">Target Region</label>
                  <Input
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    placeholder="e.g. Indore Central / Sarafa"
                    required
                    className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-700 font-bold block">Severity Level</label>
                  <div className="flex gap-2">
                    {(['INFO', 'WARNING', 'CRITICAL'] as const).map((sev) => (
                      <button
                        key={sev}
                        type="button"
                        onClick={() => setSeverity(sev)}
                        className={`flex-1 py-2 rounded-xl font-bold transition-all ${
                          severity === sev
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {sev}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-700 font-bold block">Broadcast Message</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Message will be broadcasted to all tourist mobile devices in target region..."
                    rows={3}
                    className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 placeholder:text-slate-400 font-medium"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  isLoading={isSending}
                  variant="primary"
                  size="md"
                  className="w-full font-bold py-2.5"
                  rightIcon={<Send size={14} />}
                >
                  Broadcast Advisory to Tourists
                </Button>
              </form>
            </Card>
          </div>

          {/* Active Broadcasts Feed */}
          <div className="lg:col-span-7 space-y-3">
            <h3 className="font-extrabold text-slate-900 text-base">Active Broadcast History</h3>
            <div className="space-y-3">
              {broadcasts.map((brd) => (
                <Card key={brd.id} className="p-4 bg-white border-slate-200 space-y-2 shadow-xs rounded-2xl">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-slate-900 text-sm">{brd.title}</h4>
                    <Badge variant={brd.severity === 'CRITICAL' ? 'danger' : brd.severity === 'WARNING' ? 'warning' : 'info'}>
                      {brd.severity}
                    </Badge>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed font-medium">{brd.message}</p>

                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-100">
                    <span>Target: {brd.region}</span>
                    <span>Sent: {new Date(brd.timestamp).toLocaleTimeString()}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
