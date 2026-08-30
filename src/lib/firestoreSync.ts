import { doc, setDoc, getDoc, collection, writeBatch, getDocs } from 'firebase/firestore';
import { db } from './firebase';
import { SiteData } from '../types';
import { INITIAL_SITE_DATA } from '../data/defaultData';
import { CLOUDINARY_IMAGES } from './cloudinary';

export const ICONIC_GOALS_DATA = [
  {
    id: 'goal-1',
    videoId: 'KoZ3k1PmQyg',
    label: 'Goal #01',
    title: 'Precision Long-Range Strike',
    matchContext: 'Official League Match',
    minute: "34'",
    tag: 'LONG RANGE',
    posterUrl: CLOUDINARY_IMAGES.unifiedGoalPoster,
    videoUrl: 'https://www.youtube.com/watch?v=KoZ3k1PmQyg',
    sortOrder: 1,
    featured: true,
  },
  {
    id: 'goal-2',
    videoId: 'JK2tAZeE_jk',
    label: 'Goal #02',
    title: 'Clinical Tactical Finish',
    matchContext: 'Championship Showcase',
    minute: "68'",
    tag: 'TACTICAL FINISH',
    posterUrl: CLOUDINARY_IMAGES.unifiedGoalPoster,
    videoUrl: 'https://www.youtube.com/watch?v=JK2tAZeE_jk',
    sortOrder: 2,
    featured: true,
  },
  {
    id: 'goal-3',
    videoId: 't7s6Ywv4W40',
    label: 'Goal #03',
    title: 'Decisive Match-Winning Goal',
    matchContext: 'Premier Cup Clash',
    minute: "89'",
    tag: 'MATCH WINNER',
    posterUrl: CLOUDINARY_IMAGES.unifiedGoalPoster,
    videoUrl: 'https://www.youtube.com/watch?v=t7s6Ywv4W40',
    sortOrder: 3,
    featured: true,
  },
  {
    id: 'goal-4',
    videoId: '9va_8C_UZks',
    label: 'Goal #04',
    title: 'Spectacular Flank Overlap Strike',
    matchContext: 'League Classic',
    minute: "52'",
    tag: 'FLANK STRIKE',
    posterUrl: CLOUDINARY_IMAGES.unifiedGoalPoster,
    videoUrl: 'https://www.youtube.com/watch?v=9va_8C_UZks',
    sortOrder: 4,
    featured: true,
  },
  {
    id: 'goal-5',
    videoId: 'IIbvppjIh0Y',
    label: 'Goal #05',
    title: 'Commanding Set-Piece Header',
    matchContext: 'National Derby',
    minute: "41'",
    tag: 'SET PIECE',
    posterUrl: CLOUDINARY_IMAGES.unifiedGoalPoster,
    videoUrl: 'https://www.youtube.com/watch?v=IIbvppjIh0Y',
    sortOrder: 5,
    featured: true,
  },
  {
    id: 'goal-6',
    videoId: 'm5hmTAR4yzQ',
    label: 'Goal #06',
    title: 'Dynamic Box Infiltration Goal',
    matchContext: 'Egyptian Premier League',
    minute: "76'",
    tag: 'SOLO EFFORT',
    posterUrl: CLOUDINARY_IMAGES.unifiedGoalPoster,
    videoUrl: 'https://www.youtube.com/watch?v=m5hmTAR4yzQ',
    sortOrder: 6,
    featured: true,
  },
];

/**
 * Push all structured website data and sub-collections into Firebase Firestore.
 * This populates all collections so that they are immediately visible in the Firebase Console.
 */
export async function syncAllToFirestore(siteData: SiteData): Promise<{ success: boolean; count: number }> {
  try {
    let writeCount = 0;
    const batch = writeBatch(db);
    const timestamp = new Date().toISOString();

    // 1. Site Settings Document (Global Config)
    const siteSettingsRef = doc(db, 'site_settings', 'osama_azab_portfolio');
    batch.set(siteSettingsRef, {
      ...siteData,
      updatedAt: timestamp,
    });
    writeCount++;

    // 2. Profile Document
    const profileRef = doc(db, 'profile', 'main');
    batch.set(profileRef, {
      ...siteData.profile,
      heroStats: siteData.heroStats,
      aboutHeadline: siteData.aboutHeadline,
      aboutText: siteData.aboutText,
      aboutPillars: siteData.aboutPillars,
      contact: siteData.contact,
      updatedAt: timestamp,
    });
    writeCount++;

    // 3. Players Collection
    if (siteData.players && Array.isArray(siteData.players)) {
      for (const player of siteData.players) {
        const playerRef = doc(db, 'players', player.id);
        batch.set(playerRef, {
          ...player,
          updatedAt: timestamp,
        });
        writeCount++;
      }
    }

    // 4. Goals Collection
    for (const goal of ICONIC_GOALS_DATA) {
      const goalRef = doc(db, 'goals', goal.id);
      batch.set(goalRef, {
        ...goal,
        posterUrl: siteData.youtubeCover || goal.posterUrl,
        updatedAt: timestamp,
      });
      writeCount++;
    }

    // 5. Transfers Collection
    if (siteData.transfers && Array.isArray(siteData.transfers)) {
      for (const transfer of siteData.transfers) {
        const transferRef = doc(db, 'transfers', transfer.id);
        batch.set(transferRef, {
          ...transfer,
          updatedAt: timestamp,
        });
        writeCount++;
      }
    }

    // 6. Career Clubs Collection
    if (siteData.careerClubs && Array.isArray(siteData.careerClubs)) {
      for (const club of siteData.careerClubs) {
        const clubRef = doc(db, 'clubs', club.id);
        batch.set(clubRef, {
          ...club,
          updatedAt: timestamp,
        });
        writeCount++;
      }
    }

    // 7. Gallery Collection
    if (siteData.gallery && Array.isArray(siteData.gallery)) {
      for (const item of siteData.gallery) {
        const galleryRef = doc(db, 'gallery', item.id);
        batch.set(galleryRef, {
          ...item,
          updatedAt: timestamp,
        });
        writeCount++;
      }
    }

    // 8. Services Collection
    if (siteData.services && Array.isArray(siteData.services)) {
      for (const service of siteData.services) {
        const serviceRef = doc(db, 'services', service.id);
        batch.set(serviceRef, {
          ...service,
          updatedAt: timestamp,
        });
        writeCount++;
      }
    }

    // Commit all batched documents to Firestore
    await batch.commit();
    console.log(`Successfully synced ${writeCount} documents across Firestore collections.`);
    return { success: true, count: writeCount };
  } catch (error: any) {
    const isPermissionError = error?.code === 'permission-denied' || error?.message?.includes('permission');
    if (isPermissionError) {
      console.warn(
        'Firestore write notice: Permission denied. Please publish read/write rules in Firebase Console: match /{document=**} { allow read, write: if true; }'
      );
    } else {
      console.warn('Firestore sync note:', error);
    }
    return { success: false, count: 0 };
  }
}

/**
 * Initialize and auto-seed Firestore on first run if documents do not exist yet.
 */
export async function autoSeedFirestoreIfEmpty(currentData: SiteData): Promise<void> {
  try {
    const checkRef = doc(db, 'site_settings', 'osama_azab_portfolio');
    const snap = await getDoc(checkRef);
    if (!snap.exists()) {
      console.log('Firestore is empty. Initializing and seeding all website collections...');
      await syncAllToFirestore(currentData || INITIAL_SITE_DATA);
    }
  } catch (error) {
    console.warn('Auto-seed check note (will retry on user action):', error);
  }
}
