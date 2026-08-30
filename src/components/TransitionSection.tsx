import React from 'react';
import { useCMS } from '../context/CMSContext';
import { motion } from 'motion/react';
import { ArrowRight, UserCheck, Briefcase, Zap, ShieldCheck } from 'lucide-react';

export const TransitionSection: React.FC = () => {
  const { data } = useCMS();

  return (
    <section className="relative py-28 sm:py-36 bg-[#07090d] border-t border-b border-[#18202c] overflow-hidden">
      {/* Background Lighting Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[300px] bg-[#d4af37]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Subtitle tag */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#131922] border border-[#263345] text-xs font-mono tracking-[0.25em] text-[#d4af37] uppercase mb-6"
        >
          <span>THE STRATEGIC TURNING POINT</span>
        </motion.div>

        {/* Main Big Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-extrabold text-4xl sm:text-7xl lg:text-8xl text-white tracking-tight uppercase mb-4"
        >
          A NEW CHAPTER.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-xl font-bold tracking-widest text-[#9ca3af] uppercase max-w-2xl mx-auto mb-16"
        >
          FROM PROFESSIONAL PLAYER <span className="text-[#d4af37]">→</span> FOOTBALL AGENT
        </motion.p>

        {/* Visual Progression: PLAYER -> REPRESENTATION -> OPPORTUNITY */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          
          {/* Step 1: PLAYER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 bg-[#0b0e14] border border-[#1d2633] rounded-sm text-left relative group hover:border-[#10b981]/50 transition-all"
          >
            <span className="text-[10px] font-mono tracking-widest text-[#10b981] uppercase block mb-2">
              01 · THE FOUNDATION
            </span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight uppercase mb-3">
              PLAYER
            </h3>
            <p className="text-sm text-[#9ca3af] leading-relaxed">
              341 senior matches, tactical mastery of the pitch, dressing room leadership, and direct experience with transfer pressures.
            </p>
          </motion.div>

          {/* Step 2: REPRESENTATION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 bg-[#10151f] border border-[#d4af37]/60 rounded-sm text-left relative shadow-[0_0_25px_rgba(212,175,55,0.15)] group transition-all"
          >
            <span className="text-[10px] font-mono tracking-widest text-[#d4af37] uppercase block mb-2">
              02 · THE ADVOCACY
            </span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#d4af37] tracking-tight uppercase mb-3">
              REPRESENTATION
            </h3>
            <p className="text-sm text-[#cbd5e1] leading-relaxed">
              Elite contract negotiation, transparent career roadmaps, dispute defense, and unwavering player-first loyalty.
            </p>
          </motion.div>

          {/* Step 3: OPPORTUNITY */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-8 bg-[#0b0e14] border border-[#1d2633] rounded-sm text-left relative group hover:border-[#d4af37]/50 transition-all"
          >
            <span className="text-[10px] font-mono tracking-widest text-[#10b981] uppercase block mb-2">
              03 · THE FUTURE
            </span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight uppercase mb-3">
              OPPORTUNITY
            </h3>
            <p className="text-sm text-[#9ca3af] leading-relaxed">
              Unlocking doors across domestic leagues, Gulf regions, and international clubs for the next generation of football talent.
            </p>
          </motion.div>

        </div>

        {/* Transition Quote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-heading text-lg sm:text-2xl text-white font-medium max-w-3xl mx-auto italic leading-relaxed"
        >
          “{data.transitionQuote}”
        </motion.p>

      </div>
    </section>
  );
};
