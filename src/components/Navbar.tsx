import React, { useState, useEffect } from 'react';
import { useCMS } from '../context/CMSContext';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { LiveTicker } from './LiveTicker';

export const Navbar: React.FC = () => {
  const { data } = useCMS();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'ABOUT', href: '#about' },
    { label: 'CAREER', href: '#career' },
    { label: 'PROFILE', href: '#profile' },
    { label: 'GOALS', href: '#goals' },
    { label: 'TRANSFERS', href: '#transfers' },
    { label: 'PLAYERS', href: '#players' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#05070a]/95 backdrop-blur-xl border-b border-[#202937]/90 shadow-2xl'
          : 'bg-[#05070a]/80 backdrop-blur-md border-b border-[#141b25]/60'
      }`}
    >
      {/* Top Ticker Broadcast Bar */}
      {!scrolled && <LiveTicker />}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Logo / Monogram */}
        <a
          href="#"
          id="navbar-brand-logo"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="w-10 h-10 rounded-sm border border-[#d4af37]/50 bg-[#0f141d] flex items-center justify-center text-[#d4af37] font-heading font-extrabold text-lg tracking-wider transition-all duration-300 group-hover:border-[#d4af37] group-hover:shadow-[0_0_15px_rgba(212,175,55,0.35)]">
            OA
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold tracking-widest text-sm sm:text-base text-white group-hover:text-[#d4af37] transition-colors">
              {data.profile.fullName.toUpperCase()}
            </span>
            <span className="text-[10px] tracking-[0.25em] text-[#94a3b8] uppercase font-mono">
              Football Agent & Legacy
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav id="desktop-nav-menu" className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-semibold tracking-wider text-[#94a3b8] hover:text-white transition-colors relative py-1 hover:after:w-full after:w-0 after:h-[1.5px] after:bg-[#d4af37] after:absolute after:bottom-0 after:left-0 after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Primary CTA */}
          <a
            href="#transfers"
            id="nav-work-with-osama-btn"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-sm text-xs font-bold tracking-widest uppercase bg-gradient-to-r from-[#d4af37] via-[#e5c250] to-[#c5a059] text-black hover:brightness-110 transition-all shadow-[0_2px_15px_rgba(212,175,55,0.3)] cursor-pointer"
          >
            <span>THE DEAL ROOM</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-[#d4af37] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#070b10] border-b border-[#202937] px-6 py-6 transition-all animate-in fade-in slide-in-from-top-4"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold tracking-widest text-[#94a3b8] hover:text-[#d4af37] py-2 border-b border-[#141b25] flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4 opacity-50" />
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <a
                href="#transfers"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-sm text-xs font-bold tracking-widest uppercase bg-gradient-to-r from-[#d4af37] to-[#aa841f] text-black hover:brightness-110 transition-all"
              >
                EXPLORE TRANSFERS
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

