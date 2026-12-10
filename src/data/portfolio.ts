export const STUDIO_LOGO_SRC = '/assets/aistudio/photo_2026-12-10_17-01-43_910d97a0.jpg';
export const OFFICIAL_TIKTOK_URL = 'https://www.tiktok.com/@anaconda.studio';
export const OFFICIAL_TIKTOK_HANDLE = '@anaconda.studio';

export const VERIFIED_CHANNELS: {
  instagramUrl: string | null;
  email: string | null;
  whatsappUrl: string | null;
} = {
  instagramUrl: null,
  email: null,
  whatsappUrl: null,
};

export const HERO_VIDEO_SRC = '/assets/aistudio/video_2026-12-10_21-44-13_1af4bd19.mp4';

export const STUDIO_MEDIA = {
  cobraHero: '/src/assets/images/cobra_hero_3d_1796930651108.jpg',
  cobraCoil: '/src/assets/images/cobra_coil_editorial_1796930651998.jpg',
  cobraGlide: '/src/assets/images/cobra_silhouette_dark_1796930652485.jpg',
  obsidianMonolith: '/src/assets/images/craft_visual_design_1796930202488.jpg',
} as const;

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Branding & Visual Identity',
  'Graphic Design',
  'Video Editing',
  'Creative Projects',
] as const;

export type PortfolioFilter = (typeof PORTFOLIO_CATEGORIES)[number];
export type PortfolioCategory = Exclude<PortfolioFilter, 'All'> | 'Motion Graphics' | 'Promotional Content';

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  category: PortfolioCategory;
  tiktokUrl: string;
  thumbnailUrl: string;
  isVideo: boolean;
  width: number;
  height: number;
  aspectRatio: '16:9' | '9:16' | '1:1';
}

export interface TikTokProfileData {
  uniqueId: string;
  nickname: string;
  signature: string;
  profileUrl: string;
  followerCount: number | null;
  heartCount: number | null;
  videoCount: number | null;
  source: 'live' | 'verified-snapshot';
  fetchedAt: string;
}

export const VERIFIED_PROFILE_FALLBACK: TikTokProfileData = {
  uniqueId: 'anaconda.studio',
  nickname: 'Anaconda Studio',
  signature: 'BIG UPDATE! NEW ANACONDA!\n\nANACONDA STUDIO.\n2027',
  profileUrl: OFFICIAL_TIKTOK_URL,
  followerCount: 117200,
  heartCount: 1100000,
  videoCount: 1273,
  source: 'verified-snapshot',
  fetchedAt: '2026-12-10T00:00:00.000Z',
};

export const SERVICES_LIST = [
  {
    index: '01',
    title: 'Video Editing',
    description: 'Visual rhythm, precision pacing, and polished final cuts.',
  },
  {
    index: '02',
    title: 'Graphic Design',
    description: 'Sharp compositions and distinctive visual communication.',
  },
  {
    index: '03',
    title: 'Visual Content',
    description: 'High-impact digital visuals built to command attention.',
  },
  {
    index: '04',
    title: 'Creative Production',
    description: 'Concepts executed with clarity from direction to release.',
  },
] as const;

export const STUDIO_PILLARS = [
  {
    title: 'Experience',
    description: 'Established creative standards across every release.',
  },
  {
    title: 'Precision',
    description: 'Every detail calibrated from concept to final frame.',
  },
  {
    title: 'Communication',
    description: 'Direct, responsive collaboration with zero friction.',
  },
] as const;

export interface OfficialPartner {
  id: string;
  index: string;
  name: string;
  logoSrc: string;
  surfaceTone: 'dark' | 'light';
}

export const OFFICIAL_PARTNERS: OfficialPartner[] = [
  {
    id: 'oraymos-studio',
    index: '01',
    name: 'ORAYMOS STUDIO',
    logoSrc: '/assets/aistudio/file_00000000b418722faa8ca42f5c185987__2__4f6d1239.png',
    surfaceTone: 'dark',
  },
  {
    id: 'oxeanic',
    index: '02',
    name: 'OXEANIC',
    logoSrc: '/assets/aistudio/photo_2026-12-10_21-57-03_25d0625d.jpg',
    surfaceTone: 'dark',
  },
  {
    id: 'universal-creative-vision',
    index: '03',
    name: 'UNIVERSAL CREATIVE VISION',
    logoSrc: '/assets/aistudio/photo_2026-12-10_21-56-58_60937a9e.jpg',
    surfaceTone: 'dark',
  },
  {
    id: 'phantom-galaxy-studio',
    index: '04',
    name: 'PHANTOM GALAXY STUDIO',
    logoSrc: '/assets/aistudio/photo_2026-12-10_21-57-00_2fc4426f.jpg',
    surfaceTone: 'dark',
  },
  {
    id: 'rovix',
    index: '05',
    name: 'ROVIX',
    logoSrc: '/assets/aistudio/__________________90__fecbb212.png',
    surfaceTone: 'light',
  },
];

export function extractTikTokVideoId(url: string): string | undefined {
  const match = url.match(/\/video\/(\d+)/i);
  return match?.[1];
}

export function formatCompactCount(count: number | null): string {
  if (count === null || Number.isNaN(count)) {
    return '—';
  }
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return count.toLocaleString('en-US');
}
