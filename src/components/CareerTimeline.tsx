import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Award, Shield, Calendar, MapPin, ChevronRight, Activity } from 'lucide-react';

export const CareerTimeline: React.FC = () => {
  const { data } = useCMS();
  const [selectedClubId, setSelectedClubId] = useState<string>(data.careerClubs[0]?.id || '');

  const activeClub = data.careerClubs.find((c) => c.id === selectedClubId) || data.careerClubs[0];

  return (
    <section id="career" className="relative py-14 sm:py-20 bg-[#06080b] border-t border-[#141a24] overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#10b981]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#d4af37]" />
              <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#d4af37]">
                CHRONOLOGICAL RECORD
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-4xl sm:text-6xl text-white tracking-tight uppercase">
              THE JOURNEY
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#9ca3af] max-w-md">
            Over 300 professional top-flight fixtures, captaincy honors, and continental African competition campaigns.
          </p>
        </div>

        {/* Interactive Timeline Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 mb-10">
          {data.careerClubs.map((club, idx) => {
            const isSelected = club.id === activeClub?.id;
            return (
              <button
                key={club.id}
                id={`timeline-club-btn-${idx}`}
                onClick={() => setSelectedClubId(club.id)}
                className={`flex flex-col items-start p-4 rounded-sm border text-left transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-[#141b24] border-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.15)]'
                    : 'bg-[#0a0d12] border-[#1c2430] hover:border-[#2d3848] text-[#9ca3af] hover:text-white'
                }`}
              >
                <span className="text-[10px] font-mono tracking-widest text-[#d4af37] uppercase">
                  {club.period}
                </span>
                <span className={`font-heading font-bold text-sm sm:text-base tracking-wide mt-1 uppercase ${
                  isSelected ? 'text-white' : 'text-[#cbd5e1]'
                }`}>
                  {club.shortName || club.clubName}
                </span>
                {club.isCaptain && (
                  <span className="mt-2 inline-flex items-center gap-1 text-[9px] font-mono tracking-widest text-[#10b981] uppercase">
                    <Award className="w-2.5 h-2.5" /> CAPTAIN
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Club Spotlight Dossier */}
        {activeClub && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeClub.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="bg-[#0b0f16] border border-[#232c3b] p-6 sm:p-10 rounded-sm relative overflow-hidden"
            >
              {/* Watermark ShortName */}
              <div className="absolute -right-6 -bottom-10 font-heading font-extrabold text-7xl sm:text-9xl text-white/[0.03] select-none pointer-events-none uppercase">
                {activeClub.shortName}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left Club Info */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 bg-[#161f2c] border border-[#2d3b4f] text-xs font-mono tracking-wider text-[#d4af37] uppercase rounded-sm">
                      {activeClub.period}
                    </span>
                    <span className="px-3 py-1 bg-[#10241b] border border-[#1b4332] text-xs font-mono tracking-wider text-[#10b981] uppercase rounded-sm flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5" />
                      {activeClub.league}
                    </span>
                    {activeClub.isCaptain && (
                      <span className="px-3 py-1 bg-[#241f10] border border-[#4d3e18] text-xs font-mono tracking-wider text-[#e6c65e] uppercase rounded-sm flex items-center gap-1.5">
                        <Trophy className="w-3.5 h-3.5" />
                        FORMER CLUB CAPTAIN
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading font-extrabold text-3xl sm:text-5xl text-white uppercase tracking-tight">
                    {activeClub.clubName}
                  </h3>

                  <p className="text-base sm:text-lg text-[#cbd5e1] leading-relaxed max-w-2xl font-normal">
                    {activeClub.description}
                  </p>

                  {activeClub.highlightNote && (
                    <div className="flex items-center gap-2.5 text-xs font-mono tracking-wider text-[#d4af37] uppercase">
                      <Activity className="w-4 h-4 text-[#d4af37]" />
                      <span>{activeClub.highlightNote}</span>
                    </div>
                  )}
                </div>

                {/* Right Club Stats Block */}
                <div className="lg:col-span-5 grid grid-cols-2 gap-4 bg-[#10151e] border border-[#1e2736] p-6 rounded-sm">
                  <div className="p-4 border-r border-b border-[#1c2432]">
                    <span className="text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase block">
                      PRIMARY ROLE
                    </span>
                    <span className="font-heading font-bold text-lg text-white uppercase mt-1 block">
                      {activeClub.position}
                    </span>
                  </div>

                  <div className="p-4 border-b border-[#1c2432]">
                    <span className="text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase block">
                      APPEARANCES
                    </span>
                    <span className="font-display text-3xl sm:text-4xl text-[#d4af37] mt-1 block">
                      {activeClub.appearances || 'Verified Match Log'}
                    </span>
                  </div>

                  <div className="p-4 border-r border-[#1c2432]">
                    <span className="text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase block">
                      GOALS RECORDED
                    </span>
                    <span className="font-display text-3xl sm:text-4xl text-white mt-1 block">
                      {activeClub.goals || 'Defensive Clean Sheets'}
                    </span>
                  </div>

                  <div className="p-4 flex flex-col justify-center">
                    <span className="text-[10px] font-mono tracking-widest text-[#10b981] uppercase block">
                      STATUS
                    </span>
                    <span className="font-bold text-xs text-white uppercase tracking-wider mt-1">
                      Verified Career Record
                    </span>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        )}

      </div>
    </section>
  );
};
