import React from 'react';
import { useCMS } from '../context/CMSContext';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Zap,
} from 'lucide-react';
import { SocialLinks } from './SocialLinks';

export const HeroSection: React.FC = () => {
  const { data } = useCMS();

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] w-full flex flex-col justify-between overflow-hidden pt-28 sm:pt-32 pb-10 z-10"
    >
      {/* Side Decorative Coordinates */}
      <div className="hidden xl:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col items-center gap-6 z-20 pointer-events-none">
        <span className="text-[10px] font-mono tracking-[0.4em] text-[#64748b] uppercase rotate-180 [writing-mode:vertical-lr]">
          {data.profile.location}
        </span>
        <div className="w-[1.5px] h-16 bg-gradient-to-b from-[#d4af37] via-[#10b981] to-transparent opacity-80" />
        <span className="text-[10px] font-mono tracking-[0.4em] text-[#d4af37] uppercase rotate-180 [writing-mode:vertical-lr]">
          ATHLETE & AGENT
        </span>
      </div>

      {/* Main Hero Content Area */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center items-start text-left z-10 py-6">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="w-full max-w-4xl flex flex-col items-start"
        >
          {/* Trust Verification Chip */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0a0f17]/90 border border-[#1e2c3d] text-xs font-semibold tracking-wider text-[#d4af37] mb-6 backdrop-blur-md shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#cbd5e1]">
              OFFICIAL FOOTBALL PORTFOLIO & AGENT REPRESENTATION
            </span>
          </div>

          {/* Large Editorial Translucent & Outlined Headline (شفاف وظاهر) */}
          <div className="relative mb-5">
            {/* Ambient Watermark Stroke Outline behind Headline */}
            <div className="absolute -top-6 -left-2 sm:-top-10 sm:-left-4 select-none pointer-events-none opacity-20 font-heading font-black text-6xl sm:text-8xl lg:text-9xl tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(212,175,55,0.4)] leading-none z-0">
              {data.profile.heroHeadline1} {data.profile.heroHeadline2}
            </div>

            <h1 className="relative z-10 font-heading font-black text-5xl sm:text-7xl lg:text-8xl xl:text-9xl tracking-tight leading-[0.9] uppercase select-none">
              {/* Translucent Frosted Glass Text with Crisp White Outline */}
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white/95 via-white/60 to-white/25 [-webkit-text-stroke:1.5px_rgba(255,255,255,0.8)] drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)]">
                {data.profile.heroHeadline1}
              </span>
              {/* Translucent Metallic Gold Gradient Text with Gold Outline */}
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#ffea9f]/95 via-[#d4af37]/65 to-[#8a681c]/30 [-webkit-text-stroke:1.5px_rgba(212,175,55,0.85)] drop-shadow-[0_10px_40px_rgba(212,175,55,0.35)]">
                {data.profile.heroHeadline2}
              </span>
            </h1>
          </div>

          {/* Subtitle & Role Badges in Translucent Frosted Containers */}
          <div className="p-3 sm:p-4 rounded-sm bg-[#0a0f17]/50 backdrop-blur-md border border-white/10 mb-4 max-w-2xl">
            <p className="text-base sm:text-xl font-medium tracking-wide text-[#f8fafc] leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              {data.profile.heroSubheadline || 'Former Professional Footballer · Premier Football Agent & Strategic Advisor'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-[#94a3b8] mb-8">
            <span className="px-3 py-1.5 rounded-sm bg-[#080d14]/60 backdrop-blur-md border border-[#10b981]/40 text-[#10b981] font-mono font-bold uppercase shadow-sm">
              RIGHT-BACK ICON
            </span>
            <span className="text-white/40">·</span>
            <span className="px-3 py-1.5 rounded-sm bg-[#080d14]/60 backdrop-blur-md border border-[#d4af37]/50 text-[#d4af37] font-mono font-bold uppercase shadow-sm">
              FORMER AL MASRY CAPTAIN
            </span>
            <span className="text-white/40">·</span>
            <span className="px-3 py-1.5 rounded-sm bg-[#080d14]/60 backdrop-blur-md border border-[#60a5fa]/40 text-[#60a5fa] font-mono font-bold uppercase shadow-sm">
              CONFIDENTIAL TRANSFERS
            </span>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
            <a
              href="#transfers"
              id="hero-view-dealroom-btn"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-sm text-xs font-black tracking-widest uppercase bg-gradient-to-r from-[#d4af37] via-[#e5c250] to-[#c5a059] text-black hover:brightness-110 transition-all shadow-[0_4px_30px_rgba(212,175,55,0.35)] group cursor-pointer"
            >
              <span>EXPLORE THE DEAL ROOM</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#players"
              id="hero-view-players-btn"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-sm text-xs font-bold tracking-widest uppercase bg-[#0c121a]/90 backdrop-blur-md border border-[#243346] text-white hover:border-[#d4af37] hover:text-[#d4af37] transition-all shadow-lg cursor-pointer"
            >
              <span>REPRESENTED TALENTS</span>
              <ArrowUpRight className="w-4 h-4 text-[#d4af37]" />
            </a>
          </div>

          {/* Prominent Official Social Media Channels (TikTok, Facebook, Snapchat, Instagram, LinkedIn) */}
          <div className="w-full pt-6 border-t border-[#16202c]">
            <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-[#94a3b8] uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>OFFICIAL SOCIAL MEDIA CHANNELS</span>
            </div>
            <SocialLinks variant="hero" />
          </div>

        </motion.div>

      </div>

      {/* Bottom Hero Statistics Strip */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-[#080d14]/65 backdrop-blur-xl border border-white/10 p-5 sm:p-6 rounded-sm shadow-2xl">
          {data.heroStats.map((stat, idx) => (
            <div
              key={stat.id || idx}
              id={`hero-stat-card-${idx}`}
              className="flex flex-col items-center sm:items-start text-center sm:text-left px-3 sm:px-4 py-2 border-r border-[#15202e] last:border-r-0"
            >
              <span
                className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-none ${
                  stat.highlight ? 'text-[#d4af37] gold-glow' : 'text-white'
                }`}
              >
                {stat.value}
              </span>
              <span className="text-[11px] sm:text-xs font-bold tracking-wider text-[#94a3b8] uppercase mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="flex items-center justify-center gap-2 text-[10px] font-mono tracking-[0.35em] text-[#64748b] uppercase mt-6">
          <ArrowDown className="w-3.5 h-3.5 text-[#d4af37] animate-bounce" />
          <span>SCROLL TO EXPLORE PORTFOLIO</span>
        </div>
      </div>
    </section>
  );
};

