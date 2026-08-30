import React from 'react';
import { useCMS } from '../context/CMSContext';
import { motion } from 'motion/react';
import { Trophy, Award, Shield, Flag, CheckCircle } from 'lucide-react';

export const LegacySection: React.FC = () => {
  const { data } = useCMS();

  return (
    <section id="legacy" className="relative py-24 sm:py-32 bg-[#06080b] border-t border-[#161c24] overflow-hidden">
      {/* Background Stadium Floodlights & Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#10b981]/10 via-[#d4af37]/10 to-transparent blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-[#d4af37]" />
            <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#d4af37]">
              DECISIVE NUMBERS & MILESTONES
            </span>
            <span className="w-6 h-[2px] bg-[#d4af37]" />
          </div>
          <h2 className="font-heading font-extrabold text-4xl sm:text-6xl text-white tracking-tight uppercase mb-4">
            THE LEGACY
          </h2>
          <p className="text-base text-[#9ca3af]">
            A career forged in the intensity of the Egyptian Premier League, African continental tournaments, and the honor of leading Port Said’s Al Masry SC.
          </p>
        </div>

        {/* Big Numbers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {data.legacyStats.map((stat, idx) => (
            <motion.div
              key={stat.id || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-8 rounded-sm border relative overflow-hidden flex flex-col justify-between ${
                stat.highlight
                  ? 'bg-[#0f141c] border-[#d4af37]/60 shadow-[0_0_30px_rgba(212,175,55,0.12)]'
                  : 'bg-[#0a0d13] border-[#1c2432]'
              }`}
            >
              {stat.highlight && (
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#d4af37]/10 rounded-bl-full pointer-events-none" />
              )}

              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase block mb-2">
                  VERIFIED STAT #{idx + 1}
                </span>
                <span
                  className={`font-display text-5xl sm:text-6xl tracking-tight leading-none block ${
                    stat.highlight ? 'gold-gradient-text' : 'text-white'
                  }`}
                >
                  {stat.number}
                </span>
              </div>

              <div className="mt-8 pt-4 border-t border-[#18212d]">
                <h3 className="font-heading font-bold text-sm tracking-wider text-white uppercase">
                  {stat.label}
                </h3>
                <p className="text-xs text-[#9ca3af] mt-1 leading-relaxed">
                  {stat.subtext}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Highlights Banner */}
        <div className="bg-[#0c1017] border border-[#202937] p-8 rounded-sm grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-sm bg-[#141b25] border border-[#273548] flex items-center justify-center text-[#d4af37] shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-white uppercase text-sm">Al Masry Captaincy</h4>
              <p className="text-xs text-[#9ca3af] mt-1">
                Wore the captain’s armband for over 4 seasons, embodying the spirit and resilience of Port Said.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-sm bg-[#141b25] border border-[#273548] flex items-center justify-center text-[#10b981] shrink-0">
              <Flag className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-white uppercase text-sm">CAF Continental Stages</h4>
              <p className="text-xs text-[#9ca3af] mt-1">
                Competed in the prestigious CAF Confederation Cup against the top clubs of the African continent.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-sm bg-[#141b25] border border-[#273548] flex items-center justify-center text-[#d4af37] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-white uppercase text-sm">15+ Top-Flight Seasons</h4>
              <p className="text-xs text-[#9ca3af] mt-1">
                Unbroken longevity at the pinnacle of Egyptian and North African professional football.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
