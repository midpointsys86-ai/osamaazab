import React from 'react';
import { useCMS } from '../context/CMSContext';
import { motion } from 'motion/react';
import { ShieldCheck, Compass, Users, TrendingUp } from 'lucide-react';
import { CLOUDINARY_IMAGES } from '../lib/cloudinary';

export const AboutSection: React.FC = () => {
  const { data } = useCMS();

  const iconMap: Record<number, React.ReactNode> = {
    0: <Users className="w-5 h-5 text-[#d4af37]" />,
    1: <Compass className="w-5 h-5 text-[#10b981]" />,
    2: <TrendingUp className="w-5 h-5 text-[#d4af37]" />,
    3: <ShieldCheck className="w-5 h-5 text-[#10b981]" />,
  };

  const aboutCutoutSrc = data.aboutCutoutImage || CLOUDINARY_IMAGES.osamaTransparent;

  return (
    <section id="about" className="relative py-14 sm:py-24 bg-[#080b0f] border-t border-[#161c24] overflow-hidden">
      {/* Background Subtle Pitch Geometry & Grid */}
      <div className="absolute inset-0 stadium-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Transparent Integrated Athlete Player Cutout in Background */}
      <div className="absolute right-0 sm:right-[3%] lg:right-[6%] xl:right-[10%] top-[4%] bottom-[6%] w-[260px] sm:w-[420px] lg:w-[520px] xl:w-[580px] pointer-events-none select-none z-0 overflow-hidden">
        {/* Ambient backlight glow */}
        <div className="absolute inset-0 top-1/4 bg-radial from-[#d4af37]/15 via-[#10b981]/10 to-transparent blur-[90px] pointer-events-none" />
        
        <img
          src={aboutCutoutSrc}
          alt="Osama Azab - Background Silhouette"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain object-bottom opacity-20 sm:opacity-25 filter contrast-125 brightness-110 pointer-events-none"
          style={{
            maskImage:
              'linear-gradient(to top, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to left, black 40%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to top, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to left, black 40%, transparent 100%)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'destination-in',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Pre-Title Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-[#d4af37]" />
          <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#d4af37]">
            INSIGHT · AUTHORITY · VISION
          </span>
        </div>

        {/* Major Editorial Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight uppercase max-w-4xl leading-tight mb-8"
        >
          {data.aboutHeadline}
        </motion.h2>

        {/* Two-Column Editorial Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-10">
          
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-6 text-base sm:text-lg leading-relaxed text-[#cbd5e1] font-normal"
          >
            {data.aboutText.map((paragraph, idx) => (
              <p key={idx} className={idx === 0 ? 'text-xl sm:text-2xl text-white font-medium leading-relaxed' : ''}>
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Right Quote & Authority Dossier Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 bg-[#0e1219]/90 backdrop-blur-md border border-[#222a36] p-8 rounded-sm relative shadow-xl"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#d4af37]/5 rounded-bl-full pointer-events-none" />
            <span className="text-[10px] font-mono tracking-widest text-[#d4af37] uppercase block mb-4">
              THE AGENT’S EDGE
            </span>
            <blockquote className="font-heading text-lg sm:text-xl font-bold text-white tracking-wide leading-snug mb-6">
              “When a contract is negotiated, when a tactical shift is required, or when a club opportunity emerges — I speak with the voice of someone who has stood in those boots.”
            </blockquote>
            <div className="pt-6 border-t border-[#1e2733] flex items-center justify-between">
              <div>
                <p className="font-bold text-white tracking-wider text-sm">{data.profile.fullName}</p>
                <p className="text-xs text-[#9ca3af]">Licensed Football Representation</p>
              </div>
              <div className="px-3 py-1 bg-[#161c24] border border-[#2b3545] text-[10px] font-mono tracking-widest text-[#10b981] uppercase rounded-sm">
                VERIFIED CAREER
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Pillars of Football Representation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.aboutPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#0b0e14]/90 backdrop-blur-md border border-[#1b232e] hover:border-[#d4af37]/40 p-6 rounded-sm transition-all duration-300 group shadow-md"
            >
              <div className="w-10 h-10 rounded-sm bg-[#141a24] border border-[#263140] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                {iconMap[idx] || <ShieldCheck className="w-5 h-5 text-[#d4af37]" />}
              </div>
              <h3 className="font-heading font-bold text-lg text-white tracking-wide uppercase mb-2 group-hover:text-[#d4af37] transition-colors">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#9ca3af] leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
