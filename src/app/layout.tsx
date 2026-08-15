import type { Metadata } from 'next';
import './globals.css';
import { SafetyProvider } from '@/context/SafetyContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { Navbar } from '@/components/Navbar';
import { Sidebar } from '@/components/Sidebar';
import { MobileNav } from '@/components/MobileNav';
import { Footer } from '@/components/Footer';
import { RedZoneModal } from '@/components/RedZoneModal';
import { DemoControlPanel } from '@/components/DemoControlPanel';

export const metadata: Metadata = {
  title: 'SAFE YATRA — Smart Tourist Safety Monitoring & Incident Response System',
  description: 'Smart India Hackathon 2026 (PS86) prototype combining real-time geo-fencing, AI risk telemetry, Polygon digital tourist identity, and automated authority command dispatch.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col font-sans transition-colors duration-200">
        <ThemeProvider>
          <SafetyProvider>
            <Navbar />
            <div className="flex flex-1 w-full">
              <Sidebar />
              <main className="flex-1 pb-20 lg:pb-8 min-w-0">{children}</main>
            </div>
            <MobileNav />
            <RedZoneModal />
            <DemoControlPanel />
            <Footer />
          </SafetyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
