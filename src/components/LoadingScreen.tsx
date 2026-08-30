import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CLOUDINARY_IMAGES } from '../lib/cloudinary';

interface LoadingScreenProps {
  isLoading: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ isLoading }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[99999] bg-[#000000] flex items-center justify-center select-none overflow-hidden"
          style={{ width: '100vw', height: '100vh' }}
        >
          {/* Subtle Ambient Radial Glow backdrop centered behind the artwork */}
          <div className="absolute w-[320px] sm:w-[540px] md:w-[700px] h-[320px] sm:h-[540px] md:h-[700px] rounded-full bg-gradient-to-tr from-[#f97316]/10 via-[#ec4899]/8 to-transparent blur-[100px] pointer-events-none" />

          {/* Central Artwork Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center p-4 max-w-full max-h-full"
          >
            {/* The exact original artwork preserved without any modifications or crops */}
            <img
              src={CLOUDINARY_IMAGES.loadingScreen}
              alt="Osama Azab Loading"
              referrerPolicy="no-referrer"
              className="w-auto h-auto max-w-[92vw] max-h-[86vh] sm:max-w-[80vw] sm:max-h-[82vh] md:max-w-[76vw] lg:max-w-[960px] xl:max-w-[1100px] object-contain drop-shadow-[0_0_45px_rgba(249,115,22,0.14)]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
