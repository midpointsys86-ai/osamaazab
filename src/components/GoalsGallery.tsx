import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Trophy, X, ShieldCheck, Zap } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { CLOUDINARY_IMAGES } from '../lib/cloudinary';

interface GoalVideo {
  id: string;
  videoId: string;
  title: string;
  matchContext: string;
  label: string;
  minute?: string;
  posterBg?: string;
  tag: string;
}

const DEFAULT_GOALS_LIST: GoalVideo[] = [
  {
    id: 'goal-1',
    videoId: 'KoZ3k1PmQyg',
    label: 'Goal #01',
    title: 'Precision Long-Range Strike',
    matchContext: 'Official League Match',
    minute: "34'",
    tag: 'LONG RANGE',
  },
  {
    id: 'goal-2',
    videoId: 'JK2tAZeE_jk',
    label: 'Goal #02',
    title: 'Clinical Tactical Finish',
    matchContext: 'Championship Showcase',
    minute: "68'",
    tag: 'TACTICAL FINISH',
  },
  {
    id: 'goal-3',
    videoId: 't7s6Ywv4W40',
    label: 'Goal #03',
    title: 'Decisive Match-Winning Goal',
    matchContext: 'Premier Cup Clash',
    minute: "89'",
    tag: 'MATCH WINNER',
  },
  {
    id: 'goal-4',
    videoId: '9va_8C_UZks',
    label: 'Goal #04',
    title: 'Spectacular Flank Overlap Strike',
    matchContext: 'League Classic',
    minute: "52'",
    tag: 'FLANK STRIKE',
  },
  {
    id: 'goal-5',
    videoId: 'IIbvppjIh0Y',
    label: 'Goal #05',
    title: 'Commanding Set-Piece Header',
    matchContext: 'National Derby',
    minute: "41'",
    tag: 'SET PIECE',
  },
  {
    id: 'goal-6',
    videoId: 'm5hmTAR4yzQ',
    label: 'Goal #06',
    title: 'Dynamic Box Infiltration Goal',
    matchContext: 'Egyptian Premier League',
    minute: "76'",
    tag: 'SOLO EFFORT',
  },
];

export const GoalsGallery: React.FC = () => {
  const { data } = useCMS();
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const currentPoster = data.youtubeCover || CLOUDINARY_IMAGES.unifiedGoalPoster;

  const handleCardClick = (videoId: string) => {
    if (activeVideoId === videoId) {
      setActiveVideoId(null);
    } else {
      setActiveVideoId(videoId);
    }
  };

  return (
    <section
      id="goals"
      className="relative py-14 sm:py-20 bg-[#05070a] border-t border-[#151c27] overflow-hidden"
    >
      {/* Ambient background lighting */}
      <div className="absolute top-10 left-1/4 w-[400px] h-[400px] bg-[#d4af37]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[350px] h-[350px] bg-[#10b981]/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2.5">
              <span className="w-8 h-[2px] bg-[#d4af37]" />
              <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#d4af37] flex items-center gap-1.5 font-bold">
                <Trophy className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>CAREER HIGHLIGHTS · OFFICIAL MATCH ARCHIVE</span>
              </span>
            </div>

            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight uppercase">
              GOALS <span className="text-[#d4af37]">GALLERY</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-[#94a3b8]">
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0d1219] border border-[#1f2a3a] rounded-sm text-[#d4af37]">
              <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
              <span className="font-bold">{DEFAULT_GOALS_LIST.length} ICONIC CAREER GOALS</span>
            </div>
          </div>
        </div>

        {/* Fixed Responsive Grid: 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEFAULT_GOALS_LIST.map((goal, index) => {
            const isPlaying = activeVideoId === goal.videoId;
            const posterImage = goal.posterBg || currentPoster;

            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className={`group relative rounded-sm bg-[#0a0f16] border transition-all duration-300 flex flex-col overflow-hidden shadow-xl ${
                  isPlaying
                    ? 'border-[#d4af37] ring-1 ring-[#d4af37]/40 shadow-[0_10px_35px_rgba(212,175,55,0.25)]'
                    : 'border-[#1a2433] hover:border-[#d4af37] hover:shadow-[0_12px_40px_rgba(212,175,55,0.18)] hover:scale-[1.02]'
                }`}
              >
                {/* Card Media Container / Custom Poster */}
                <div className="relative w-full aspect-[16/9] bg-[#070b10] overflow-hidden select-none">
                  {isPlaying ? (
                    <div className="relative w-full h-full">
                      {/* Close / Revert to poster button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveVideoId(null);
                        }}
                        className="absolute top-2 right-2 z-20 w-8 h-8 rounded-full bg-black/80 hover:bg-[#d4af37] text-white hover:text-black border border-white/20 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
                        title="Close Video"
                        aria-label="Close Video"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      {/* YouTube Embed Player */}
                      <iframe
                        src={`https://www.youtube.com/embed/${goal.videoId}?autoplay=1&rel=0`}
                        title={goal.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="w-full h-full border-0 absolute inset-0 z-10"
                      />
                    </div>
                  ) : (
                    <div
                      onClick={() => handleCardClick(goal.videoId)}
                      className="relative w-full h-full cursor-pointer overflow-hidden"
                    >
                      {/* Custom High-Res Football Action Poster Background */}
                      <img
                        src={posterImage}
                        alt={`OSAMA AZAB - ${goal.title}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover filter contrast-[1.05] brightness-100 group-hover:scale-105 transition-all duration-500"
                      />

                      {/* Subtle hover backlight glow */}
                      <div className="absolute inset-0 bg-radial from-[#d4af37]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                      {/* Top Poster Badges */}
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none z-10">
                        <div className="flex items-center gap-1.5 px-2.5 py-0.5 bg-black/85 border border-[#d4af37]/70 backdrop-blur-md rounded-sm shadow-md">
                          <Zap className="w-3 h-3 text-[#d4af37]" />
                          <span className="font-mono text-[9px] font-bold text-[#d4af37] uppercase tracking-wider">
                            {goal.tag}
                          </span>
                        </div>

                        <span className="px-2 py-0.5 rounded-sm bg-[#080c13]/90 backdrop-blur-md border border-[#223145] text-[#e2e8f0] text-[9px] font-mono font-bold uppercase tracking-wider shadow-md">
                          {goal.label}
                        </span>
                      </div>

                      {/* Bottom Info Bar */}
                      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono text-[#cbd5e1] pointer-events-none z-10">
                        <span className="px-2.5 py-1 bg-[#0b1017]/90 border border-[#1e2a3b] backdrop-blur-md rounded-sm text-[#e2e8f0] font-semibold shadow-md">
                          {goal.matchContext}
                        </span>
                        {goal.minute && (
                          <span className="px-2 py-0.5 bg-[#d4af37]/30 border border-[#d4af37]/60 text-[#d4af37] font-bold rounded-sm backdrop-blur-md shadow-md">
                            {goal.minute}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Info Details */}
                <div className="p-4 flex-1 flex flex-col justify-between bg-[#0a0f16]">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-mono uppercase tracking-widest text-[#d4af37] font-bold">
                        {goal.label}
                      </span>
                      {isPlaying ? (
                        <span className="flex items-center gap-1 text-[10px] font-mono text-[#10b981] font-bold uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-ping" />
                          PLAYING NOW
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono text-[#64748b] tracking-wider uppercase">
                          OFFICIAL HIGHLIGHT
                        </span>
                      )}
                    </div>

                    <h3 className="font-heading font-bold text-base text-white group-hover:text-[#d4af37] transition-colors line-clamp-1">
                      {goal.title}
                    </h3>
                  </div>

                  {/* Action Link / Trigger */}
                  <div className="pt-2.5 mt-2.5 border-t border-[#182230] flex items-center justify-between">
                    <button
                      onClick={() => handleCardClick(goal.videoId)}
                      className="text-xs font-mono font-bold text-[#d4af37] hover:text-white flex items-center gap-1.5 uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <X className="w-3.5 h-3.5" />
                          <span>CLOSE PLAYER</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>WATCH HIGHLIGHT</span>
                        </>
                      )}
                    </button>

                    <span className="text-[10px] font-mono text-[#64748b]">
                      HD 1080P
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
