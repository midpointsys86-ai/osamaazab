import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useCMS } from '../context/CMSContext';
import { CLOUDINARY_IMAGES } from '../lib/cloudinary';

export const AthleteCutoutLayer: React.FC = () => {
  const { data } = useCMS();
  const { scrollYProgress } = useScroll();
  const imgRef = useRef<HTMLImageElement | null>(null);

  const rawImageSrc = data.profile.heroImage || CLOUDINARY_IMAGES.osamaCutout;

  // Parallax calculations
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 28,
    restDelta: 0.001,
  });

  const athleteY = useTransform(smoothProgress, [0, 0.3, 0.6, 1], [0, 140, 360, 700]);
  const athleteScale = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [1, 0.99, 1.03, 0.98]);
  const athleteOpacity = useTransform(
    smoothProgress,
    [0, 0.2, 0.5, 0.8, 1],
    [0.98, 0.90, 0.65, 0.45, 0.35]
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Dynamic Player Silhouette directly inside the background with high clarity */}
      <motion.div
        style={{
          y: athleteY,
          scale: athleteScale,
          opacity: athleteOpacity,
        }}
        className="absolute right-[-5%] sm:right-[1%] md:right-[4%] lg:right-[8%] xl:right-[12%] top-[6vh] sm:top-[8vh] lg:top-[6vh] w-[320px] sm:w-[480px] md:w-[560px] lg:w-[680px] xl:w-[760px] max-h-[92vh] aspect-[9/16] pointer-events-none transition-all"
      >
        {/* Soft emerald & gold backlight glow emanating from behind Osama */}
        <div className="absolute inset-0 -top-10 bg-radial from-[#10b981]/30 via-[#d4af37]/20 to-transparent blur-[80px] scale-95 pointer-events-none" />

        {/* The Clean High-Clarity Transparent Athlete Cutout */}
        <img
          ref={imgRef}
          src={rawImageSrc}
          alt="Osama Azab - Football Legend & Agent"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain filter contrast-[1.12] brightness-110 drop-shadow-[0_15px_50px_rgba(0,0,0,0.85)] pointer-events-none"
          style={{
            maskImage:
              'linear-gradient(to bottom, black 0%, black 85%, rgba(0,0,0,0.6) 94%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 0%, black 85%, rgba(0,0,0,0.6) 94%, transparent 100%)',
          }}
        />

        {/* Subtle atmospheric ambient glow so athlete effortlessly integrates with stadium lights */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#040608]/70 via-transparent to-transparent opacity-40 pointer-events-none" />
      </motion.div>
    </div>
  );
};

