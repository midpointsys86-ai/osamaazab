import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useCMS } from '../context/CMSContext';
import { AthleteCutoutLayer } from './AthleteCutoutLayer';
import { CLOUDINARY_IMAGES } from '../lib/cloudinary';

export const BackgroundAtmosphere: React.FC = () => {
  const { data } = useCMS();
  const { scrollYProgress } = useScroll();

  // Optimized lightweight spring
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 24,
    restDelta: 0.001,
  });

  // Floating tactical grid lines
  const gridY = useTransform(smoothProgress, [0, 1], [0, -150]);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      style={{ transform: 'translate3d(0,0,0)', contain: 'paint' }}
    >
      {/* 1. Deep Stadium Background Layer with Volumetric Night Atmosphere */}
      <div className="absolute inset-0 bg-[#040608]">
        {/* Stadium Photo Backdrop with deep contrast blend from Cloudinary */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: `url('${CLOUDINARY_IMAGES.stadiumDarkLuxury}')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040608]/85 via-[#06090d]/80 to-[#040608]" />
      </div>

      {/* 2. Optimized Ambient Radial Stadium Glows (Hardware Accelerated) */}
      <div
        className="absolute top-[10%] left-[15%] w-[650px] h-[650px] rounded-full opacity-60 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, rgba(212,175,55,0.08) 45%, transparent 70%)',
          filter: 'blur(60px)',
          transform: 'translate3d(0,0,0)',
        }}
      />
      <div
        className="absolute bottom-[20%] right-[-5%] w-[550px] h-[550px] rounded-full opacity-50 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 65%)',
          filter: 'blur(60px)',
          transform: 'translate3d(0,0,0)',
        }}
      />

      {/* 3. Tactical Pitch Geometry & Grid (Moves subtly with scroll) */}
      <motion.div
        style={{ y: gridY }}
        className="absolute inset-0 opacity-25 will-change-transform"
      >
        <div className="absolute inset-0 stadium-grid" />
        <svg
          className="absolute inset-0 w-full h-[200vh] opacity-15"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 1800"
          preserveAspectRatio="none"
        >
          {/* Centre Circle */}
          <circle cx="720" cy="450" r="320" stroke="#d4af37" strokeWidth="1" fill="none" strokeDasharray="8 8" />
          <circle cx="720" cy="450" r="6" fill="#d4af37" />
          {/* Halfway line */}
          <line x1="0" y1="450" x2="1440" y2="450" stroke="#ffffff" strokeWidth="0.8" strokeDasharray="4 4" />
          {/* Second Centre Circle further down */}
          <circle cx="720" cy="1350" r="320" stroke="#10b981" strokeWidth="1" fill="none" strokeDasharray="8 8" />
          {/* Running flank diagonal markers */}
          <line x1="0" y1="0" x2="1440" y2="1800" stroke="#d4af37" strokeWidth="0.4" strokeDasharray="6 6" />
          <line x1="1440" y1="0" x2="0" y2="1800" stroke="#10b981" strokeWidth="0.4" strokeDasharray="6 6" />
        </svg>
      </motion.div>

      {/* 4. THE INTEGRATED ATHLETE (Natural background integration with zero frames or boxes) */}
      <AthleteCutoutLayer />

      {/* 5. Vignette & Edge Shadow Gradient Masks */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#040608] via-transparent to-[#040608]/80 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#040608]/90 via-transparent to-[#040608]/70 pointer-events-none" />
    </div>
  );
};
