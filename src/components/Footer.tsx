import React from 'react';
import { useCMS } from '../context/CMSContext';
import { ArrowUp, ShieldCheck } from 'lucide-react';
import { SocialLinks } from './SocialLinks';

export const Footer: React.FC = () => {
  const { data } = useCMS();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-20 bg-[#030507] border-t border-[#16202d] py-5 text-[#94a3b8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b border-[#16202d]">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm border border-[#d4af37]/50 bg-[#0c121a] flex items-center justify-center text-[#d4af37] font-heading font-extrabold text-xs tracking-wider shadow-sm">
              OA
            </div>
            <div>
              <h3 className="font-heading font-black text-sm text-white uppercase tracking-wider">
                {data.profile.fullName}
              </h3>
              <p className="text-[11px] text-[#94a3b8] tracking-wide">
                {data.profile.role} · {data.profile.location}
              </p>
            </div>
          </div>

          {/* Social Links Bar (TikTok, Facebook, Instagram) */}
          <div className="flex items-center gap-2">
            <SocialLinks variant="bar" />
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-semibold tracking-wider uppercase">
            <a href="#about" className="hover:text-[#d4af37] transition-colors">ABOUT</a>
            <a href="#career" className="hover:text-[#d4af37] transition-colors">CAREER</a>
            <a href="#profile" className="hover:text-[#d4af37] transition-colors">PROFILE</a>
            <a href="#goals" className="hover:text-[#d4af37] transition-colors">GOALS</a>
            <a href="#transfers" className="hover:text-[#d4af37] transition-colors">TRANSFERS</a>
            <a href="#players" className="hover:text-[#d4af37] transition-colors">PLAYERS</a>
          </nav>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="w-8 h-8 rounded-sm bg-[#0a0f16] border border-[#202d3d] flex items-center justify-center text-white hover:text-[#d4af37] hover:border-[#d4af37] transition-all cursor-pointer shadow-sm"
            title="Scroll to Top"
            aria-label="Scroll to Top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom Rights & Verified Status */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p className="font-mono tracking-wider text-slate-300 text-xs flex items-center gap-1.5">
            <span>ALL COPYRIGHT 2026</span>
            <a
              href="https://instagram.com/solimanmedia"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#d4af37] hover:text-white font-bold tracking-widest underline decoration-[#d4af37]/60 underline-offset-4 transition-colors cursor-pointer"
            >
              SOLIMANMEDIA
            </a>
          </p>

          <div className="flex items-center gap-1.5 font-mono text-[#10b981] uppercase text-[10px] tracking-wider">
            <ShieldCheck className="w-4 h-4 text-[#10b981]" />
            <span>VERIFIED ATHLETE & FOOTBALL AGENT DOSSIER</span>
          </div>
        </div>

      </div>
    </footer>
  );
};


