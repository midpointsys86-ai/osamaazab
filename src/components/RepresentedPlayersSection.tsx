import React from 'react';
import { useCMS } from '../context/CMSContext';
import { motion } from 'motion/react';
import { Shield, UserCheck, ArrowUpRight } from 'lucide-react';

export const RepresentedPlayersSection: React.FC = () => {
  const { data } = useCMS();

  return (
    <section id="players" className="relative py-14 sm:py-20 bg-[#06080b] border-t border-[#141a24] overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#10b981]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2.5">
              <span className="w-8 h-[2px] bg-[#d4af37]" />
              <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#d4af37]">
                TALENT ROSTER & CLIENT PROFILES
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight uppercase">
              PLAYERS<br />I REPRESENT
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#9ca3af] max-w-md">
            Dedicated representation focusing on athlete performance, tactical growth, and international exposure.
          </p>
        </div>

        {/* Players Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.players.map((player, idx) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#0a0d13] border border-[#1b232e] hover:border-[#d4af37]/50 rounded-sm overflow-hidden flex flex-col justify-between group transition-all"
            >
              <div className="p-6">
                {/* Status & Nationality */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#161d27]">
                  <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 bg-[#121924] border border-[#222e40] text-[#d4af37] rounded-sm">
                    {player.status}
                  </span>
                  <span className="text-xs font-mono text-[#9ca3af] uppercase">
                    {player.nationality}
                  </span>
                </div>

                {/* Player Name & Position */}
                <h3 className="font-heading font-extrabold text-2xl text-white uppercase tracking-wide group-hover:text-[#d4af37] transition-colors">
                  {player.name}
                </h3>
                <p className="text-xs font-bold font-mono text-[#10b981] uppercase mt-1">
                  {player.position}
                </p>

                {/* Details Pill Strip */}
                <div className="grid grid-cols-2 gap-3 my-5 p-3 bg-[#0f141c] border border-[#1b232f] rounded-sm text-xs">
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-[#9ca3af] uppercase block">
                      CURRENT CLUB
                    </span>
                    <span className="font-semibold text-white uppercase truncate block mt-0.5">
                      {player.currentClub}
                    </span>
                  </div>
                  {player.age && (
                    <div>
                      <span className="text-[9px] font-mono tracking-widest text-[#9ca3af] uppercase block">
                        AGE / PHYSICAL
                      </span>
                      <span className="font-semibold text-white uppercase block mt-0.5">
                        {player.age} yrs {player.height ? `· ${player.height}` : ''}
                      </span>
                    </div>
                  )}
                </div>

                {player.marketNote && (
                  <p className="text-xs text-[#9ca3af] leading-relaxed">
                    {player.marketNote}
                  </p>
                )}
              </div>

              {/* Card Footer CTA */}
              <div className="p-4 bg-[#0d1118] border-t border-[#171f2a] flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#9ca3af] uppercase">
                  CONFIDENTIAL DOSSIER
                </span>
                <a
                  href="#transfers"
                  className="text-xs font-bold text-[#d4af37] hover:text-white flex items-center gap-1 uppercase tracking-wider transition-colors"
                >
                  <span>TRANSFER RECORD</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
