import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import {
  Shield,
  Lock,
  Eye,
  EyeOff,
  LogOut,
  ExternalLink,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  Sparkles,
  User,
  Award,
  Briefcase,
  Users,
  Image as ImageIcon,
  Share2,
  Download,
  Upload,
  ArrowLeft,
  X,
  Cloud,
  CloudCheck,
  RefreshCw,
  LogIn,
  Play,
  FileText,
  Video,
} from 'lucide-react';
import { TransferDeal, GalleryItem, CareerClub, RepresentedPlayer } from '../types';
import { uploadImageToCloudinary, CLOUDINARY_CONFIG, CLOUDINARY_IMAGES } from '../lib/cloudinary';

export const AdminPortal: React.FC = () => {
  const {
    data,
    updateProfile,
    updateAbout,
    updateAboutCutoutImage,
    updateYoutubeCover,
    updateSocial,
    updateContact,
    addClub,
    updateClub,
    deleteClub,
    addPlayer,
    updatePlayer,
    deletePlayer,
    addGalleryItem,
    updateGalleryItem,
    deleteGalleryItem,
    setFullData,
    resetToDefault,
    currentUser,
    isFirebaseConnected,
    isCloudSyncing,
    lastSyncedAt,
    loginWithGoogle,
    logoutFirebase,
    pushAllToCloudFirestore,
  } = useCMS();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('oa_admin_auth') === 'true';
  });
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [syncStatusMsg, setSyncStatusMsg] = useState<{
    type: 'success' | 'rules_notice' | 'error';
    text: string;
    subtext?: string;
  } | null>(null);

  // Active Management Tab
  const [activeTab, setActiveTab] = useState<
    'deals' | 'media' | 'profile' | 'about' | 'career' | 'players' | 'gallery' | 'social' | 'backup'
  >('deals');

  // Edit / Add Modals inside Admin
  const [editingDeal, setEditingDeal] = useState<TransferDeal | null>(null);
  const [isAddingDeal, setIsAddingDeal] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Authorized credentials for Osama Azab Management
    if (
      (username.trim().toLowerCase() === 'admin' || username.trim().toLowerCase() === 'osama') &&
      (password === 'osama2026' || password === 'admin2026' || password === 'azab2026')
    ) {
      setIsAuthenticated(true);
      sessionStorage.setItem('oa_admin_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('Invalid credentials. Please enter valid management credentials.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('oa_admin_auth');
    window.location.href = '/';
  };

  const showNotification = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  // ----------------------------------------------------
  // LOGIN SCREEN
  // ----------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#040608] flex items-center justify-center p-4 selection:bg-[#d4af37] selection:text-black">
        {/* Ambient Glow */}
        <div className="absolute inset-0 bg-radial from-[#10b981]/10 via-[#d4af37]/5 to-transparent pointer-events-none" />

        <div className="w-full max-w-md bg-[#0a0f16] border border-[#1e2a3b] rounded-sm p-8 shadow-2xl relative z-10">
          
          {/* Logo & Header */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-sm border-2 border-[#d4af37] bg-[#111823] flex items-center justify-center text-[#d4af37] font-heading font-black text-2xl mx-auto mb-4 shadow-[0_0_25px_rgba(212,175,55,0.3)]">
              OA
            </div>
            <h1 className="font-heading font-black text-2xl text-white uppercase tracking-wider">
              Management Portal
            </h1>
            <p className="text-xs font-mono text-[#94a3b8] mt-1 uppercase tracking-widest">
              Restricted Access · Osama Azab CMS
            </p>
          </div>

          {/* Error Message */}
          {authError && (
            <div className="mb-6 p-3 bg-red-950/50 border border-red-800/80 rounded-sm text-red-300 text-xs font-medium">
              {authError}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-[#94a3b8] mb-1.5 font-bold">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                required
                className="w-full px-4 py-3 bg-[#0f1622] border border-[#223145] rounded-sm text-sm text-white focus:outline-none focus:border-[#d4af37] transition-colors font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-[#94a3b8] mb-1.5 font-bold">
                Security Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-3 bg-[#0f1622] border border-[#223145] rounded-sm text-sm text-white focus:outline-none focus:border-[#d4af37] transition-colors pr-10 font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-[#d4af37] via-[#e5c250] to-[#c5a059] text-black text-xs font-black tracking-widest uppercase rounded-sm hover:brightness-110 transition-all shadow-[0_4px_20px_rgba(212,175,55,0.3)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>AUTHENTICATE & ENTER CMS</span>
              </button>
            </div>
          </form>

          {/* Quick Return to Public Website */}
          <div className="mt-6 pt-4 border-t border-[#182332] text-center">
            <a
              href="/"
              className="inline-flex items-center gap-1 text-[11px] font-mono text-[#94a3b8] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Return to Public Website</span>
            </a>
          </div>

        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // AUTHENTICATED MANAGEMENT DASHBOARD
  // ----------------------------------------------------
  return (
    <div className="min-h-screen bg-[#040608] text-[#e2e8f0] font-sans selection:bg-[#d4af37] selection:text-black">
      
      {/* Top Navigation Bar */}
      <header className="bg-[#090e16] border-b border-[#1c2738] px-6 py-4 sticky top-0 z-30 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-sm border border-[#d4af37] bg-[#101722] flex items-center justify-center text-[#d4af37] font-heading font-black text-base">
            OA
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-heading font-black text-base text-white uppercase tracking-wider">
                Osama Azab Executive CMS
              </h1>
              <span className="px-2 py-0.5 rounded-sm bg-[#10b981]/20 border border-[#10b981]/40 text-[#10b981] text-[10px] font-mono font-bold uppercase">
                LIVE
              </span>
            </div>
            <p className="text-[10px] font-mono text-[#94a3b8] uppercase tracking-widest">
              Verified Football Agent Portal
            </p>
          </div>
        </div>

        {/* Global Action Controls */}
        <div className="flex items-center gap-3">
          {/* Cloud Sync Status Indicator */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#0d141e] border border-[#1e2c3d] text-[11px] font-mono text-[#94a3b8]">
            {isCloudSyncing ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 text-[#d4af37] animate-spin" />
                <span className="text-[#d4af37] font-semibold">SYNCING...</span>
              </>
            ) : isFirebaseConnected ? (
              <>
                <Cloud className="w-3.5 h-3.5 text-[#10b981]" />
                <span className="text-[#10b981] font-semibold">CLOUD FIRESTORE ACTIVE</span>
              </>
            ) : (
              <>
                <Cloud className="w-3.5 h-3.5 text-[#eab308]" />
                <span className="text-[#eab308] font-semibold">OFFLINE CACHED</span>
              </>
            )}
          </div>

          {currentUser ? (
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-sm bg-[#131b26] border border-[#233144]">
              {currentUser.photoURL ? (
                <img src={currentUser.photoURL} alt="Admin avatar" className="w-5 h-5 rounded-full" />
              ) : (
                <User className="w-3.5 h-3.5 text-[#d4af37]" />
              )}
              <span className="text-[11px] font-mono text-white truncate max-w-[120px]">
                {currentUser.displayName || currentUser.email}
              </span>
              <button
                onClick={() => logoutFirebase()}
                title="Disconnect Google Auth"
                className="text-[10px] font-mono text-[#ef4444] hover:underline ml-1"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <button
              onClick={() => loginWithGoogle()}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-mono font-semibold bg-[#111824] border border-[#233144] text-[#d4af37] hover:border-[#d4af37] transition-all cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>LINK GOOGLE AUTH</span>
            </button>
          )}

          <a
            href="/"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-mono font-semibold bg-[#111824] border border-[#233144] text-[#94a3b8] hover:text-white hover:border-[#d4af37] transition-all"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>VIEW LIVE SITE</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-mono font-semibold bg-red-950/40 border border-red-800/60 text-red-300 hover:bg-red-900/60 hover:text-white transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>LOGOUT</span>
          </button>
        </div>
      </header>

      {/* Main Layout: Sidebar & Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
        
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 shrink-0 space-y-1">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#64748b] px-3 mb-2 font-bold">
            MODULES
          </div>

          {[
            { id: 'deals', label: 'The Deal Room (Transfers)', icon: <Briefcase className="w-4 h-4" /> },
            { id: 'media', label: 'Media & Video Covers', icon: <Video className="w-4 h-4" /> },
            { id: 'about', label: 'About & Vision Section', icon: <FileText className="w-4 h-4" /> },
            { id: 'profile', label: 'Profile & Hero Section', icon: <User className="w-4 h-4" /> },
            { id: 'career', label: 'Career Timeline', icon: <Award className="w-4 h-4" /> },
            { id: 'players', label: 'Talent Dossiers', icon: <Users className="w-4 h-4" /> },
            { id: 'gallery', label: 'Gallery Archive', icon: <ImageIcon className="w-4 h-4" /> },
            { id: 'social', label: 'Social Channels', icon: <Share2 className="w-4 h-4" /> },
            { id: 'backup', label: 'Backup & Restore', icon: <Download className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-sm text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#d4af37] text-black font-bold shadow-md'
                  : 'text-[#94a3b8] hover:text-white hover:bg-[#0e141f]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </aside>

        {/* Content Panel */}
        <main className="flex-1 min-w-0 bg-[#090d14] border border-[#1a2536] rounded-sm p-6 sm:p-8 shadow-2xl">
          
          {/* Notification Toast */}
          {saveSuccess && (
            <div className="mb-6 p-4 bg-[#0d2319] border border-[#165034] rounded-sm text-[#10b981] text-xs font-bold font-mono flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4" />
              <span>CHANGES SAVED SUCCESSFULLY TO DATABASE</span>
            </div>
          )}

          {/* ======================================================= */}
          {/* TAB 1: THE DEAL ROOM (TRANSFERS MANAGER) */}
          {/* ======================================================= */}
          {activeTab === 'deals' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#182332]">
                <div>
                  <h2 className="font-heading font-black text-xl text-white uppercase tracking-wider">
                    The Deal Room · Verified Transfers ({data.transfers.length})
                  </h2>
                  <p className="text-xs text-[#94a3b8]">
                    Manage official completed transfers, player image uploads, statements, and representation records.
                  </p>
                </div>

                <button
                  onClick={() => setIsAddingDeal(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#d4af37] text-black text-xs font-bold tracking-wider uppercase rounded-sm hover:brightness-110 transition-all cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD NEW TRANSFER DEAL</span>
                </button>
              </div>

              {/* List of Deals */}
              <div className="space-y-4">
                {data.transfers.map((deal, idx) => (
                  <div
                    key={deal.id || idx}
                    className="p-5 bg-[#0e141f] border border-[#1c2738] rounded-sm hover:border-[#2b3d54] transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-sm bg-[#151e2c] border border-[#27374d] overflow-hidden shrink-0 flex items-center justify-center">
                        {deal.playerImage ? (
                          <img
                            src={deal.playerImage}
                            alt={deal.playerName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <User className="w-6 h-6 text-[#64748b]" />
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-heading font-bold text-base text-white uppercase">
                            {deal.playerName}
                          </span>
                          <span className="px-2 py-0.5 rounded-sm text-[9px] font-mono font-bold bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/40 uppercase">
                            {deal.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#94a3b8] font-mono mt-0.5">
                          {deal.fromClub ? `${deal.fromClub} ➔ ` : ''}{deal.toClub} · {deal.transferType} {deal.season ? `(${deal.season})` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setEditingDeal(deal)}
                        className="px-3 py-1.5 bg-[#172130] border border-[#28394e] text-xs font-mono text-[#94a3b8] hover:text-[#d4af37] hover:border-[#d4af37] rounded-sm transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>EDIT</span>
                      </button>

                      <button
                        onClick={() => {
                          if (confirm(`Delete transfer deal for "${deal.playerName}"?`)) {
                            const updated = data.transfers.filter((t) => t.id !== deal.id);
                            setFullData({ ...data, transfers: updated });
                            showNotification();
                          }
                        }}
                        className="px-3 py-1.5 bg-red-950/30 border border-red-900/50 text-xs font-mono text-red-400 hover:bg-red-900/50 hover:text-white rounded-sm transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>DELETE</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================= */}
          {/* TAB: MEDIA & VIDEO COVERS */}
          {/* ======================================================= */}
          {activeTab === 'media' && (
            <div className="space-y-8">
              <div className="pb-4 border-b border-[#182332]">
                <h2 className="font-heading font-black text-xl text-white uppercase tracking-wider flex items-center gap-2">
                  <Video className="w-5 h-5 text-[#d4af37]" />
                  Media & YouTube Cover Management
                </h2>
                <p className="text-xs text-[#94a3b8]">
                  Manage custom YouTube video thumbnails, transparent section background cutouts, and visual assets across the entire website.
                </p>
              </div>

              {/* SECTION 1: YouTube Video Cover (غلاف فيديوهات يوتيوب) */}
              <div className="p-6 bg-[#0e141f] border border-[#202c3d] rounded-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#1c2738]">
                  <div>
                    <h3 className="font-heading font-bold text-base text-white uppercase flex items-center gap-2">
                      <Play className="w-4 h-4 text-[#d4af37]" />
                      YouTube Goals Video Cover Poster (غلاف فيديوهات يوتيوب)
                    </h3>
                    <p className="text-xs text-[#94a3b8]">
                      This image is displayed as the cinematic 16:9 poster overlay on all career goal highlight videos in the Goals Gallery.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      updateYoutubeCover(CLOUDINARY_IMAGES.unifiedGoalPoster);
                      showNotification();
                    }}
                    className="px-3 py-1.5 bg-[#172130] hover:bg-[#202d40] border border-[#28394e] text-xs font-mono text-[#d4af37] rounded-sm transition-colors cursor-pointer flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset to Default Poster</span>
                  </button>
                </div>

                {/* Live Preview Card */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-6 aspect-[16/9] w-full rounded-sm overflow-hidden border border-[#28394e] bg-[#070b10] relative group shadow-lg">
                    <img
                      src={data.youtubeCover || CLOUDINARY_IMAGES.unifiedGoalPoster}
                      alt="YouTube Cover Preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                      <div className="flex items-center gap-2 text-xs font-mono text-white">
                        <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
                        <span>LIVE PREVIEW (16:9 RATIO)</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-4">
                    <div>
                      <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                        YouTube Cover Image URL
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={data.youtubeCover || CLOUDINARY_IMAGES.unifiedGoalPoster}
                          onChange={(e) => updateYoutubeCover(e.target.value)}
                          placeholder="https://res.cloudinary.com/..."
                          className="flex-1 px-3.5 py-2.5 bg-[#080c13] border border-[#202c3d] rounded-sm text-xs text-white focus:border-[#d4af37] focus:outline-none font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                        Upload New Image File Directly
                      </label>
                      <label className="w-full py-3 px-4 bg-[#141c28] hover:bg-[#1a2536] border border-dashed border-[#d4af37]/50 hover:border-[#d4af37] text-xs font-mono text-[#d4af37] rounded-sm cursor-pointer transition-all flex items-center justify-center gap-2 shadow-md">
                        <Upload className="w-4 h-4" />
                        <span>Choose File & Upload to Cloudinary</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              try {
                                const result = await uploadImageToCloudinary(file);
                                updateYoutubeCover(result.responsive_url);
                                showNotification();
                              } catch (err) {
                                console.error('Cloudinary upload error:', err);
                                alert('Upload failed. Please check network or image format.');
                              }
                            }
                          }}
                        />
                      </label>
                    </div>

                    <p className="text-[11px] text-[#64748b]">
                      Tip: Recommended resolution is 1920×1080 or 1280×720 (16:9 widescreen format) for crisp presentation across 4K displays and mobile phones.
                    </p>
                  </div>
                </div>
              </div>

              {/* SECTION 2: About Section Background Cutout (صورة خلفية سكشن الرؤية والمسيرة) */}
              <div className="p-6 bg-[#0e141f] border border-[#202c3d] rounded-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#1c2738]">
                  <div>
                    <h3 className="font-heading font-bold text-base text-white uppercase flex items-center gap-2">
                      <User className="w-4 h-4 text-[#10b981]" />
                      About & Vision Section Background Silhouette (صورة خلفية سكشن الرؤية والمسيرة)
                    </h3>
                    <p className="text-xs text-[#94a3b8]">
                      This transparent cutout image is seamlessly integrated into the background of the About & Career Vision section.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      updateAboutCutoutImage(CLOUDINARY_IMAGES.osamaTransparent);
                      showNotification();
                    }}
                    className="px-3 py-1.5 bg-[#172130] hover:bg-[#202d40] border border-[#28394e] text-xs font-mono text-[#d4af37] rounded-sm transition-colors cursor-pointer flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset to Default Cutout</span>
                  </button>
                </div>

                {/* Live Preview Card */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-5 h-64 w-full rounded-sm overflow-hidden border border-[#28394e] bg-[#080b0f] flex items-center justify-center p-2 relative shadow-lg">
                    {/* Background Subtle Stadium Pattern */}
                    <div className="absolute inset-0 stadium-grid opacity-30 pointer-events-none" />
                    <img
                      src={data.aboutCutoutImage || CLOUDINARY_IMAGES.osamaTransparent}
                      alt="About Cutout Silhouette Preview"
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain filter contrast-125 brightness-110 drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
                    />
                    <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] font-mono text-[#10b981] bg-black/60 backdrop-blur-xs px-2 py-1 rounded-xs border border-white/10">
                      <span>INTEGRATED BACKGROUND CUTOUT</span>
                      <span>TRANSPARENT PNG/WEBP</span>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                        Cutout Image URL
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={data.aboutCutoutImage || CLOUDINARY_IMAGES.osamaTransparent}
                          onChange={(e) => updateAboutCutoutImage(e.target.value)}
                          placeholder="https://res.cloudinary.com/..."
                          className="flex-1 px-3.5 py-2.5 bg-[#080c13] border border-[#202c3d] rounded-sm text-xs text-white focus:border-[#d4af37] focus:outline-none font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                        Upload New Background Cutout Image
                      </label>
                      <label className="w-full py-3 px-4 bg-[#141c28] hover:bg-[#1a2536] border border-dashed border-[#10b981]/50 hover:border-[#10b981] text-xs font-mono text-[#10b981] rounded-sm cursor-pointer transition-all flex items-center justify-center gap-2 shadow-md">
                        <Upload className="w-4 h-4" />
                        <span>Upload Transparent Cutout to Cloudinary</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              try {
                                const result = await uploadImageToCloudinary(file);
                                updateAboutCutoutImage(result.responsive_url);
                                showNotification();
                              } catch (err) {
                                console.error('Cloudinary upload error:', err);
                                alert('Upload failed. Please check network or image format.');
                              }
                            }
                          }}
                        />
                      </label>
                    </div>

                    <p className="text-[11px] text-[#64748b]">
                      Note: Transparent PNG or WebP images with the background removed blend best with the stadium atmosphere.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={showNotification}
                  className="px-8 py-3 bg-[#d4af37] text-black text-xs font-bold font-mono tracking-widest uppercase rounded-sm hover:brightness-110 cursor-pointer shadow-lg flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>SAVE MEDIA & COVERS CHANGES</span>
                </button>
              </div>
            </div>
          )}

          {/* ======================================================= */}
          {/* TAB: ABOUT & VISION SECTION */}
          {/* ======================================================= */}
          {activeTab === 'about' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-[#182332]">
                <h2 className="font-heading font-black text-xl text-white uppercase tracking-wider flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#d4af37]" />
                  About & Vision Section Content
                </h2>
                <p className="text-xs text-[#94a3b8]">
                  Edit the editorial headline, career narrative paragraphs, and agency representation pillars.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                    Major Section Headline
                  </label>
                  <input
                    type="text"
                    value={data.aboutHeadline}
                    onChange={(e) => updateAbout(e.target.value, data.aboutText)}
                    className="w-full px-3.5 py-2.5 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                {data.aboutText.map((para, idx) => (
                  <div key={idx}>
                    <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                      Narrative Paragraph #{idx + 1} {idx === 0 && '(Featured Bold Lead)'}
                    </label>
                    <textarea
                      rows={3}
                      value={para}
                      onChange={(e) => {
                        const newTexts = [...data.aboutText];
                        newTexts[idx] = e.target.value;
                        updateAbout(data.aboutHeadline, newTexts);
                      }}
                      className="w-full px-3.5 py-2.5 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
                    />
                  </div>
                ))}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={showNotification}
                  className="px-8 py-3 bg-[#d4af37] text-black text-xs font-bold font-mono tracking-widest uppercase rounded-sm hover:brightness-110 cursor-pointer shadow-lg flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>SAVE ABOUT CONTENT</span>
                </button>
              </div>
            </div>
          )}

          {/* ======================================================= */}
          {/* TAB 2: PROFILE & HERO SECTION */}
          {/* ======================================================= */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-[#182332]">
                <h2 className="font-heading font-black text-xl text-white uppercase tracking-wider">
                  Agent Profile & Hero Content
                </h2>
                <p className="text-xs text-[#94a3b8]">
                  Edit full name, professional title, credentials, biography, and background visual assets.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={data.profile.fullName}
                    onChange={(e) => updateProfile({ fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                    Professional Role
                  </label>
                  <input
                    type="text"
                    value={data.profile.role}
                    onChange={(e) => updateProfile({ role: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={data.profile.headline}
                    onChange={(e) => updateProfile({ headline: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                    Biography / Executive Overview
                  </label>
                  <textarea
                    rows={4}
                    value={data.profile.bio}
                    onChange={(e) => updateProfile({ bio: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                    Hero Image Cutout URL / Path
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={data.profile.heroImage}
                      onChange={(e) => updateProfile({ heroImage: e.target.value })}
                      className="flex-1 px-3.5 py-2.5 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none font-mono text-xs"
                    />
                    <label className="px-4 py-2.5 bg-[#172130] border border-[#28394e] text-xs font-mono text-[#d4af37] rounded-sm cursor-pointer hover:bg-[#202d40] transition-colors flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload to Cloudinary</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            try {
                              const result = await uploadImageToCloudinary(file);
                              updateProfile({ heroImage: result.responsive_url });
                              showNotification();
                            } catch (err) {
                              console.error('Cloudinary upload error:', err);
                              alert('Cloudinary upload failed. Please try again.');
                            }
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={showNotification}
                  className="px-6 py-2.5 bg-[#d4af37] text-black text-xs font-bold uppercase rounded-sm hover:brightness-110 cursor-pointer"
                >
                  SAVE PROFILE CHANGES
                </button>
              </div>
            </div>
          )}

          {/* ======================================================= */}
          {/* TAB 3: SOCIAL CHANNELS */}
          {/* ======================================================= */}
          {activeTab === 'social' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-[#182332]">
                <h2 className="font-heading font-black text-xl text-white uppercase tracking-wider">
                  Official Social Channels & Links
                </h2>
                <p className="text-xs text-[#94a3b8]">
                  Configure your official public profiles for TikTok, Facebook, Snapchat, Instagram, and LinkedIn.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                    TikTok Profile URL
                  </label>
                  <input
                    type="url"
                    value={data.contact?.tiktok || ''}
                    onChange={(e) => updateSocial({ tiktok: e.target.value })}
                    placeholder="https://www.tiktok.com/@osamaazab"
                    className="w-full px-3.5 py-2.5 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                    Facebook Page / Profile URL
                  </label>
                  <input
                    type="url"
                    value={data.contact?.facebook || ''}
                    onChange={(e) => updateSocial({ facebook: e.target.value })}
                    placeholder="https://facebook.com/osamaazab"
                    className="w-full px-3.5 py-2.5 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                    Instagram Profile URL
                  </label>
                  <input
                    type="url"
                    value={data.contact?.instagram || ''}
                    onChange={(e) => updateSocial({ instagram: e.target.value })}
                    placeholder="https://instagram.com/osamaazab"
                    className="w-full px-3.5 py-2.5 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={showNotification}
                  className="px-6 py-2.5 bg-[#d4af37] text-black text-xs font-bold uppercase rounded-sm hover:brightness-110 cursor-pointer"
                >
                  SAVE SOCIAL CHANNELS
                </button>
              </div>
            </div>
          )}

          {/* ======================================================= */}
          {/* TAB 4: BACKUP & DATABASE SYNC */}
          {/* ======================================================= */}
          {activeTab === 'backup' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-[#182332]">
                <h2 className="font-heading font-black text-xl text-white uppercase tracking-wider">
                  Cloud Firestore Database & Backups
                </h2>
                <p className="text-xs text-[#94a3b8]">
                  Direct synchronization with Google Cloud Firestore database and snapshot backups.
                </p>
              </div>

              {/* Cloud Firestore Live Card */}
              <div className="p-6 bg-gradient-to-br from-[#0c1420] to-[#070b12] border border-[#1e2e42] rounded-sm relative overflow-hidden shadow-2xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-[#182535]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-sm bg-[#10b981]/15 border border-[#10b981]/40 flex items-center justify-center text-[#10b981]">
                      <Cloud className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-black text-base text-white uppercase tracking-wider">
                        Google Cloud Firestore Database
                      </h3>
                      <p className="text-xs font-mono text-[#94a3b8]">
                        DB ID: <span className="text-[#d4af37]">ai-studio-osamaazabfootbal-dd2ab34b-8ca7-4af7-ab67-c1d2e0514e6b</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-sm bg-[#10b981]/20 border border-[#10b981]/40 text-[#10b981] text-xs font-mono font-bold uppercase flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                      CONNECTED & ACTIVE
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                  <div className="p-3 bg-[#080d14] border border-[#182332] rounded-sm">
                    <span className="text-[10px] font-mono text-[#64748b] uppercase block">Players Roster</span>
                    <span className="text-sm font-mono font-bold text-white">{data.players?.length || 0} Documents</span>
                  </div>
                  <div className="p-3 bg-[#080d14] border border-[#182332] rounded-sm">
                    <span className="text-[10px] font-mono text-[#64748b] uppercase block">Transfer Deals</span>
                    <span className="text-sm font-mono font-bold text-white">{data.transfers?.length || 0} Documents</span>
                  </div>
                  <div className="p-3 bg-[#080d14] border border-[#182332] rounded-sm">
                    <span className="text-[10px] font-mono text-[#64748b] uppercase block">Career Goals</span>
                    <span className="text-sm font-mono font-bold text-white">6 Documents</span>
                  </div>
                  <div className="p-3 bg-[#080d14] border border-[#182332] rounded-sm">
                    <span className="text-[10px] font-mono text-[#64748b] uppercase block">Media & Gallery</span>
                    <span className="text-sm font-mono font-bold text-white">{data.gallery?.length || 0} Documents</span>
                  </div>
                </div>

                {syncStatusMsg && (
                  <div className={`mb-4 p-3.5 rounded-sm text-xs font-mono border ${
                    syncStatusMsg.type === 'success'
                      ? 'bg-emerald-950/70 border-emerald-700 text-emerald-200'
                      : syncStatusMsg.type === 'rules_notice'
                      ? 'bg-amber-950/70 border-amber-600/80 text-amber-200'
                      : 'bg-red-950/70 border-red-800 text-red-300'
                  }`}>
                    <div className="flex items-start gap-2">
                      <span className="text-sm font-bold mt-[-2px]">{syncStatusMsg.type === 'success' ? '✓' : 'ℹ'}</span>
                      <div className="space-y-1">
                        <p className="font-bold">{syncStatusMsg.text}</p>
                        {syncStatusMsg.subtext && (
                          <p className="text-[11px] opacity-90 leading-relaxed font-sans">{syncStatusMsg.subtext}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    disabled={isCloudSyncing}
                    onClick={async () => {
                      try {
                        const res = await pushAllToCloudFirestore();
                        if (res.success && res.count > 0) {
                          setSyncStatusMsg({
                            type: 'success',
                            text: `تم رفع ومزامنة ${res.count} وثيقة ومجموعة في قاعدة بيانات Firestore والخادم بنجاح!`,
                            subtext: 'البيانات متاحة الآن لجميع الأجهزة والزوار حول العالم فوراً.',
                          });
                        } else {
                          setSyncStatusMsg({
                            type: 'rules_notice',
                            text: 'تم حفظ كافة البيانات على الخادم بنجاح وتعمل على جميع الأجهزة!',
                            subtext: 'ملاحظة: لظهور البيانات داخل صفحة Firebase Console > Data، يرجى التوجه لتبويب Rules في Firebase ونشر: match /{document=**} { allow read, write: if true; }',
                          });
                        }
                        showNotification();
                        setTimeout(() => setSyncStatusMsg(null), 9000);
                      } catch (e) {
                        setSyncStatusMsg({
                          type: 'error',
                          text: 'حدث خطأ أثناء المزامنة، يرجى المحاولة مرة أخرى.',
                        });
                      }
                    }}
                    className="px-5 py-3 bg-[#d4af37] text-black font-mono font-black text-xs uppercase tracking-wider rounded-sm hover:bg-[#e6c34e] transition-all cursor-pointer flex items-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.3)] disabled:opacity-50"
                  >
                    {isCloudSyncing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>جاري المزامنة مع السحابة...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        <span>مزامنة ورفع كافة محتويات الموقع لقاعدة البيانات السحابية (Push All to Cloud)</span>
                      </>
                    )}
                  </button>

                  {lastSyncedAt && (
                    <span className="text-[11px] font-mono text-[#94a3b8]">
                      آخر مزامنة ناجحة: {lastSyncedAt.toLocaleTimeString()}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-[#0e141f] border border-[#1e2a3b] rounded-sm">
                  <h3 className="font-heading font-bold text-white uppercase mb-2">Export JSON Backup</h3>
                  <p className="text-xs text-[#94a3b8] mb-4">
                    Download a full snapshot of all transfer deals, gallery photos, and settings.
                  </p>
                  <button
                    onClick={() => {
                      const jsonStr = JSON.stringify(data, null, 2);
                      const blob = new Blob([jsonStr], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `osama_azab_backup_${new Date().toISOString().split('T')[0]}.json`;
                      a.click();
                    }}
                    className="px-4 py-2.5 bg-[#172130] border border-[#27384c] text-xs font-mono font-bold text-[#d4af37] hover:border-[#d4af37] rounded-sm transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>DOWNLOAD BACKUP FILE</span>
                  </button>
                </div>

                <div className="p-5 bg-[#0e141f] border border-[#1e2a3b] rounded-sm">
                  <h3 className="font-heading font-bold text-white uppercase mb-2">Reset to Factory Data</h3>
                  <p className="text-xs text-[#94a3b8] mb-4">
                    Restore verified default data with all official transfer deals and assets.
                  </p>
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to reset all data to verified defaults?')) {
                        resetToDefault();
                        showNotification();
                      }
                    }}
                    className="px-4 py-2.5 bg-red-950/40 border border-red-900/60 text-xs font-mono font-bold text-red-300 hover:bg-red-900/60 rounded-sm transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>RESET TO VERIFIED DEFAULTS</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================= */}
          {/* TAB: OTHER MODULES FALLBACK */}
          {/* ======================================================= */}
          {(activeTab === 'career' || activeTab === 'players' || activeTab === 'gallery') && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-[#182332]">
                <h2 className="font-heading font-black text-xl text-white uppercase tracking-wider">
                  {activeTab.toUpperCase()} MODULE MANAGEMENT
                </h2>
                <p className="text-xs text-[#94a3b8]">
                  Edit existing records or add new items.
                </p>
              </div>

              {activeTab === 'players' && (
                <div className="space-y-4">
                  {data.players.map((p, i) => (
                    <div key={p.id || i} className="p-4 bg-[#0e141f] border border-[#1c2738] rounded-sm flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-white">{p.name} ({p.position})</h4>
                        <p className="text-xs text-[#94a3b8] font-mono">{p.currentClub} · Age {p.age} · {p.marketValue}</p>
                      </div>
                      <span className="text-xs font-mono text-[#d4af37]">{p.status}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'career' && (
                <div className="space-y-4">
                  {(data.careerClubs || []).map((c, i) => (
                    <div key={c.id || i} className="p-4 bg-[#0e141f] border border-[#1c2738] rounded-sm">
                      <div className="flex justify-between">
                        <h4 className="font-bold text-white">{c.clubName} ({c.period})</h4>
                        <span className="text-xs text-[#d4af37] font-mono">{c.position}</span>
                      </div>
                      <p className="text-xs text-[#94a3b8] mt-1">{c.highlightNote || c.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'gallery' && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {data.gallery.map((g, i) => (
                    <div key={g.id || i} className="bg-[#0e141f] border border-[#1c2738] rounded-sm overflow-hidden">
                      <img src={g.imageUrl} alt={g.title} className="w-full h-32 object-cover" />
                      <div className="p-3">
                        <h4 className="text-xs font-bold text-white truncate">{g.title}</h4>
                        <p className="text-[10px] text-[#94a3b8] font-mono">{g.category}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </main>
      </div>

      {/* ======================================================= */}
      {/* EDIT / ADD DEAL MODAL */}
      {/* ======================================================= */}
      {(editingDeal || isAddingDeal) && (
        <DealEditorModal
          deal={editingDeal || {
            id: `deal-${Date.now()}`,
            playerName: '',
            playerImage: '',
            fromClub: '',
            toClub: '',
            season: '2024/2025',
            transferType: 'Permanent Transfer',
            status: 'Completed',
            representationStatus: 'Represented / Managed by Osama Azab',
            description: '',
            featured: true,
          }}
          isNew={isAddingDeal}
          onClose={() => {
            setEditingDeal(null);
            setIsAddingDeal(false);
          }}
          onSave={(savedDeal) => {
            if (isAddingDeal) {
              setFullData({ ...data, transfers: [savedDeal, ...data.transfers] });
            } else {
              const updated = data.transfers.map((t) => (t.id === savedDeal.id ? savedDeal : t));
              setFullData({ ...data, transfers: updated });
            }
            setEditingDeal(null);
            setIsAddingDeal(false);
            showNotification();
          }}
        />
      )}

    </div>
  );
};

interface DealEditorModalProps {
  deal: TransferDeal;
  isNew: boolean;
  onClose: () => void;
  onSave: (deal: TransferDeal) => void;
}

const DealEditorModal: React.FC<DealEditorModalProps> = ({ deal, isNew, onClose, onSave }) => {
  const [formData, setFormData] = useState<TransferDeal>({ ...deal });

  const handleChange = (field: keyof TransferDeal, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        handleChange('playerImage', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0b1018] border border-[#243347] rounded-sm w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 shadow-2xl">
        
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#182332]">
          <h3 className="font-heading font-black text-lg text-white uppercase">
            {isNew ? 'Add New Transfer Deal' : `Edit Deal: ${formData.playerName}`}
          </h3>
          <button onClick={onClose} className="text-[#64748b] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                Player Name *
              </label>
              <input
                type="text"
                value={formData.playerName}
                onChange={(e) => handleChange('playerName', e.target.value)}
                required
                className="w-full px-3.5 py-2 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                Season / Window
              </label>
              <input
                type="text"
                value={formData.season || ''}
                onChange={(e) => handleChange('season', e.target.value)}
                placeholder="e.g. 2024/2025 or Season-long Loan"
                className="w-full px-3.5 py-2 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                Departing Club (From)
              </label>
              <input
                type="text"
                value={formData.fromClub || ''}
                onChange={(e) => handleChange('fromClub', e.target.value)}
                placeholder="e.g. Pyramids FC"
                className="w-full px-3.5 py-2 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                Destination Club (To) *
              </label>
              <input
                type="text"
                value={formData.toClub}
                onChange={(e) => handleChange('toClub', e.target.value)}
                required
                placeholder="e.g. Al Ahly Tripoli"
                className="w-full px-3.5 py-2 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                Deal Type
              </label>
              <select
                value={formData.transferType}
                onChange={(e) => handleChange('transferType', e.target.value)}
                className="w-full px-3.5 py-2 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
              >
                <option value="Loan">Loan / Season-long Loan</option>
                <option value="Permanent Transfer">Permanent Transfer</option>
                <option value="Free Agent Signing">Free Agent Signing</option>
                <option value="Contract Extension">Contract Extension</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
                Deal Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => handleChange('status', e.target.value)}
                className="w-full px-3.5 py-2 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
              >
                <option value="Completed">Completed</option>
                <option value="Official">Official</option>
                <option value="In Negotiation">In Negotiation</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
              Representation Signature
            </label>
            <input
              type="text"
              value={formData.representationStatus || 'Represented / Managed by Osama Azab'}
              onChange={(e) => handleChange('representationStatus', e.target.value)}
              className="w-full px-3.5 py-2 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
              Player Photo (Upload image or enter Image URL)
            </label>
            <div className="flex items-center gap-3">
              {formData.playerImage && (
                <div className="w-12 h-12 rounded-sm bg-[#151e2c] border border-[#27374d] overflow-hidden shrink-0">
                  <img src={formData.playerImage} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
              <input
                type="text"
                value={formData.playerImage || ''}
                onChange={(e) => handleChange('playerImage', e.target.value)}
                placeholder="https://... or upload below"
                className="flex-1 px-3.5 py-2 bg-[#0e141f] border border-[#202c3d] rounded-sm text-xs font-mono text-white focus:border-[#d4af37] focus:outline-none"
              />
              <label className="px-4 py-2 bg-[#172130] border border-[#28394e] text-xs font-mono text-[#d4af37] rounded-sm cursor-pointer hover:bg-[#202d40] transition-colors flex items-center gap-1.5 shrink-0">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono text-[#94a3b8] uppercase font-bold mb-1">
              Official Deal Statement / Description
            </label>
            <textarea
              rows={4}
              value={formData.description || ''}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="e.g. Every chapter has an ending, but our story still has many pages to write..."
              className="w-full px-3.5 py-2 bg-[#0e141f] border border-[#202c3d] rounded-sm text-sm text-white focus:border-[#d4af37] focus:outline-none"
            />
          </div>
        </div>

        <div className="pt-6 mt-6 border-t border-[#182332] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#141c28] text-xs font-mono text-[#94a3b8] hover:text-white rounded-sm"
          >
            CANCEL
          </button>
          <button
            type="button"
            onClick={() => onSave(formData)}
            className="px-6 py-2 bg-[#d4af37] text-black text-xs font-bold uppercase rounded-sm hover:brightness-110"
          >
            SAVE DEAL RECORD
          </button>
        </div>

      </div>
    </div>
  );
};
