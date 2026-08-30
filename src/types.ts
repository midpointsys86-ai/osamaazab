export interface PlayerProfile {
  fullName: string;
  dob: string;
  placeOfBirth: string;
  nationality: string;
  height: string;
  primaryPosition: string;
  otherPositions: string;
  preferredFoot: string;
  title: string;
  role: string;
  location: string;
  heroHeadline1: string;
  heroHeadline2: string;
  heroSubheadline: string;
  heroImage: string;
}

export interface HeroStat {
  id: string;
  value: string;
  label: string;
  highlight?: boolean;
}

export interface CareerClub {
  id: string;
  clubName: string;
  shortName: string;
  position: string;
  period: string;
  league: string;
  appearances?: string;
  goals?: string;
  description: string;
  isCaptain?: boolean;
  highlightNote?: string;
}

export interface LegacyMilestone {
  id: string;
  number: string;
  label: string;
  subtext: string;
  highlight?: boolean;
}

export interface AgentService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export interface TransferDeal {
  id: string;
  playerName: string;
  playerImage?: string;
  position?: string;
  nationality?: string;
  fromClub?: string;
  fromClubLogo?: string;
  toClub: string;
  toClubLogo?: string;
  season?: string;
  contractDuration?: string;
  transferType: string;
  status: string;
  representationStatus?: string;
  transferFee?: string;
  date?: string;
  description?: string;
  featured?: boolean;
  sortOrder?: number;
}

export interface RepresentedPlayer {
  id: string;
  name: string;
  position: string;
  currentClub: string;
  nationality: string;
  status: string;
  age?: number;
  height?: string;
  imageUrl?: string;
  marketNote?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'ALL' | 'PLAYING DAYS' | 'MATCHDAY' | 'CAPTAINCY' | 'TRANSFERS' | 'MEETINGS' | 'PLAYERS' | 'EVENTS';
  imageUrl: string;
  year?: string;
  caption: string;
}

export interface ContactInfo {
  whatsapp: string;
  email: string;
  phone: string;
  location: string;
  instagram: string;
  tiktok: string;
  facebook: string;
  snapchat: string;
  linkedin: string;
  officeHours: string;
}

export interface SiteData {
  profile: PlayerProfile;
  heroStats: HeroStat[];
  aboutHeadline: string;
  aboutText: string[];
  aboutPillars: { title: string; description: string }[];
  aboutCutoutImage?: string;
  youtubeCover?: string;
  careerClubs: CareerClub[];
  legacyStats: LegacyMilestone[];
  transitionQuote: string;
  services: AgentService[];
  transfers: TransferDeal[];
  players: RepresentedPlayer[];
  gallery: GalleryItem[];
  brandQuote: {
    line1: string;
    line2: string;
    line3: string;
  };
  contact: ContactInfo;
  updatedAt?: string;
}

