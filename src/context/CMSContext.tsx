import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import {
  SiteData,
  CareerClub,
  TransferDeal,
  RepresentedPlayer,
  GalleryItem,
  HeroStat,
  LegacyMilestone,
  AgentService,
  ContactInfo,
  PlayerProfile,
} from '../types';
import { INITIAL_SITE_DATA } from '../data/defaultData';
import {
  db,
  auth,
  googleProvider,
  signInWithPopup,
  signOut,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { syncAllToFirestore, autoSeedFirestoreIfEmpty } from '../lib/firestoreSync';

interface CMSContextType {
  data: SiteData;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  isDataLoaded: boolean;
  // Firebase Auth & Cloud Sync state
  currentUser: User | null;
  isFirebaseConnected: boolean;
  isCloudSyncing: boolean;
  lastSyncedAt: Date | null;
  loginWithGoogle: () => Promise<void>;
  logoutFirebase: () => Promise<void>;
  pushAllToCloudFirestore: () => Promise<{ success: boolean; count: number }>;
  // Data Mutation Handlers
  updateProfile: (profile: Partial<PlayerProfile>) => void;
  updateHeroStats: (stats: HeroStat[]) => void;
  updateAbout: (headline: string, texts: string[]) => void;
  updateAboutCutoutImage: (url: string) => void;
  updateYoutubeCover: (url: string) => void;
  // Clubs
  addClub: (club: Omit<CareerClub, 'id'>) => void;
  updateClub: (id: string, club: Partial<CareerClub>) => void;
  deleteClub: (id: string) => void;
  // Legacy
  updateLegacyStats: (stats: LegacyMilestone[]) => void;
  // Services
  updateService: (id: string, service: Partial<AgentService>) => void;
  // Transfers
  addTransfer: (transfer: Omit<TransferDeal, 'id'>) => void;
  updateTransfer: (id: string, transfer: Partial<TransferDeal>) => void;
  deleteTransfer: (id: string) => void;
  // Players
  addPlayer: (player: Omit<RepresentedPlayer, 'id'>) => void;
  updatePlayer: (id: string, player: Partial<RepresentedPlayer>) => void;
  deletePlayer: (id: string) => void;
  // Gallery
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  updateGalleryItem: (id: string, item: Partial<GalleryItem>) => void;
  deleteGalleryItem: (id: string) => void;
  reorderGallery: (items: GalleryItem[]) => void;
  // Contact & Social
  updateContact: (contact: Partial<ContactInfo>) => void;
  updateSocial: (social: Partial<ContactInfo>) => void;
  // State Overwrites & Reset
  setFullData: (newData: SiteData) => void;
  resetToDefaults: () => void;
  resetToDefault: () => void;
  exportDataJSON: () => void;
  importDataJSON: (jsonStr: string) => boolean;
}

const LOCAL_STORAGE_KEY = 'osama_azab_portfolio_cms_v2';
const FIRESTORE_DOC_PATH = 'site_settings/osama_azab_portfolio';

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<SiteData>(() => {
    try {
      const saved =
        localStorage.getItem(LOCAL_STORAGE_KEY) ||
        localStorage.getItem('osama_azab_portfolio_cms_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...INITIAL_SITE_DATA,
          ...parsed,
          profile: {
            ...INITIAL_SITE_DATA.profile,
            ...(parsed.profile || {}),
          },
          contact: {
            ...INITIAL_SITE_DATA.contact,
            ...(parsed.contact || {}),
          },
        };
      }
    } catch (e) {
      console.warn('Could not parse stored local CMS data, using default', e);
    }
    return INITIAL_SITE_DATA;
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isFirebaseConnected, setIsFirebaseConnected] = useState<boolean>(false);
  const [isCloudSyncing, setIsCloudSyncing] = useState<boolean>(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const [isDataLoaded, setIsDataLoaded] = useState<boolean>(false);

  // Sync to Cloud Firestore & Server Storage helper
  const syncToFirestore = useCallback(
    async (payload: SiteData) => {
      setIsCloudSyncing(true);
      try {
        // 1. Save to Server Storage (Instant across all devices globally)
        fetch('/api/site-data', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }).catch((err) => console.warn('Server storage save notice:', err));

        // 2. Save to Cloud Firestore
        await syncAllToFirestore(payload);
        setLastSyncedAt(new Date());
        setIsFirebaseConnected(true);
      } catch (error) {
        console.warn('Firestore write notice (local and server state preserved):', error);
      } finally {
        setIsCloudSyncing(false);
      }
    },
    []
  );

  // Explicit Full Cloud Sync to all Firestore collections
  const pushAllToCloudFirestore = useCallback(async () => {
    setIsCloudSyncing(true);
    try {
      // 1. Sync to server API
      fetch('/api/site-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }).catch((err) => console.warn('Server storage save notice:', err));

      // 2. Sync to Firestore
      const result = await syncAllToFirestore(data);
      setLastSyncedAt(new Date());
      setIsFirebaseConnected(true);
      return result;
    } catch (error) {
      console.error('Explicit full sync error:', error);
      throw error;
    } finally {
      setIsCloudSyncing(false);
    }
  }, [data]);

  // Initial load: Fetch server-side site-data instantly for all devices
  useEffect(() => {
    let isMounted = true;
    fetch('/api/site-data')
      .then((res) => res.json())
      .then((res) => {
        if (isMounted && res.success && res.data) {
          setData((prev) => {
            const merged = {
              ...INITIAL_SITE_DATA,
              ...prev,
              ...res.data,
              profile: {
                ...INITIAL_SITE_DATA.profile,
                ...(prev.profile || {}),
                ...(res.data.profile || {}),
              },
              contact: {
                ...INITIAL_SITE_DATA.contact,
                ...(prev.contact || {}),
                ...(res.data.contact || {}),
              },
            };
            try {
              localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(merged));
            } catch (e) {
              // ignore
            }
            return merged;
          });
        }
      })
      .catch((err) => console.warn('Server API fetch notice:', err))
      .finally(() => {
        if (isMounted) {
          setIsDataLoaded(true);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // 1. Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // 2. Real-time sync & auto-seeding with Firestore
  useEffect(() => {
    const docRef = doc(db, 'site_settings', 'osama_azab_portfolio');
    
    // Auto seed on boot if empty
    autoSeedFirestoreIfEmpty(data);

    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        setIsFirebaseConnected(true);
        if (docSnap.exists()) {
          const remoteData = docSnap.data() as Partial<SiteData>;
          setData((prev) => {
            const merged: SiteData = {
              ...INITIAL_SITE_DATA,
              ...prev,
              ...remoteData,
              profile: {
                ...INITIAL_SITE_DATA.profile,
                ...(prev.profile || {}),
                ...(remoteData.profile || {}),
              },
              contact: {
                ...INITIAL_SITE_DATA.contact,
                ...(prev.contact || {}),
                ...(remoteData.contact || {}),
              },
            };
            try {
              localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(merged));
            } catch (e) {
              console.error('Failed to cache to localStorage', e);
            }
            return merged;
          });
          setLastSyncedAt(new Date());
        } else {
          // If document does not exist yet, trigger seeding immediately
          syncAllToFirestore(data).catch((err) =>
            console.warn('Initial seeding note:', err)
          );
        }
      },
      (error) => {
        // Safe fallback if permission denied or offline
        console.warn('Firestore real-time listener notice:', error.message);
        setIsFirebaseConnected(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [data]);

  // Auth actions
  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Google Sign-in failed:', error);
      handleFirestoreError(error, OperationType.GET, 'auth/google');
    }
  };

  const logoutFirebase = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Sign-out error:', error);
    }
  };

  // State mutation actions
  const updateProfile = (profile: Partial<PlayerProfile>) => {
    setData((prev) => {
      const next = { ...prev, profile: { ...prev.profile, ...profile } };
      syncToFirestore(next);
      return next;
    });
  };

  const updateHeroStats = (stats: HeroStat[]) => {
    setData((prev) => {
      const next = { ...prev, heroStats: stats };
      syncToFirestore(next);
      return next;
    });
  };

  const updateAbout = (headline: string, texts: string[]) => {
    setData((prev) => {
      const next = { ...prev, aboutHeadline: headline, aboutText: texts };
      syncToFirestore(next);
      return next;
    });
  };

  const updateAboutCutoutImage = (url: string) => {
    setData((prev) => {
      const next = { ...prev, aboutCutoutImage: url };
      syncToFirestore(next);
      return next;
    });
  };

  const updateYoutubeCover = (url: string) => {
    setData((prev) => {
      const next = { ...prev, youtubeCover: url };
      syncToFirestore(next);
      return next;
    });
  };

  const addClub = (club: Omit<CareerClub, 'id'>) => {
    const newClub: CareerClub = { ...club, id: `club-${Date.now()}` };
    setData((prev) => {
      const next = { ...prev, careerClubs: [newClub, ...prev.careerClubs] };
      syncToFirestore(next);
      return next;
    });
  };

  const updateClub = (id: string, club: Partial<CareerClub>) => {
    setData((prev) => {
      const next = {
        ...prev,
        careerClubs: prev.careerClubs.map((c) => (c.id === id ? { ...c, ...club } : c)),
      };
      syncToFirestore(next);
      return next;
    });
  };

  const deleteClub = (id: string) => {
    setData((prev) => {
      const next = {
        ...prev,
        careerClubs: prev.careerClubs.filter((c) => c.id !== id),
      };
      syncToFirestore(next);
      return next;
    });
  };

  const updateLegacyStats = (stats: LegacyMilestone[]) => {
    setData((prev) => {
      const next = { ...prev, legacyStats: stats };
      syncToFirestore(next);
      return next;
    });
  };

  const updateService = (id: string, service: Partial<AgentService>) => {
    setData((prev) => {
      const next = {
        ...prev,
        services: prev.services.map((s) => (s.id === id ? { ...s, ...service } : s)),
      };
      syncToFirestore(next);
      return next;
    });
  };

  const addTransfer = (transfer: Omit<TransferDeal, 'id'>) => {
    const newTransfer: TransferDeal = { ...transfer, id: `transfer-${Date.now()}` };
    setData((prev) => {
      const next = { ...prev, transfers: [newTransfer, ...prev.transfers] };
      syncToFirestore(next);
      return next;
    });
  };

  const updateTransfer = (id: string, transfer: Partial<TransferDeal>) => {
    setData((prev) => {
      const next = {
        ...prev,
        transfers: prev.transfers.map((t) => (t.id === id ? { ...t, ...transfer } : t)),
      };
      syncToFirestore(next);
      return next;
    });
  };

  const deleteTransfer = (id: string) => {
    setData((prev) => {
      const next = {
        ...prev,
        transfers: prev.transfers.filter((t) => t.id !== id),
      };
      syncToFirestore(next);
      return next;
    });
  };

  const addPlayer = (player: Omit<RepresentedPlayer, 'id'>) => {
    const newPlayer: RepresentedPlayer = { ...player, id: `player-${Date.now()}` };
    setData((prev) => {
      const next = { ...prev, players: [newPlayer, ...prev.players] };
      syncToFirestore(next);
      return next;
    });
  };

  const updatePlayer = (id: string, player: Partial<RepresentedPlayer>) => {
    setData((prev) => {
      const next = {
        ...prev,
        players: prev.players.map((p) => (p.id === id ? { ...p, ...player } : p)),
      };
      syncToFirestore(next);
      return next;
    });
  };

  const deletePlayer = (id: string) => {
    setData((prev) => {
      const next = {
        ...prev,
        players: prev.players.filter((p) => p.id !== id),
      };
      syncToFirestore(next);
      return next;
    });
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    const newItem: GalleryItem = { ...item, id: `gal-${Date.now()}` };
    setData((prev) => {
      const next = { ...prev, gallery: [newItem, ...prev.gallery] };
      syncToFirestore(next);
      return next;
    });
  };

  const updateGalleryItem = (id: string, item: Partial<GalleryItem>) => {
    setData((prev) => {
      const next = {
        ...prev,
        gallery: prev.gallery.map((g) => (g.id === id ? { ...g, ...item } : g)),
      };
      syncToFirestore(next);
      return next;
    });
  };

  const deleteGalleryItem = (id: string) => {
    setData((prev) => {
      const next = {
        ...prev,
        gallery: prev.gallery.filter((g) => g.id !== id),
      };
      syncToFirestore(next);
      return next;
    });
  };

  const reorderGallery = (items: GalleryItem[]) => {
    setData((prev) => {
      const next = { ...prev, gallery: items };
      syncToFirestore(next);
      return next;
    });
  };

  const updateContact = (contact: Partial<ContactInfo>) => {
    setData((prev) => {
      const next = {
        ...prev,
        contact: { ...prev.contact, ...contact },
      };
      syncToFirestore(next);
      return next;
    });
  };

  const updateSocial = (social: Partial<ContactInfo>) => {
    updateContact(social);
  };

  const setFullData = (newData: SiteData) => {
    setData(newData);
    syncToFirestore(newData);
  };

  const resetToDefaults = () => {
    setData(INITIAL_SITE_DATA);
    syncToFirestore(INITIAL_SITE_DATA);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  const resetToDefault = resetToDefaults;

  const exportDataJSON = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(data, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', 'osama-azab-portfolio-data.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importDataJSON = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (parsed.profile && (parsed.careerClubs || parsed.transfers)) {
        setFullData(parsed);
        return true;
      }
    } catch (e) {
      console.error('Invalid JSON file', e);
    }
    return false;
  };

  return (
    <CMSContext.Provider
      value={{
        data,
        isAdminOpen,
        setIsAdminOpen,
        isDataLoaded,
        currentUser,
        isFirebaseConnected,
        isCloudSyncing,
        lastSyncedAt,
        loginWithGoogle,
        logoutFirebase,
        updateProfile,
        updateHeroStats,
        updateAbout,
        updateAboutCutoutImage,
        updateYoutubeCover,
        addClub,
        updateClub,
        deleteClub,
        updateLegacyStats,
        updateService,
        addTransfer,
        updateTransfer,
        deleteTransfer,
        addPlayer,
        updatePlayer,
        deletePlayer,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        reorderGallery,
        updateContact,
        updateSocial,
        setFullData,
        resetToDefaults,
        resetToDefault,
        exportDataJSON,
        importDataJSON,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error('useCMS must be used within a CMSProvider');
  }
  return context;
};
