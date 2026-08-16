'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LegacyAuthorityDashboard() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/admin');
  }, [router]);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center font-sans">
      <div className="text-center space-y-2">
        <span className="w-8 h-8 rounded-full border-4 border-blue-500 border-t-transparent animate-spin inline-block"></span>
        <p className="text-xs text-slate-400 font-mono">Redirecting to Authority HQ Command Center...</p>
      </div>
    </div>
  );
}
