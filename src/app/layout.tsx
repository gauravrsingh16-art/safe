import type { Metadata } from 'next';
import './globals.css';
import { SafetyProvider } from '@/context/SafetyContext';
import { ThemeProvider } from '@/context/ThemeContext';

export const metadata: Metadata = {
  title: 'SAFE YATRA — Smart Tourist Safety & Incident Response System',
  description: 'Smart India Hackathon 2026 prototype combining real-time geo-fencing, AI risk telemetry, Polygon digital tourist identity, and authority command dispatch.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-slate-100 font-sans selection:bg-indigo-600 selection:text-white">
        <ThemeProvider>
          <SafetyProvider>
            <div className="min-h-screen w-full">
              {children}
            </div>
          </SafetyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
