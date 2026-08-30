import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Search,
  X,
  Sparkles,
  Award,
  Building2,
  Calendar,
  FileText,
} from 'lucide-react';
import { TransferDeal } from '../types';

export const TransfersShowcase: React.FC = () => {
  const { data } = useCMS();
  const [selectedDeal, setSelectedDeal] = useState<TransferDeal | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');

  // Filter transfers dynamically
  const filteredDeals = data.transfers
    .filter((deal) => {
      const matchesSearch =
        deal.playerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (deal.fromClub && deal.fromClub.toLowerCase().includes(searchQuery.toLowerCase())) ||
        deal.toClub.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesType =
        typeFilter === 'ALL' ||
        deal.transferType.toLowerCase().includes(typeFilter.toLowerCase());

      return matchesSearch && matchesType;
    })
    .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));

  return (
    <section
      id="transfers"
      className="relative py-14 sm:py-20 bg-[#05070a] border-t border-[#141b25] overflow-hidden"
    >
      {/* Background Lighting & Geometry */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-[#d4af37]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[350px] h-[350px] bg-[#10b981]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-[#d4af37]" />
              <span className="text-xs font-mono tracking-[0.35em] uppercase text-[#d4af37]">
                VERIFIED PLAYER MOVEMENTS
              </span>
            </div>
            <h2 className="font-heading font-black text-4xl sm:text-6xl text-white tracking-tight uppercase">
              THE DEAL ROOM
            </h2>
            <p className="text-sm sm:text-base text-[#94a3b8] mt-2 max-w-2xl">
              Official player transfers, contract agreements, and career-defining loans structured and represented by Osama Azab.
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#64748b] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search player or club..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-60 pl-9 pr-4 py-2 bg-[#0a0f16] border border-[#1e2a3b] rounded-sm text-xs text-white placeholder-[#64748b] focus:outline-none focus:border-[#d4af37] transition-colors font-mono"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 p-1 bg-[#090e15] border border-[#1b2737] rounded-sm">
              {['ALL', 'Loan', 'Permanent'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setTypeFilter(filter)}
                  className={`px-3 py-1.5 text-[11px] font-bold tracking-wider uppercase rounded-sm transition-all cursor-pointer ${
                    typeFilter === filter
                      ? 'bg-[#d4af37] text-black shadow-[0_0_12px_rgba(212,175,55,0.25)]'
                      : 'text-[#94a3b8] hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* The Deal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <AnimatePresence mode="popLayout">
            {filteredDeals.map((deal, idx) => {
              const dealNumber = (deal.sortOrder || idx + 1).toString().padStart(2, '0');

              return (
                <motion.div
                  key={deal.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="bg-[#080d14]/90 backdrop-blur-md border border-[#1c2738] hover:border-[#d4af37]/60 rounded-sm p-6 sm:p-7 flex flex-col justify-between transition-all duration-400 group hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)] relative overflow-hidden"
                >
                  {/* Subtle Corner Glow on Hover */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#d4af37]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                  <div>
                    {/* Top Row: Tag + Index */}
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#141d2a]">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                        <span className="text-[10px] font-mono tracking-widest text-[#d4af37] uppercase font-bold">
                          THE DEAL ROOM
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-[#64748b] tracking-widest">
                        {dealNumber}
                      </span>
                    </div>

                    {/* Player Photo (Uploaded) or Elegant Monogram Badge */}
                    {deal.playerImage ? (
                      <div className="relative aspect-[16/9] w-full rounded-sm overflow-hidden mb-5 bg-[#0e141e] border border-[#1b2636]">
                        <img
                          src={deal.playerImage}
                          alt={deal.playerName}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#080d14] via-transparent to-transparent" />
                      </div>
                    ) : (
                      <div className="relative h-20 w-full rounded-sm overflow-hidden mb-5 bg-gradient-to-r from-[#0c121b] to-[#0f1722] border border-[#182332] flex items-center justify-between px-5">
                        <div className="stadium-grid absolute inset-0 opacity-20" />
                        <div className="flex items-center gap-3 relative z-10">
                          <div className="w-10 h-10 rounded-sm bg-[#141e2b] border border-[#27374d] flex items-center justify-center text-[#d4af37] font-heading font-extrabold text-sm">
                            {deal.playerName
                              .split(' ')
                              .map((n) => n[0])
                              .join('')
                              .slice(0, 2)
                              .toUpperCase()}
                          </div>
                          <div>
                            <span className="text-[9px] font-mono tracking-widest text-[#64748b] uppercase block">
                              OFFICIAL TRANSFER DOSSIER
                            </span>
                            <span className="text-xs font-heading font-bold text-white uppercase">
                              {deal.status} DEAL
                            </span>
                          </div>
                        </div>
                        <ShieldCheck className="w-5 h-5 text-[#10b981] relative z-10 opacity-70" />
                      </div>
                    )}

                    {/* Player Name */}
                    <div className="mb-5">
                      <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-tight group-hover:text-[#d4af37] transition-colors leading-tight">
                        {deal.playerName}
                      </h3>
                      {deal.position && (
                        <p className="text-xs font-mono text-[#94a3b8] mt-1">
                          {deal.position}
                        </p>
                      )}
                    </div>

                    {/* Transfer Movement Route Box */}
                    <div className="p-4 bg-[#0c121b] border border-[#1a2535] rounded-sm mb-5">
                      {deal.fromClub ? (
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-mono tracking-widest text-[#64748b] uppercase">
                              FROM
                            </span>
                            <span className="font-heading font-bold text-sm text-[#cbd5e1] uppercase">
                              {deal.fromClub}
                            </span>
                          </div>
                          <div className="flex items-center justify-center my-0.5 text-[#d4af37]">
                            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-mono tracking-widest text-[#10b981] uppercase font-bold">
                              TO
                            </span>
                            <span className="font-heading font-extrabold text-base text-[#10b981] uppercase">
                              {deal.toClub}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono tracking-widest text-[#10b981] uppercase font-bold">
                            JOINED CLUB
                          </span>
                          <span className="font-heading font-extrabold text-base text-[#10b981] uppercase">
                            {deal.toClub}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Badges: Season / Contract & Status */}
                    <div className="flex flex-wrap items-center gap-2 mb-5">
                      {deal.season && (
                        <span className="px-2.5 py-1 rounded-sm text-[10px] font-mono font-bold uppercase bg-[#111a26] border border-[#1e2e42] text-[#d4af37]">
                          {deal.season}
                        </span>
                      )}
                      {deal.contractDuration && (
                        <span className="px-2.5 py-1 rounded-sm text-[10px] font-mono font-bold uppercase bg-[#111a26] border border-[#1e2e42] text-[#60a5fa]">
                          {deal.contractDuration}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm text-[10px] font-mono font-bold uppercase bg-[#0c1e15] border border-[#163c29] text-[#10b981]">
                        <CheckCircle2 className="w-3 h-3" />
                        {deal.status.toUpperCase()}
                      </span>
                    </div>

                    {/* Representation Tag */}
                    <div className="pt-3 border-t border-[#141c27] mb-4">
                      <span className="text-[10px] font-mono text-[#64748b] uppercase block">
                        REPRESENTATION
                      </span>
                      <span className="text-xs font-bold text-[#e2e8f0] uppercase tracking-wide">
                        {deal.representationStatus || 'Represented by Osama Azab'}
                      </span>
                    </div>
                  </div>

                  {/* View Deal Trigger */}
                  <button
                    onClick={() => setSelectedDeal(deal)}
                    className="w-full mt-2 inline-flex items-center justify-between px-4 py-3 bg-[#101722] hover:bg-[#162130] border border-[#202d3f] hover:border-[#d4af37]/80 rounded-sm text-xs font-bold tracking-wider uppercase text-white hover:text-[#d4af37] transition-all cursor-pointer group/btn"
                  >
                    <span>VIEW DEAL DETAILS</span>
                    <ArrowRight className="w-4 h-4 text-[#d4af37] group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredDeals.length === 0 && (
          <div className="text-center py-12 bg-[#0a0f16] border border-[#1b2636] rounded-sm mb-12">
            <p className="text-sm text-[#94a3b8] font-mono">
              No transfer deals matched your criteria.
            </p>
          </div>
        )}

      </div>

      {/* Deal Details Modal */}
      <AnimatePresence>
        {selectedDeal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDeal(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#090e16] border border-[#27374d] rounded-sm p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedDeal(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-sm bg-[#121924] border border-[#222e3e] text-[#94a3b8] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Deal Header */}
              <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37] uppercase tracking-widest mb-2 font-bold">
                <Sparkles className="w-4 h-4" />
                <span>OFFICIAL TRANSFER STATEMENT · THE DEAL ROOM</span>
              </div>

              <h2 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase mb-2">
                {selectedDeal.playerName}
              </h2>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="px-2.5 py-1 rounded-sm text-[10px] font-mono font-bold uppercase bg-[#0d1e16] border border-[#163c29] text-[#10b981]">
                  {selectedDeal.status.toUpperCase()}
                </span>
                <span className="px-2.5 py-1 rounded-sm text-[10px] font-mono font-bold uppercase bg-[#111a26] border border-[#1e2e42] text-[#d4af37]">
                  {selectedDeal.transferType.toUpperCase()}
                </span>
                {selectedDeal.season && (
                  <span className="px-2.5 py-1 rounded-sm text-[10px] font-mono font-bold uppercase bg-[#111a26] border border-[#1e2e42] text-[#93c5fd]">
                    {selectedDeal.season}
                  </span>
                )}
                {selectedDeal.contractDuration && (
                  <span className="px-2.5 py-1 rounded-sm text-[10px] font-mono font-bold uppercase bg-[#111a26] border border-[#1e2e42] text-[#a78bfa]">
                    {selectedDeal.contractDuration}
                  </span>
                )}
              </div>

              {/* Transfer Movement Route Banner */}
              <div className="p-5 bg-[#0d1420] border border-[#1d2b3d] rounded-sm mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {selectedDeal.fromClub ? (
                    <>
                      <div>
                        <span className="text-[10px] font-mono tracking-widest text-[#64748b] uppercase block">
                          DEPARTING CLUB
                        </span>
                        <span className="font-heading font-bold text-lg text-white uppercase">
                          {selectedDeal.fromClub}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[#d4af37]">
                        <ArrowRight className="w-5 h-5 hidden sm:block" />
                        <ArrowDown className="w-5 h-5 sm:hidden" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono tracking-widest text-[#10b981] uppercase block font-bold">
                          DESTINATION CLUB
                        </span>
                        <span className="font-heading font-extrabold text-xl text-[#10b981] uppercase">
                          {selectedDeal.toClub}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-[#10b981] uppercase block font-bold">
                        NEW CLUB SIGNING
                      </span>
                      <span className="font-heading font-extrabold text-xl text-[#10b981] uppercase">
                        {selectedDeal.toClub}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Statement / Description */}
              {selectedDeal.description && (
                <div className="p-6 bg-[#0c121b] border-l-2 border-[#d4af37] rounded-r-sm mb-6">
                  <span className="text-[10px] font-mono tracking-widest text-[#d4af37] uppercase block mb-3 font-bold">
                    PERSONAL STATEMENT FROM OSAMA AZAB
                  </span>
                  <div className="text-sm sm:text-base text-[#e2e8f0] leading-relaxed whitespace-pre-line font-serif italic">
                    "{selectedDeal.description}"
                  </div>
                </div>
              )}

              {/* Representation Signature */}
              <div className="pt-4 border-t border-[#182332] flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#64748b] uppercase block">
                    REPRESENTATION & NEGOTIATION
                  </span>
                  <span className="text-xs font-bold text-white uppercase font-heading">
                    {selectedDeal.representationStatus || 'Represented / Managed by Osama Azab'}
                  </span>
                </div>

                <a
                  href="#players"
                  onClick={() => setSelectedDeal(null)}
                  className="px-4 py-2 bg-[#d4af37] text-black text-xs font-bold tracking-wider uppercase rounded-sm hover:bg-[#e6c65e] transition-colors"
                >
                  VIEW REPRESENTED PLAYERS
                </a>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
