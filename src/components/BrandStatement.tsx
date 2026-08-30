import React from 'react';
import { useCMS } from '../context/CMSContext';
import { motion } from 'motion/react';

export const BrandStatement: React.FC = () => {
  const { data } = useCMS();
  const { brandQuote } = data;

  return (
    <section className="relative py-28 sm:py-40 bg-[#05070a] border-t border-b border-[#141a24] overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[350px] bg-gradient-to-r from-[#10b981]/10 via-[#d4af37]/15 to-transparent blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="inline-flex items-center gap-2 mb-6">
          <span className="w-6 h-[1.5px] bg-[#d4af37]" />
          <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#d4af37]">
            PHILOSOPHY & ETHOS
          </span>
          <span className="w-6 h-[1.5px] bg-[#d4af37]" />
        </div>

        <div className="space-y-4 sm:space-y-6 max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading font-extrabold text-3xl sm:text-6xl lg:text-7xl text-white tracking-tight uppercase leading-none"
          >
            {brandQuote.line1}
          </motion.h2>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-heading font-extrabold text-3xl sm:text-6xl lg:text-7xl gold-gradient-text tracking-tight uppercase leading-none"
          >
            {brandQuote.line2}
          </motion.h2>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-heading font-extrabold text-3xl sm:text-6xl lg:text-7xl text-white tracking-tight uppercase leading-none"
          >
            {brandQuote.line3}
          </motion.h2>
        </div>

        <div className="mt-12 flex items-center justify-center gap-4">
          <span className="text-xs font-mono tracking-[0.25em] text-[#9ca3af] uppercase">
            OSAMA AZAB · CAIRO · EGYPT
          </span>
        </div>

      </div>
    </section>
  );
};
