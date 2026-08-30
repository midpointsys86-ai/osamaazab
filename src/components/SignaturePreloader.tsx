import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CLOUDINARY_IMAGES } from '../lib/cloudinary';
import { useCMS } from '../context/CMSContext';

interface SignaturePreloaderProps {
  onFinished?: () => void;
}

export const SignaturePreloader: React.FC<SignaturePreloaderProps> = ({ onFinished }) => {
  const { data, isDataLoaded } = useCMS();
  const [progress, setProgress] = useState(12);
  const [statusText, setStatusText] = useState('LOADING OFFICIAL ASSETS');
  const [isAssetsLoaded, setIsAssetsLoaded] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  // Collect all critical image URLs from active CMS data
  const criticalImages = useMemo(() => {
    const list: string[] = [
      data.profile?.heroImage || CLOUDINARY_IMAGES.osamaCutout,
      data.aboutCutoutImage || CLOUDINARY_IMAGES.osamaTransparent,
      data.youtubeCover || CLOUDINARY_IMAGES.unifiedGoalPoster,
      CLOUDINARY_IMAGES.stadiumDarkLuxury,
      CLOUDINARY_IMAGES.osamaRunningGreen,
      CLOUDINARY_IMAGES.osamaExecutive,
    ];

    if (data.players && Array.isArray(data.players)) {
      data.players.forEach((p) => {
        if (p.imageUrl) list.push(p.imageUrl);
      });
    }

    if (data.gallery && Array.isArray(data.gallery)) {
      data.gallery.forEach((g) => {
        if (g.imageUrl) list.push(g.imageUrl);
      });
    }

    if (data.transfers && Array.isArray(data.transfers)) {
      data.transfers.forEach((t) => {
        if (t.playerImage) list.push(t.playerImage);
      });
    }

    return Array.from(new Set(list.filter(Boolean)));
  }, [data]);

  // 1. Preload and GPU-decode all current assets
  useEffect(() => {
    let mounted = true;

    const preloadAllAssets = async () => {
      const imagePromises = criticalImages.map((src) => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          img.src = src;
          img.onload = async () => {
            try {
              if (img.decode) {
                await img.decode();
              }
            } catch (e) {
              // Ignore decode issues
            }
            resolve();
          };
          img.onerror = () => resolve();
        });
      });

      // Preload custom web fonts
      const fontsPromise =
        document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();

      // Window load check
      const windowLoadPromise = new Promise<void>((resolve) => {
        if (document.readyState === 'complete') {
          resolve();
        } else {
          window.addEventListener('load', () => resolve(), { once: true });
        }
      });

      await Promise.all([...imagePromises, fontsPromise, windowLoadPromise]);

      if (mounted) {
        setIsAssetsLoaded(true);
      }
    };

    preloadAllAssets();

    return () => {
      mounted = false;
    };
  }, [criticalImages]);

  // 2. Calibrated, Smooth Luxury Progress Animation
  useEffect(() => {
    const startTime = Date.now();
    const minDuration = 2400; // 2.4s calibrated for premium feel and complete caching

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const timeProgress = Math.min(Math.round((elapsed / minDuration) * 100), 92);
      const isFullyReady = isAssetsLoaded && isDataLoaded;

      if (!isFullyReady) {
        setProgress((prev) => Math.max(prev, Math.min(timeProgress, 88)));
      } else {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return Math.min(prev + 5, 100);
        });
      }
    }, 45);

    return () => clearInterval(interval);
  }, [isAssetsLoaded, isDataLoaded]);

  // 3. Dynamic Status Indicator text based on progress
  useEffect(() => {
    if (progress < 30) {
      setStatusText('INITIALIZING ATHLETE DATABASE');
    } else if (progress < 60) {
      setStatusText('DECODING HIGH-RES GRAPHICS');
    } else if (progress < 90) {
      setStatusText('CONFIGURING STADIUM EXPERIENCE');
    } else if (progress < 100) {
      setStatusText('FINALIZING DEAL ROOM');
    } else {
      setStatusText('PORTFOLIO READY');
    }
  }, [progress]);

  // 4. Smooth Exit Transition once 100% is reached
  useEffect(() => {
    if (progress >= 100) {
      const exitTimer = setTimeout(() => {
        setShouldRender(false);
        if (onFinished) onFinished();
      }, 500);
      return () => clearTimeout(exitTimer);
    }
  }, [progress, onFinished]);

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, filter: 'blur(10px)' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] bg-[#030508] flex flex-col items-center justify-center overflow-hidden select-none pointer-events-auto"
        >
          {/* Subtle Ambient Radial Lighting */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.14),transparent_65%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(15,23,42,0.6),transparent_70%)] pointer-events-none" />

          {/* Luxury Signature Centerpiece */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-md">
            
            {/* Top Monogram Crest Seal */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="w-16 h-16 rounded-full border border-[#d4af37]/40 bg-[#0a0f18]/90 backdrop-blur-md flex items-center justify-center mb-7 shadow-[0_0_35px_rgba(212,175,55,0.2)] relative"
            >
              <div className="w-11 h-11 rounded-full border border-[#d4af37]/30 flex items-center justify-center">
                <span className="font-heading font-black text-base tracking-widest text-[#d4af37]">OA</span>
              </div>
              {/* Rotating Accent Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-dashed border-[#d4af37]/30"
              />
            </motion.div>

            {/* Signature Typography */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="relative mb-3"
            >
              {/* Cursive / Signature Style Name */}
              <h1
                style={{ fontFamily: "'Brush Script MT', 'Dancing Script', 'Alex Brush', 'Caveat', cursive, sans-serif" }}
                className="text-5xl sm:text-6xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-[#edd98e] via-[#ffffff] to-[#d4af37] tracking-wider drop-shadow-[0_4px_28px_rgba(212,175,55,0.45)] rotate-[-2deg] select-none"
              >
                Osama Azab
              </h1>

              {/* Bold Primary Display Subtitle */}
              <div className="mt-1 font-heading text-xs sm:text-sm font-black tracking-[0.38em] text-[#d4af37] uppercase">
                OSAMA AZAB
              </div>
            </motion.div>

            {/* Sub-label */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-[10px] sm:text-[11px] font-mono tracking-[0.28em] text-[#94a3b8] uppercase mb-8 mt-1"
            >
              Official Athlete & Sports Agency
            </motion.p>

            {/* Minimalist Golden Progress Bar */}
            <div className="w-52 sm:w-60 h-[2.5px] bg-[#1a2536] rounded-full overflow-hidden relative mb-3.5 shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-[#997b24] via-[#f5e3a3] to-[#d4af37] rounded-full shadow-[0_0_15px_rgba(212,175,55,0.9)]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.15 }}
              />
            </div>

            {/* Percentage & Live Status */}
            <div className="flex items-center justify-between w-52 sm:w-60 text-[9px] font-mono text-[#64748b]">
              <span className="tracking-widest uppercase text-[#cbd5e1] font-medium">{statusText}</span>
              <span className="font-bold text-[#d4af37] text-[10px]">{progress}%</span>
            </div>
          </div>

          {/* Bottom subtle luxury watermark */}
          <div className="absolute bottom-6 text-[9px] font-mono tracking-widest text-[#475569] uppercase">
            EGYPTIAN PREMIER LEAGUE • CAPTAIN
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

