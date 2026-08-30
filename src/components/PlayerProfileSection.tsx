import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { motion } from 'motion/react';
import { Shield, Crosshair, Zap, Compass, Award, Activity, CheckCircle2 } from 'lucide-react';

export const PlayerProfileSection: React.FC = () => {
  const { data } = useCMS();
  const { profile } = data;

  const [activeTab, setActiveTab] = useState<'attributes' | 'tactical' | 'bio'>('attributes');

  const profileSpecs = [
    { label: 'FULL NAME', value: profile.fullName },
    { label: 'DATE OF BIRTH', value: profile.dob },
    { label: 'PLACE OF BIRTH', value: profile.placeOfBirth },
    { label: 'NATIONALITY', value: profile.nationality },
    { label: 'HEIGHT', value: profile.height },
    { label: 'PRIMARY POSITION', value: profile.primaryPosition, highlight: true },
    { label: 'OTHER POSITIONS', value: profile.otherPositions },
    { label: 'PREFERRED FOOT', value: profile.preferredFoot },
  ];

  const scoutingAttributes = [
    { name: 'Tactical Leadership & Captaincy', rating: 96, category: 'Mental' },
    { name: 'Defensive 1v1 & Marking', rating: 92, category: 'Defending' },
    { name: 'Positional Discipline & Awareness', rating: 94, category: 'Tactical' },
    { name: 'Flank Overlap & Crossing', rating: 88, category: 'Attacking' },
    { name: 'Continental Match Temperament', rating: 95, category: 'Experience' },
    { name: 'Defensive Transition Speed', rating: 89, category: 'Physical' },
  ];

  return (
    <section id="profile" className="relative py-14 sm:py-20 bg-[#080b10] border-t border-[#161c24] overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#10b981]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#d4af37]" />
              <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#d4af37]">
                SCOUTING DOSSIER & TECHNICAL BIOGRAPHY
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-4xl sm:text-6xl text-white tracking-tight uppercase">
              PLAYER PROFILE
            </h2>
          </div>
          
          {/* Tabs */}
          <div className="flex items-center gap-2 p-1 bg-[#10141c] border border-[#202936] rounded-sm">
            <button
              onClick={() => setActiveTab('attributes')}
              className={`px-4 py-2 text-xs font-bold tracking-wider uppercase rounded-sm transition-colors cursor-pointer ${
                activeTab === 'attributes'
                  ? 'bg-[#d4af37] text-black'
                  : 'text-[#9ca3af] hover:text-white'
              }`}
            >
              SCOUTING RATINGS
            </button>
            <button
              onClick={() => setActiveTab('tactical')}
              className={`px-4 py-2 text-xs font-bold tracking-wider uppercase rounded-sm transition-colors cursor-pointer ${
                activeTab === 'tactical'
                  ? 'bg-[#d4af37] text-black'
                  : 'text-[#9ca3af] hover:text-white'
              }`}
            >
              TACTICAL HEAT MAP
            </button>
          </div>
        </div>

        {/* Main Grid: Left Specs + Right Tactical / Scouting View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Dossier Card */}
          <div className="lg:col-span-5 bg-[#0b0e14] border border-[#202835] rounded-sm p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#1c2430]">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#d4af37]" />
                <span className="text-xs font-mono tracking-widest text-white uppercase">
                  VERIFIED PLAYER DOSSIER
                </span>
              </div>
              <span className="text-[10px] font-mono tracking-widest text-[#10b981] uppercase px-2 py-0.5 bg-[#10b981]/10 border border-[#10b981]/30 rounded-sm">
                OFFICIAL RECORD
              </span>
            </div>

            {/* Spec Items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
              {profileSpecs.map((item, idx) => (
                <div
                  key={item.label}
                  className={`p-3 rounded-sm bg-[#0f131a] border border-[#1a212c] ${
                    item.highlight ? 'border-[#d4af37]/40 bg-[#171b12]/50' : ''
                  }`}
                >
                  <span className="text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase block">
                    {item.label}
                  </span>
                  <span
                    className={`font-heading font-bold text-sm sm:text-base tracking-wide uppercase mt-0.5 block ${
                      item.highlight ? 'text-[#d4af37]' : 'text-white'
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Career Summary Note */}
            <div className="p-4 bg-[#121721] border-l-2 border-[#d4af37] text-xs text-[#cbd5e1] leading-relaxed">
              Renowned across the Egyptian Premier League for unwavering tactical discipline, defensive compactness, vocal leadership, and high-intensity overlapping runs down the right flank.
            </div>
          </div>

          {/* Right Column: Interactive Scouting Radar / Tactical Board */}
          <div className="lg:col-span-7 bg-[#0b0e14] border border-[#202835] rounded-sm p-6 sm:p-8">
            {activeTab === 'attributes' ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#1c2430]">
                  <span className="text-xs font-mono tracking-widest text-white uppercase flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#10b981]" />
                    CORE TECHNICAL & MENTAL ATTRIBUTES
                  </span>
                  <span className="text-xs font-mono text-[#9ca3af]">SCALE: /100</span>
                </div>

                <div className="space-y-5">
                  {scoutingAttributes.map((attr) => (
                    <div key={attr.name} className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-heading font-semibold text-white uppercase tracking-wider">
                          {attr.name}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-[#9ca3af] uppercase px-1.5 py-0.5 bg-[#141922] rounded-sm">
                            {attr.category}
                          </span>
                          <span className="font-mono font-bold text-[#d4af37] text-sm">
                            {attr.rating}
                          </span>
                        </div>
                      </div>
                      {/* Bar */}
                      <div className="w-full h-2 bg-[#141922] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${attr.rating}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-[#10b981] via-[#d4af37] to-[#fce89f] rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#1c2430]">
                  <div className="p-3 bg-[#111620] text-center rounded-sm">
                    <span className="font-display text-2xl text-white">15+</span>
                    <span className="text-[10px] font-mono text-[#9ca3af] uppercase block">Top Flight Seasons</span>
                  </div>
                  <div className="p-3 bg-[#111620] text-center rounded-sm">
                    <span className="font-display text-2xl text-[#d4af37]">CAF</span>
                    <span className="text-[10px] font-mono text-[#9ca3af] uppercase block">Confed Cup Stages</span>
                  </div>
                  <div className="p-3 bg-[#111620] text-center rounded-sm">
                    <span className="font-display text-2xl text-[#10b981]">100%</span>
                    <span className="text-[10px] font-mono text-[#9ca3af] uppercase block">Verified Record</span>
                  </div>
                </div>
              </div>
            ) : (
              /* Tactical Pitch Diagram */
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#1c2430]">
                  <span className="text-xs font-mono tracking-widest text-white uppercase flex items-center gap-2">
                    <Crosshair className="w-4 h-4 text-[#10b981]" />
                    PRIMARY POSITIONAL ZONE: RIGHT BACK (RB / RWB)
                  </span>
                  <span className="text-xs font-mono text-[#10b981]">HIGH DEFENSIVE COVERAGE</span>
                </div>

                {/* Pitch Diagram Box */}
                <div className="relative w-full aspect-[16/10] bg-[#0d1510] border border-[#1b3022] rounded-sm overflow-hidden flex items-center justify-center p-4">
                  {/* Pitch lines */}
                  <svg className="w-full h-full opacity-40" viewBox="0 0 400 250">
                    {/* Outline */}
                    <rect x="10" y="10" width="380" height="230" fill="none" stroke="#2a4d35" strokeWidth="1.5" />
                    {/* Center line */}
                    <line x1="200" y1="10" x2="200" y2="240" stroke="#2a4d35" strokeWidth="1.5" />
                    <circle cx="200" cy="125" r="40" fill="none" stroke="#2a4d35" strokeWidth="1.5" />
                    {/* Penalty Boxes */}
                    <rect x="10" y="55" width="65" height="140" fill="none" stroke="#2a4d35" strokeWidth="1.5" />
                    <rect x="325" y="55" width="65" height="140" fill="none" stroke="#2a4d35" strokeWidth="1.5" />
                    {/* Goals */}
                    <rect x="2" y="95" width="8" height="60" fill="none" stroke="#2a4d35" strokeWidth="1" />
                    <rect x="390" y="95" width="8" height="60" fill="none" stroke="#2a4d35" strokeWidth="1" />
                  </svg>

                  {/* Heatmap highlights on Right Back flank (bottom half along right-to-left attack) */}
                  <div className="absolute bottom-6 right-16 w-44 h-24 bg-gradient-to-t from-[#10b981]/50 via-[#d4af37]/40 to-transparent rounded-full blur-xl pointer-events-none" />
                  <div className="absolute bottom-10 right-28 w-20 h-16 bg-[#d4af37]/60 rounded-full blur-md pointer-events-none" />

                  {/* Player Position Marker */}
                  <div className="absolute bottom-10 right-24 flex flex-col items-center">
                    <div className="w-7 h-7 rounded-full bg-[#d4af37] text-black font-extrabold text-xs flex items-center justify-center shadow-[0_0_15px_#d4af37] animate-pulse">
                      12
                    </div>
                    <span className="text-[10px] font-mono font-bold text-white bg-black/80 px-2 py-0.5 rounded-sm mt-1">
                      RB · OSAMA AZAB
                    </span>
                  </div>

                  {/* Tactical Arrows */}
                  <div className="absolute bottom-14 right-48 flex items-center gap-1 text-[#10b981]">
                    <span className="text-[10px] font-mono uppercase tracking-widest">Overlap & High Press</span>
                    <span className="text-base">←</span>
                  </div>
                </div>

                <p className="text-xs text-[#9ca3af] leading-relaxed">
                  Specialized in maintaining tight defensive lines, executing early crosses into the final third, and switching seamlessly to central defense or right midfield when tactical flexibility was demanded.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
