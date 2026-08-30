import React, { useState, useEffect } from 'react';
import { CMSProvider } from './context/CMSContext';
import { Navbar } from './components/Navbar';
import { LiveTicker } from './components/LiveTicker';
import { BackgroundAtmosphere } from './components/BackgroundAtmosphere';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CareerTimeline } from './components/CareerTimeline';
import { PlayerProfileSection } from './components/PlayerProfileSection';
import { GoalsGallery } from './components/GoalsGallery';
import { TransfersShowcase } from './components/TransfersShowcase';
import { RepresentedPlayersSection } from './components/RepresentedPlayersSection';
import { Footer } from './components/Footer';
import { AdminPortal } from './components/AdminPortal';
import { SignaturePreloader } from './components/SignaturePreloader';
import { ArrowUp } from 'lucide-react';

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => {
    return (
      window.location.pathname === '/admin' ||
      window.location.pathname.startsWith('/admin') ||
      window.location.hash === '#admin'
    );
  });
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleLocationChange = () => {
      setIsAdminRoute(
        window.location.pathname === '/admin' ||
        window.location.pathname.startsWith('/admin') ||
        window.location.hash === '#admin'
      );
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <CMSProvider>
      {/* Signature Animated Luxury Preloader (Loads all assets, decodes images & fonts) */}
      <SignaturePreloader />

      {isAdminRoute ? (
        /* Dedicated, Password-Protected Admin Dashboard (Accessible only via /admin or /#admin) */
        <AdminPortal />
      ) : (
        /* Public High-End Visitor Experience (Zero admin buttons, zero intrusive forms) */
        <div className="min-h-screen bg-[#040608] text-[#e5e7eb] selection:bg-[#d4af37] selection:text-black font-sans relative overflow-x-hidden">
          {/* Parallax Atmospheric Background Layer with Seamless Athlete Cutout */}
          <BackgroundAtmosphere />

          {/* Top Navbar */}
          <div className="relative z-50">
            <Navbar />
          </div>

          {/* Main Visitor Content Flow */}
          <main className="relative z-10">
            <HeroSection />
            <AboutSection />
            <CareerTimeline />
            <PlayerProfileSection />
            <GoalsGallery />
            <TransfersShowcase />
            <RepresentedPlayersSection />
          </main>

          <Footer />

          {/* Scroll to Top Trigger */}
          {showScrollTop && (
            <div className="fixed bottom-6 right-6 z-40">
              <button
                onClick={scrollToTop}
                className="w-10 h-10 rounded-full bg-[#0d1219]/90 border border-[#202d3d] hover:border-[#d4af37] text-[#9ca3af] hover:text-[#d4af37] flex items-center justify-center shadow-xl backdrop-blur-md transition-all cursor-pointer"
                title="Back to Top"
                aria-label="Back to Top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </CMSProvider>
  );
}
