import React, { useState, useEffect } from 'react';
import { useCMS } from '../context/CMSContext';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2, Image as ImageIcon } from 'lucide-react';
import { GalleryItem } from '../types';

export const GalleryArchive: React.FC = () => {
  const { data } = useCMS();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories = [
    'ALL',
    'PLAYING DAYS',
    'MATCHDAY',
    'CAPTAINCY',
    'TRANSFERS',
    'MEETINGS',
    'PLAYERS',
    'EVENTS',
  ];

  const filteredItems = data.gallery.filter((item) => {
    if (selectedCategory === 'ALL') return true;
    return item.category === selectedCategory;
  });

  const activeItem = activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeLightboxIndex === null) return;
      if (e.key === 'Escape') {
        setActiveLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % filteredItems.length : 0
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveLightboxIndex((prev) =>
          prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : 0
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxIndex, filteredItems.length]);

  return (
    <section id="archive" className="relative py-24 sm:py-32 bg-[#080b0f] border-t border-[#141a24] overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#d4af37]" />
              <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#d4af37]">
                EDITORIAL VISUAL ARCHIVE
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-4xl sm:text-6xl text-white tracking-tight uppercase">
              THE ARCHIVE
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#9ca3af] max-w-md">
            Moments on the pitch, continental campaigns, leadership memories, and boardroom negotiations.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-12 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-bold tracking-wider uppercase rounded-sm transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#d4af37] text-black shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                  : 'bg-[#0f131a] border border-[#1e2736] text-[#9ca3af] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asymmetric / Masonry Editorial Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => setActiveLightboxIndex(idx)}
              className="group relative bg-[#0d1117] border border-[#1b232f] hover:border-[#d4af37]/60 rounded-sm overflow-hidden cursor-pointer aspect-[4/3] flex flex-col justify-end"
            >
              {/* Image */}
              <img
                src={item.imageUrl}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover object-center filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#06080b] via-[#06080b]/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Content on bottom */}
              <div className="relative z-10 p-6">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-mono tracking-widest text-[#d4af37] uppercase">
                    {item.category} {item.year ? `· ${item.year}` : ''}
                  </span>
                  <div className="w-7 h-7 rounded-sm bg-black/60 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5 text-[#d4af37]" />
                  </div>
                </div>

                <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="text-xs text-[#cbd5e1] line-clamp-1 mt-1 font-normal opacity-90">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxIndex !== null && activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between w-full max-w-7xl mx-auto z-10">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono tracking-widest text-[#d4af37] uppercase px-2.5 py-1 bg-[#151a22] border border-[#2a3545] rounded-sm">
                  {activeItem.category}
                </span>
                <span className="text-xs font-mono text-[#9ca3af]">
                  {activeLightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <button
                onClick={() => setActiveLightboxIndex(null)}
                className="w-10 h-10 rounded-sm bg-[#18202c] border border-[#2d3a4d] flex items-center justify-center text-white hover:text-[#d4af37] hover:border-[#d4af37] transition-all cursor-pointer"
                title="Close (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Image Container & Navigation Arrows */}
            <div className="relative flex-1 flex items-center justify-center max-w-6xl mx-auto w-full my-4">
              {/* Prev Button */}
              <button
                onClick={() =>
                  setActiveLightboxIndex((prev) =>
                    prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : 0
                  )
                }
                className="absolute left-2 sm:-left-6 w-12 h-12 rounded-full bg-black/70 border border-[#2e3b4e] flex items-center justify-center text-white hover:text-[#d4af37] transition-all z-20 cursor-pointer"
                title="Previous (Left Arrow)"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Large Image */}
              <div className="max-h-[70vh] flex items-center justify-center overflow-hidden rounded-sm border border-[#212b39]">
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>

              {/* Next Button */}
              <button
                onClick={() =>
                  setActiveLightboxIndex((prev) =>
                    prev !== null ? (prev + 1) % filteredItems.length : 0
                  )
                }
                className="absolute right-2 sm:-right-6 w-12 h-12 rounded-full bg-black/70 border border-[#2e3b4e] flex items-center justify-center text-white hover:text-[#d4af37] transition-all z-20 cursor-pointer"
                title="Next (Right Arrow)"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Caption & Details */}
            <div className="w-full max-w-4xl mx-auto text-center space-y-2 pb-2">
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-white uppercase tracking-wide">
                {activeItem.title}
              </h3>
              <p className="text-sm text-[#cbd5e1] max-w-2xl mx-auto leading-relaxed">
                {activeItem.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
