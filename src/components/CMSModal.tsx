import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  User,
  Activity,
  Trophy,
  ArrowRightLeft,
  Users,
  Image as ImageIcon,
  Briefcase,
  Phone,
  RotateCcw,
  Download,
  Upload,
  Plus,
  Trash2,
  Edit2,
  Check,
  Save,
} from 'lucide-react';
import { CareerClub, TransferDeal, RepresentedPlayer, GalleryItem, HeroStat, LegacyMilestone } from '../types';
import { uploadImageToCloudinary, CLOUDINARY_IMAGES } from '../lib/cloudinary';

export const CMSModal: React.FC = () => {
  const {
    data,
    isAdminOpen,
    setIsAdminOpen,
    updateProfile,
    updateHeroStats,
    updateAbout,
    addClub,
    updateClub,
    deleteClub,
    updateLegacyStats,
    addTransfer,
    updateTransfer,
    deleteTransfer,
    addPlayer,
    updatePlayer,
    deletePlayer,
    addGalleryItem,
    updateGalleryItem,
    deleteGalleryItem,
    updateContact,
    resetToDefaults,
    exportDataJSON,
    importDataJSON,
  } = useCMS();

  const [activeTab, setActiveTab] = useState<
    'profile' | 'heroStats' | 'clubs' | 'legacy' | 'transfers' | 'players' | 'gallery' | 'contact' | 'system'
  >('profile');

  // Form states for new items
  const [newClub, setNewClub] = useState<Omit<CareerClub, 'id'>>({
    clubName: '',
    shortName: '',
    position: 'Right Back',
    period: '2026',
    league: 'Egyptian Premier League',
    appearances: '',
    goals: '',
    description: '',
    isCaptain: false,
    highlightNote: '',
  });

  const [newTransfer, setNewTransfer] = useState<Omit<TransferDeal, 'id'>>({
    playerName: '',
    playerImage: '',
    position: '',
    fromClub: '',
    toClub: '',
    season: 'Season-long Loan',
    contractDuration: '',
    transferType: 'Loan',
    status: 'Completed',
    representationStatus: 'Represented / Managed by Osama Azab',
    description: '',
    featured: true,
    sortOrder: 1,
  });

  const [editingTransfer, setEditingTransfer] = useState<TransferDeal | null>(null);

  const [newPlayer, setNewPlayer] = useState<Omit<RepresentedPlayer, 'id'>>({
    name: '',
    position: '',
    currentClub: '',
    nationality: 'Egyptian',
    status: 'Active Client',
    age: 23,
    height: '180 cm',
    marketNote: '',
  });

  const [newGalleryItem, setNewGalleryItem] = useState<Omit<GalleryItem, 'id'>>({
    title: '',
    category: 'MATCHDAY',
    imageUrl: '',
    year: '2026',
    caption: '',
  });

  const [editingClubId, setEditingClubId] = useState<string | null>(null);
  const [editingTransferId, setEditingTransferId] = useState<string | null>(null);
  const [editingPlayerId, setEditingPlayerId] = useState<string | null>(null);
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [importStatus, setImportStatus] = useState<string>('');

  if (!isAdminOpen) return null;

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'hero' | 'gallery' | 'transfer-new' | 'transfer-edit'
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const uploadResult = await uploadImageToCloudinary(file);
        const imageUrl = uploadResult.responsive_url;
        if (target === 'hero') {
          updateProfile({ heroImage: imageUrl });
        } else if (target === 'gallery') {
          setNewGalleryItem((prev) => ({ ...prev, imageUrl }));
        } else if (target === 'transfer-new') {
          setNewTransfer((prev) => ({ ...prev, playerImage: imageUrl }));
        } else if (target === 'transfer-edit' && editingTransfer) {
          setEditingTransfer((prev) => (prev ? { ...prev, playerImage: imageUrl } : null));
        }
      } catch (err) {
        console.error('Cloudinary upload error:', err);
        // Fallback to local data URL if needed
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64 = reader.result as string;
          if (target === 'hero') {
            updateProfile({ heroImage: base64 });
          } else if (target === 'gallery') {
            setNewGalleryItem((prev) => ({ ...prev, imageUrl: base64 }));
          } else if (target === 'transfer-new') {
            setNewTransfer((prev) => ({ ...prev, playerImage: base64 }));
          } else if (target === 'transfer-edit' && editingTransfer) {
            setEditingTransfer((prev) => (prev ? { ...prev, playerImage: base64 } : null));
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleJSONFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        const success = importDataJSON(text);
        setImportStatus(success ? 'Database imported successfully!' : 'Failed to import JSON file.');
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="bg-[#0b0f16] border border-[#263244] w-full max-w-6xl max-h-[92vh] rounded-sm flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0e131d] border-b border-[#1f2937]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-[#1b2433] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] font-bold text-xs">
              CMS
            </div>
            <div>
              <h2 className="font-heading font-bold text-base text-white uppercase tracking-wider">
                PORTFOLIO CMS & CONTENT MANAGEMENT
              </h2>
              <p className="text-[11px] text-[#9ca3af]">
                Live updates persist instantly to localStorage & website state
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAdminOpen(false)}
            className="p-2 rounded-sm bg-[#161d28] border border-[#273548] text-[#9ca3af] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 px-6 py-2 bg-[#090c12] border-b border-[#19222e] overflow-x-auto">
          {[
            { id: 'profile', label: 'PROFILE & HERO', icon: <User className="w-3.5 h-3.5" /> },
            { id: 'heroStats', label: 'HERO STATS', icon: <Activity className="w-3.5 h-3.5" /> },
            { id: 'clubs', label: 'CAREER CLUBS', icon: <Trophy className="w-3.5 h-3.5" /> },
            { id: 'legacy', label: 'LEGACY STATS', icon: <Activity className="w-3.5 h-3.5" /> },
            { id: 'transfers', label: 'TRANSFERS', icon: <ArrowRightLeft className="w-3.5 h-3.5" /> },
            { id: 'players', label: 'PLAYERS', icon: <Users className="w-3.5 h-3.5" /> },
            { id: 'gallery', label: 'GALLERY', icon: <ImageIcon className="w-3.5 h-3.5" /> },
            { id: 'contact', label: 'CONTACT & SOCIAL', icon: <Phone className="w-3.5 h-3.5" /> },
            { id: 'system', label: 'BACKUP & RESET', icon: <Save className="w-3.5 h-3.5" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-sm text-xs font-semibold tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#192230] text-[#d4af37] border border-[#d4af37]/40'
                  : 'text-[#9ca3af] hover:text-white hover:bg-[#10151f]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Modal Body Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm text-white">
          
          {/* TAB: PROFILE & HERO */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">Full Name</label>
                  <input
                    type="text"
                    value={data.profile.fullName}
                    onChange={(e) => updateProfile({ fullName: e.target.value })}
                    className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">Date of Birth</label>
                  <input
                    type="text"
                    value={data.profile.dob}
                    onChange={(e) => updateProfile({ dob: e.target.value })}
                    className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">Place of Birth</label>
                  <input
                    type="text"
                    value={data.profile.placeOfBirth}
                    onChange={(e) => updateProfile({ placeOfBirth: e.target.value })}
                    className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">Nationality</label>
                  <input
                    type="text"
                    value={data.profile.nationality}
                    onChange={(e) => updateProfile({ nationality: e.target.value })}
                    className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">Height</label>
                  <input
                    type="text"
                    value={data.profile.height}
                    onChange={(e) => updateProfile({ height: e.target.value })}
                    className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">Primary Position</label>
                  <input
                    type="text"
                    value={data.profile.primaryPosition}
                    onChange={(e) => updateProfile({ primaryPosition: e.target.value })}
                    className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">Other Positions</label>
                  <input
                    type="text"
                    value={data.profile.otherPositions}
                    onChange={(e) => updateProfile({ otherPositions: e.target.value })}
                    className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">Preferred Foot</label>
                  <input
                    type="text"
                    value={data.profile.preferredFoot}
                    onChange={(e) => updateProfile({ preferredFoot: e.target.value })}
                    className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
              </div>

              {/* Hero Image Asset Uploader */}
              <div className="p-4 bg-[#101520] border border-[#1e2837] rounded-sm space-y-3">
                <label className="block text-xs font-mono text-[#d4af37] uppercase font-bold">
                  Hero Player Cutout Image
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <img
                    src={data.profile.heroImage}
                    alt="Hero asset preview"
                    className="w-24 h-24 object-contain bg-black/40 border border-[#293547] rounded-sm p-1"
                  />
                  <div className="flex-1 space-y-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'hero')}
                      className="text-xs text-[#9ca3af] file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:text-xs file:font-semibold file:bg-[#1a2331] file:text-[#d4af37] hover:file:bg-[#253245]"
                    />
                    <input
                      type="text"
                      value={data.profile.heroImage}
                      onChange={(e) => updateProfile({ heroImage: e.target.value })}
                      placeholder="Or enter Image URL"
                      className="w-full px-3 py-1.5 text-xs bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: HERO STATS */}
          {activeTab === 'heroStats' && (
            <div className="space-y-4">
              <p className="text-xs text-[#9ca3af]">
                Edit the 4 main statistics displayed on the Hero strip:
              </p>
              {data.heroStats.map((stat, idx) => (
                <div key={stat.id || idx} className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-[#111622] border border-[#1e2736] rounded-sm">
                  <div>
                    <label className="block text-[10px] font-mono text-[#9ca3af] uppercase">Value</label>
                    <input
                      type="text"
                      value={stat.value}
                      onChange={(e) => {
                        const newStats = [...data.heroStats];
                        newStats[idx].value = e.target.value;
                        updateHeroStats(newStats);
                      }}
                      className="w-full px-3 py-1.5 text-xs bg-[#0b0e14] border border-[#1e2736] rounded-sm text-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-mono text-[#9ca3af] uppercase">Label</label>
                    <input
                      type="text"
                      value={stat.label}
                      onChange={(e) => {
                        const newStats = [...data.heroStats];
                        newStats[idx].label = e.target.value;
                        updateHeroStats(newStats);
                      }}
                      className="w-full px-3 py-1.5 text-xs bg-[#0b0e14] border border-[#1e2736] rounded-sm text-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: CAREER CLUBS */}
          {activeTab === 'clubs' && (
            <div className="space-y-6">
              {/* Existing clubs list */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono text-[#d4af37] uppercase font-bold">Current Career Clubs</h3>
                {data.careerClubs.map((club) => (
                  <div key={club.id} className="p-4 bg-[#111622] border border-[#1f2838] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono text-[#d4af37] uppercase">{club.period}</span>
                      <h4 className="font-heading font-bold text-base text-white uppercase">{club.clubName} ({club.shortName})</h4>
                      <p className="text-xs text-[#9ca3af]">{club.position} · {club.league}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => deleteClub(club.id)}
                        className="p-2 bg-[#261313] border border-[#4a1c1c] text-[#ef4444] rounded-sm hover:bg-[#3b1919] transition-colors cursor-pointer"
                        title="Delete Club"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Club Form */}
              <div className="p-4 bg-[#0e131d] border border-[#243042] rounded-sm space-y-4">
                <h3 className="text-xs font-mono text-white uppercase font-bold flex items-center gap-2">
                  <Plus className="w-4 h-4 text-[#d4af37]" /> Add New Club Entry
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Club Name (e.g. Al Masry SC)"
                    value={newClub.clubName}
                    onChange={(e) => setNewClub({ ...newClub, clubName: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <input
                    type="text"
                    placeholder="Short Name (e.g. Al Masry)"
                    value={newClub.shortName}
                    onChange={(e) => setNewClub({ ...newClub, shortName: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <input
                    type="text"
                    placeholder="Position (e.g. Right Back / Captain)"
                    value={newClub.position}
                    onChange={(e) => setNewClub({ ...newClub, position: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <input
                    type="text"
                    placeholder="Period / Years (e.g. 2014 – 2018)"
                    value={newClub.period}
                    onChange={(e) => setNewClub({ ...newClub, period: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <input
                    type="text"
                    placeholder="League / Competitions"
                    value={newClub.league}
                    onChange={(e) => setNewClub({ ...newClub, league: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white sm:col-span-2"
                  />
                  <textarea
                    rows={2}
                    placeholder="Career notes & highlights for this club..."
                    value={newClub.description}
                    onChange={(e) => setNewClub({ ...newClub, description: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white sm:col-span-2"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (newClub.clubName) {
                      addClub(newClub);
                      setNewClub({
                        clubName: '',
                        shortName: '',
                        position: 'Right Back',
                        period: '2026',
                        league: 'Egyptian Premier League',
                        appearances: '',
                        goals: '',
                        description: '',
                        isCaptain: false,
                        highlightNote: '',
                      });
                    }
                  }}
                  className="px-4 py-2 bg-[#d4af37] text-black font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-[#e6c65e] cursor-pointer"
                >
                  SAVE CLUB ENTRY
                </button>
              </div>
            </div>
          )}

          {/* TAB: THE DEAL ROOM */}
          {activeTab === 'transfers' && (
            <div className="space-y-6">
              {/* Existing Deals List */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono text-[#d4af37] uppercase font-bold">
                  The Deal Room · Verified Transfers ({data.transfers.length})
                </h3>

                {data.transfers.map((deal) => (
                  <div
                    key={deal.id}
                    className="p-4 bg-[#111622] border border-[#1f2838] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      {deal.playerImage ? (
                        <img
                          src={deal.playerImage}
                          alt={deal.playerName}
                          className="w-14 h-14 object-cover rounded-sm border border-[#2b3a50]"
                        />
                      ) : (
                        <div className="w-14 h-14 bg-[#182333] border border-[#2b3a50] rounded-sm flex items-center justify-center text-xs font-bold text-[#d4af37]">
                          {deal.playerName.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {deal.season && (
                            <span className="text-[10px] font-mono text-[#d4af37]">{deal.season}</span>
                          )}
                          {deal.contractDuration && (
                            <span className="text-[10px] font-mono text-[#60a5fa]">{deal.contractDuration}</span>
                          )}
                          <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 bg-[#0f2719] text-[#10b981] rounded-sm">
                            {deal.status}
                          </span>
                          <span className="text-[10px] font-mono uppercase text-[#cbd5e1]">
                            {deal.transferType}
                          </span>
                        </div>
                        <h4 className="font-heading font-bold text-base text-white uppercase">
                          {deal.playerName}
                        </h4>
                        <p className="text-xs text-[#9ca3af]">
                          {deal.fromClub ? `${deal.fromClub} → ${deal.toClub}` : `Joined ${deal.toClub}`}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingTransfer(deal)}
                        className="px-3 py-1.5 bg-[#1b2636] border border-[#2d3f59] text-xs font-bold text-[#d4af37] rounded-sm hover:bg-[#25354b] cursor-pointer"
                      >
                        EDIT DEAL
                      </button>
                      <button
                        onClick={() => deleteTransfer(deal.id)}
                        className="p-2 bg-[#261313] border border-[#4a1c1c] text-[#ef4444] rounded-sm hover:bg-[#3b1919] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Editing Existing Deal Modal/Panel */}
              {editingTransfer && (
                <div className="p-5 bg-[#0e1622] border-2 border-[#d4af37]/60 rounded-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-mono text-[#d4af37] uppercase font-bold flex items-center gap-2">
                      <Edit2 className="w-4 h-4" /> Edit Transfer Deal: {editingTransfer.playerName}
                    </h3>
                    <button
                      onClick={() => setEditingTransfer(null)}
                      className="text-xs text-[#9ca3af] hover:text-white"
                    >
                      CANCEL
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Player Name"
                      value={editingTransfer.playerName}
                      onChange={(e) => setEditingTransfer({ ...editingTransfer, playerName: e.target.value })}
                      className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                    />
                    <input
                      type="text"
                      placeholder="From Club (Leave empty if not applicable)"
                      value={editingTransfer.fromClub || ''}
                      onChange={(e) => setEditingTransfer({ ...editingTransfer, fromClub: e.target.value })}
                      className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                    />
                    <input
                      type="text"
                      placeholder="To Club"
                      value={editingTransfer.toClub}
                      onChange={(e) => setEditingTransfer({ ...editingTransfer, toClub: e.target.value })}
                      className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                    />
                    <input
                      type="text"
                      placeholder="Season (e.g. Season-long Loan)"
                      value={editingTransfer.season || ''}
                      onChange={(e) => setEditingTransfer({ ...editingTransfer, season: e.target.value })}
                      className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                    />
                    <input
                      type="text"
                      placeholder="Contract Duration (e.g. 3 Seasons)"
                      value={editingTransfer.contractDuration || ''}
                      onChange={(e) => setEditingTransfer({ ...editingTransfer, contractDuration: e.target.value })}
                      className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                    />
                    <input
                      type="text"
                      placeholder="Deal Type (e.g. Loan, Permanent Transfer)"
                      value={editingTransfer.transferType}
                      onChange={(e) => setEditingTransfer({ ...editingTransfer, transferType: e.target.value })}
                      className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                    />
                    <select
                      value={editingTransfer.status}
                      onChange={(e) => setEditingTransfer({ ...editingTransfer, status: e.target.value as any })}
                      className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                    >
                      <option value="Completed">Completed</option>
                      <option value="Ongoing">Ongoing</option>
                      <option value="Upcoming">Upcoming</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Representation Status"
                      value={editingTransfer.representationStatus || ''}
                      onChange={(e) => setEditingTransfer({ ...editingTransfer, representationStatus: e.target.value })}
                      className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                    />

                    {/* Image Upload for Editing Deal */}
                    <div className="sm:col-span-2 space-y-2 p-3 bg-[#111926] border border-[#1e2a3c] rounded-sm">
                      <label className="block text-xs font-mono text-[#d4af37] uppercase font-bold">
                        Player Photo (Image Upload or URL)
                      </label>
                      <div className="flex items-center gap-3">
                        {editingTransfer.playerImage && (
                          <img
                            src={editingTransfer.playerImage}
                            alt="Preview"
                            className="w-14 h-14 object-cover rounded-sm border border-[#2b3a50]"
                          />
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, 'transfer-edit')}
                          className="text-xs text-[#9ca3af] file:mr-4 file:py-1.5 file:px-3 file:rounded-sm file:border-0 file:text-xs file:font-semibold file:bg-[#1a2331] file:text-[#d4af37]"
                        />
                        {editingTransfer.playerImage && (
                          <button
                            onClick={() => setEditingTransfer({ ...editingTransfer, playerImage: '' })}
                            className="text-xs text-[#ef4444] hover:underline"
                          >
                            Remove Photo
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        placeholder="Or enter direct image URL..."
                        value={editingTransfer.playerImage || ''}
                        onChange={(e) => setEditingTransfer({ ...editingTransfer, playerImage: e.target.value })}
                        className="w-full px-3 py-1.5 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                      />
                    </div>

                    <textarea
                      rows={4}
                      placeholder="Statement / Description Quote..."
                      value={editingTransfer.description || ''}
                      onChange={(e) => setEditingTransfer({ ...editingTransfer, description: e.target.value })}
                      className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white sm:col-span-2"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (editingTransfer.playerName && editingTransfer.toClub) {
                        updateTransfer(editingTransfer.id, editingTransfer);
                        setEditingTransfer(null);
                      }
                    }}
                    className="px-5 py-2.5 bg-[#d4af37] text-black font-extrabold text-xs uppercase tracking-wider rounded-sm hover:bg-[#e6c65e] cursor-pointer"
                  >
                    UPDATE DEAL
                  </button>
                </div>
              )}

              {/* Add New Transfer Deal */}
              <div className="p-5 bg-[#0e131d] border border-[#243042] rounded-sm space-y-4">
                <h3 className="text-xs font-mono text-white uppercase font-bold flex items-center gap-2">
                  <Plus className="w-4 h-4 text-[#d4af37]" /> Add New Transfer Deal to Deal Room
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Player Name"
                    value={newTransfer.playerName}
                    onChange={(e) => setNewTransfer({ ...newTransfer, playerName: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <input
                    type="text"
                    placeholder="From Club (Leave empty if not provided)"
                    value={newTransfer.fromClub || ''}
                    onChange={(e) => setNewTransfer({ ...newTransfer, fromClub: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <input
                    type="text"
                    placeholder="To Club"
                    value={newTransfer.toClub}
                    onChange={(e) => setNewTransfer({ ...newTransfer, toClub: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <input
                    type="text"
                    placeholder="Season (e.g. Season-long Loan)"
                    value={newTransfer.season || ''}
                    onChange={(e) => setNewTransfer({ ...newTransfer, season: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <input
                    type="text"
                    placeholder="Contract Duration (e.g. 3 Seasons)"
                    value={newTransfer.contractDuration || ''}
                    onChange={(e) => setNewTransfer({ ...newTransfer, contractDuration: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <input
                    type="text"
                    placeholder="Deal Type (e.g. Loan, Permanent Transfer)"
                    value={newTransfer.transferType}
                    onChange={(e) => setNewTransfer({ ...newTransfer, transferType: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <select
                    value={newTransfer.status}
                    onChange={(e) => setNewTransfer({ ...newTransfer, status: e.target.value as any })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  >
                    <option value="Completed">Completed</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Upcoming">Upcoming</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Representation Status (e.g. Represented / Managed by Osama Azab)"
                    value={newTransfer.representationStatus || ''}
                    onChange={(e) => setNewTransfer({ ...newTransfer, representationStatus: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />

                  {/* Image Upload for New Deal */}
                  <div className="sm:col-span-2 space-y-2 p-3 bg-[#111926] border border-[#1e2a3c] rounded-sm">
                    <label className="block text-xs font-mono text-[#d4af37] uppercase font-bold">
                      Player Photo (Image Upload or URL)
                    </label>
                    <div className="flex items-center gap-3">
                      {newTransfer.playerImage && (
                        <img
                          src={newTransfer.playerImage}
                          alt="Preview"
                          className="w-14 h-14 object-cover rounded-sm border border-[#2b3a50]"
                        />
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, 'transfer-new')}
                        className="text-xs text-[#9ca3af] file:mr-4 file:py-1.5 file:px-3 file:rounded-sm file:border-0 file:text-xs file:font-semibold file:bg-[#1a2331] file:text-[#d4af37]"
                      />
                      {newTransfer.playerImage && (
                        <button
                          onClick={() => setNewTransfer({ ...newTransfer, playerImage: '' })}
                          className="text-xs text-[#ef4444] hover:underline"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      placeholder="Or enter direct image URL..."
                      value={newTransfer.playerImage || ''}
                      onChange={(e) => setNewTransfer({ ...newTransfer, playerImage: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                    />
                  </div>

                  <textarea
                    rows={4}
                    placeholder="Statement / Description Quote..."
                    value={newTransfer.description}
                    onChange={(e) => setNewTransfer({ ...newTransfer, description: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white sm:col-span-2"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (newTransfer.playerName && newTransfer.toClub) {
                      addTransfer(newTransfer);
                      setNewTransfer({
                        playerName: '',
                        playerImage: '',
                        position: '',
                        fromClub: '',
                        toClub: '',
                        season: 'Season-long Loan',
                        contractDuration: '',
                        transferType: 'Loan',
                        status: 'Completed',
                        representationStatus: 'Represented / Managed by Osama Azab',
                        description: '',
                        featured: true,
                        sortOrder: data.transfers.length + 1,
                      });
                    }
                  }}
                  className="px-5 py-2.5 bg-[#d4af37] text-black font-extrabold text-xs uppercase tracking-wider rounded-sm hover:bg-[#e6c65e] cursor-pointer"
                >
                  SAVE DEAL TO THE DEAL ROOM
                </button>
              </div>
            </div>
          )}

          {/* TAB: PLAYERS */}
          {activeTab === 'players' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-xs font-mono text-[#d4af37] uppercase font-bold">Represented Players Roster</h3>
                {data.players.map((p) => (
                  <div key={p.id} className="p-4 bg-[#111622] border border-[#1f2838] rounded-sm flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-heading font-bold text-base text-white uppercase">{p.name} ({p.position})</h4>
                      <p className="text-xs text-[#9ca3af]">{p.currentClub} · {p.nationality} · {p.status}</p>
                    </div>
                    <button
                      onClick={() => deletePlayer(p.id)}
                      className="p-2 bg-[#261313] border border-[#4a1c1c] text-[#ef4444] rounded-sm hover:bg-[#3b1919] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add player */}
              <div className="p-4 bg-[#0e131d] border border-[#243042] rounded-sm space-y-4">
                <h3 className="text-xs font-mono text-white uppercase font-bold flex items-center gap-2">
                  <Plus className="w-4 h-4 text-[#d4af37]" /> Add Player to Roster
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Player Name"
                    value={newPlayer.name}
                    onChange={(e) => setNewPlayer({ ...newPlayer, name: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <input
                    type="text"
                    placeholder="Position"
                    value={newPlayer.position}
                    onChange={(e) => setNewPlayer({ ...newPlayer, position: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <input
                    type="text"
                    placeholder="Current Club"
                    value={newPlayer.currentClub}
                    onChange={(e) => setNewPlayer({ ...newPlayer, currentClub: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <input
                    type="text"
                    placeholder="Nationality (e.g. Egyptian)"
                    value={newPlayer.nationality}
                    onChange={(e) => setNewPlayer({ ...newPlayer, nationality: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <textarea
                    rows={2}
                    placeholder="Scouting / market notes..."
                    value={newPlayer.marketNote}
                    onChange={(e) => setNewPlayer({ ...newPlayer, marketNote: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white sm:col-span-2"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (newPlayer.name) {
                      addPlayer(newPlayer);
                      setNewPlayer({
                        name: '',
                        position: '',
                        currentClub: '',
                        nationality: 'Egyptian',
                        status: 'Active Client',
                        age: 23,
                        height: '180 cm',
                        marketNote: '',
                      });
                    }
                  }}
                  className="px-4 py-2 bg-[#d4af37] text-black font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-[#e6c65e] cursor-pointer"
                >
                  SAVE PLAYER
                </button>
              </div>
            </div>
          )}

          {/* TAB: GALLERY */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-xs font-mono text-[#d4af37] uppercase font-bold">Archive Images ({data.gallery.length})</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {data.gallery.map((g) => (
                    <div key={g.id} className="p-3 bg-[#111622] border border-[#1f2838] rounded-sm flex items-center justify-between gap-3">
                      <img src={g.imageUrl} alt={g.title} className="w-12 h-12 object-cover rounded-sm border border-[#243042]" />
                      <div className="flex-1 min-w-0">
                        <span className="text-[9px] font-mono text-[#d4af37] uppercase block">{g.category}</span>
                        <h4 className="font-heading font-bold text-xs text-white uppercase truncate">{g.title}</h4>
                      </div>
                      <button
                        onClick={() => deleteGalleryItem(g.id)}
                        className="p-1.5 bg-[#261313] border border-[#4a1c1c] text-[#ef4444] rounded-sm hover:bg-[#3b1919] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add Gallery Item */}
              <div className="p-4 bg-[#0e131d] border border-[#243042] rounded-sm space-y-4">
                <h3 className="text-xs font-mono text-white uppercase font-bold flex items-center gap-2">
                  <Plus className="w-4 h-4 text-[#d4af37]" /> Add Photo to Archive
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Photo Title (e.g. Captaincy Matchday)"
                    value={newGalleryItem.title}
                    onChange={(e) => setNewGalleryItem({ ...newGalleryItem, title: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  />
                  <select
                    value={newGalleryItem.category}
                    onChange={(e) => setNewGalleryItem({ ...newGalleryItem, category: e.target.value as any })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white"
                  >
                    <option value="PLAYING DAYS">PLAYING DAYS</option>
                    <option value="MATCHDAY">MATCHDAY</option>
                    <option value="CAPTAINCY">CAPTAINCY</option>
                    <option value="TRANSFERS">TRANSFERS</option>
                    <option value="MEETINGS">MEETINGS</option>
                    <option value="PLAYERS">PLAYERS</option>
                    <option value="EVENTS">EVENTS</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Image URL or upload file below"
                    value={newGalleryItem.imageUrl}
                    onChange={(e) => setNewGalleryItem({ ...newGalleryItem, imageUrl: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white sm:col-span-2"
                  />
                  <div className="sm:col-span-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'gallery')}
                      className="text-xs text-[#9ca3af] file:mr-4 file:py-1.5 file:px-3 file:rounded-sm file:border-0 file:text-xs file:font-semibold file:bg-[#1a2331] file:text-[#d4af37]"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Caption text..."
                    value={newGalleryItem.caption}
                    onChange={(e) => setNewGalleryItem({ ...newGalleryItem, caption: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#121824] border border-[#212c3d] rounded-sm text-white sm:col-span-2"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (newGalleryItem.title && (newGalleryItem.imageUrl || CLOUDINARY_IMAGES.osamaExecutive)) {
                      addGalleryItem({
                        ...newGalleryItem,
                        imageUrl: newGalleryItem.imageUrl || CLOUDINARY_IMAGES.osamaExecutive,
                      });
                      setNewGalleryItem({
                        title: '',
                        category: 'MATCHDAY',
                        imageUrl: '',
                        year: '2026',
                        caption: '',
                      });
                    }
                  }}
                  className="px-4 py-2 bg-[#d4af37] text-black font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-[#e6c65e] cursor-pointer"
                >
                  ADD TO ARCHIVE
                </button>
              </div>
            </div>
          )}

          {/* TAB: CONTACT & SOCIAL CHANNELS */}
          {activeTab === 'contact' && (
            <div className="space-y-6">
              <div className="p-4 bg-[#111722] border border-[#212c3e] rounded-sm">
                <h3 className="text-xs font-mono text-[#d4af37] uppercase font-bold mb-3">
                  Official Social Media Channels
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">
                      TikTok URL / Handle
                    </label>
                    <input
                      type="text"
                      placeholder="https://tiktok.com/@osamaazab"
                      value={data.contact?.tiktok || ''}
                      onChange={(e) => updateContact({ tiktok: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">
                      Facebook URL
                    </label>
                    <input
                      type="text"
                      placeholder="https://facebook.com/osamaazab"
                      value={data.contact?.facebook || ''}
                      onChange={(e) => updateContact({ facebook: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">
                      Snapchat URL / Username
                    </label>
                    <input
                      type="text"
                      placeholder="https://snapchat.com/add/osamaazab"
                      value={data.contact?.snapchat || ''}
                      onChange={(e) => updateContact({ snapchat: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">
                      Instagram Handle / URL
                    </label>
                    <input
                      type="text"
                      placeholder="@osamaazab"
                      value={data.contact?.instagram || ''}
                      onChange={(e) => updateContact({ instagram: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">
                      WhatsApp Number / Link
                    </label>
                    <input
                      type="text"
                      placeholder="+20 100 000 0000"
                      value={data.contact?.whatsapp || ''}
                      onChange={(e) => updateContact({ whatsapp: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">
                      LinkedIn URL
                    </label>
                    <input
                      type="text"
                      placeholder="linkedin.com/in/osamaazab"
                      value={data.contact?.linkedin || ''}
                      onChange={(e) => updateContact({ linkedin: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="p-4 bg-[#111722] border border-[#212c3e] rounded-sm">
                <h3 className="text-xs font-mono text-[#d4af37] uppercase font-bold mb-3">
                  Direct Contact & Office Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">Email</label>
                    <input
                      type="email"
                      value={data.contact?.email || ''}
                      onChange={(e) => updateContact({ email: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">Direct Phone</label>
                    <input
                      type="text"
                      value={data.contact?.phone || ''}
                      onChange={(e) => updateContact({ phone: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">Location</label>
                    <input
                      type="text"
                      value={data.contact?.location || ''}
                      onChange={(e) => updateContact({ location: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9ca3af] uppercase mb-1">Office Hours</label>
                    <input
                      type="text"
                      value={data.contact?.officeHours || ''}
                      onChange={(e) => updateContact({ officeHours: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121722] border border-[#202a39] rounded-sm text-white focus:border-[#d4af37] focus:outline-none text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: SYSTEM & BACKUP */}
          {activeTab === 'system' && (
            <div className="space-y-6">
              <div className="p-4 bg-[#101622] border border-[#222e40] rounded-sm space-y-3">
                <h3 className="font-heading font-bold text-sm text-white uppercase">Export Database JSON</h3>
                <p className="text-xs text-[#9ca3af]">
                  Download a full backup of all current career clubs, transfers, player rosters, and portfolio data.
                </p>
                <button
                  onClick={exportDataJSON}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#192333] border border-[#2b3a50] text-xs font-bold uppercase tracking-wider text-white hover:border-[#d4af37] cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#d4af37]" />
                  <span>EXPORT JSON FILE</span>
                </button>
              </div>

              <div className="p-4 bg-[#101622] border border-[#222e40] rounded-sm space-y-3">
                <h3 className="font-heading font-bold text-sm text-white uppercase">Import Database JSON</h3>
                <p className="text-xs text-[#9ca3af]">
                  Restore or import previously exported JSON portfolio configuration.
                </p>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleJSONFileImport}
                  className="text-xs text-[#9ca3af]"
                />
                {importStatus && <p className="text-xs text-[#10b981]">{importStatus}</p>}
              </div>

              <div className="p-4 bg-[#1e1313] border border-[#442020] rounded-sm space-y-3">
                <h3 className="font-heading font-bold text-sm text-[#ef4444] uppercase">Reset to Official Verified Defaults</h3>
                <p className="text-xs text-[#fca5a5]">
                  This will reset all site data, statistics, and career logs back to the verified default career record for Osama Azab.
                </p>
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to reset all site data to verified defaults?')) {
                      resetToDefaults();
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#331818] border border-[#5c2424] text-xs font-bold uppercase tracking-wider text-[#ef4444] hover:bg-[#481f1f] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>RESET TO VERIFIED DEFAULTS</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#0e131d] border-t border-[#1f2937] flex items-center justify-between">
          <span className="text-[11px] font-mono text-[#9ca3af]">
            STATUS: ACTIVE & PERSISTED
          </span>
          <button
            onClick={() => setIsAdminOpen(false)}
            className="px-6 py-2.5 bg-[#d4af37] text-black font-extrabold text-xs uppercase tracking-widest rounded-sm hover:bg-[#e6c65e] cursor-pointer"
          >
            DONE / CLOSE CMS
          </button>
        </div>
      </motion.div>
    </div>
  );
};
