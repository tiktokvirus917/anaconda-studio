import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const TIKTOK_PROFILE_URL = 'https://www.tiktok.com/@anaconda.studio';
const TIKTOK_EMBED_URL = 'https://www.tiktok.com/embed/@anaconda.studio';

interface TikTokProfileSnapshot {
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

type PortfolioCategory =
  | 'Video Editing'
  | 'Motion Graphics'
  | 'Graphic Design'
  | 'Branding & Visual Identity'
  | 'Promotional Content'
  | 'Creative Projects';

interface RawEmbedVideo {
  id: string;
  desc?: string;
  width?: number;
  height?: number;
  coverUrl?: string;
  originCoverUrl?: string;
  playAddr?: string;
}

export interface TikTokWorkResponse {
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

const VERIFIED_PROFILE_SNAPSHOT: TikTokProfileSnapshot = {
  uniqueId: 'anaconda.studio',
  nickname: 'Anaconda Studio',
  signature: 'BIG UPDATE! NEW ANACONDA!\n\nANACONDA STUDIO.\n2027',
  profileUrl: TIKTOK_PROFILE_URL,
  followerCount: 117200,
  heartCount: 1100000,
  videoCount: 1273,
  source: 'verified-snapshot',
  fetchedAt: new Date().toISOString(),
};

let cachedFeed: {
  profile: TikTokProfileSnapshot;
  videos: TikTokWorkResponse[];
  coverMap: Map<string, string>;
  expiresAt: number;
} | null = null;

function classifyWork(desc: string, isVideo: boolean): PortfolioCategory {
  const lower = desc.toLowerCase();
  if (lower.includes('banner') || lower.includes('poster')) {
    return 'Graphic Design';
  }
  if (lower.includes('logo') || lower.includes('chapter') || lower.includes('new year')) {
    return 'Branding & Visual Identity';
  }
  if (isVideo) {
    return 'Video Editing';
  }
  return 'Creative Projects';
}

function formatCleanTitle(desc: string, id: string): string {
  const withoutTags = desc
    .replace(/#[\p{L}\p{N}_]+/gu, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (withoutTags.length >= 3) {
    return withoutTags;
  }

  const tags = desc.match(/#[\p{L}\p{N}_]+/gu);
  if (tags && tags.length > 0) {
    return tags
      .slice(0, 3)
      .map((t) => t.replace('#', '').toUpperCase())
      .join(' · ');
  }

  return `ANACONDA STUDIO · ${id.slice(-4)}`;
}

function detectAspectRatio(width: number, height: number): '16:9' | '9:16' | '1:1' {
  if (!width || !height) return '16:9';
  const ratio = width / height;
  if (ratio > 1.2) return '16:9';
  if (ratio < 0.85) return '9:16';
  return '1:1';
}

async function fetchTikTokFeed(): Promise<{
  profile: TikTokProfileSnapshot;
  videos: TikTokWorkResponse[];
  coverMap: Map<string, string>;
}> {
  if (cachedFeed && Date.now() < cachedFeed.expiresAt) {
    return cachedFeed;
  }

  const coverMap = new Map<string, string>();
  let profile = VERIFIED_PROFILE_SNAPSHOT;
  let videos: TikTokWorkResponse[] = [];

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);

    const [embedRes, profileRes] = await Promise.allSettled([
      fetch(TIKTOK_EMBED_URL, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
          'Accept-Language': 'en-US,en;q=0.9',
        },
        signal: controller.signal,
      }),
      fetch(TIKTOK_PROFILE_URL, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
          'Accept-Language': 'en-US,en;q=0.9',
        },
        signal: controller.signal,
      }),
    ]);

    clearTimeout(timeout);

    if (profileRes.status === 'fulfilled' && profileRes.value.ok) {
      const html = await profileRes.value.text();
      const match = html.match(
        /<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/
      );
      if (match?.[1]) {
        const json = JSON.parse(match[1]);
        const detail = json?.['__DEFAULT_SCOPE__']?.['webapp.user-detail'];
        const user = detail?.userInfo?.user;
        const stats = detail?.userInfo?.stats;
        if (user?.uniqueId) {
          profile = {
            uniqueId: String(user.uniqueId),
            nickname: String(user.nickname || 'Anaconda Studio'),
            signature: String(user.signature || VERIFIED_PROFILE_SNAPSHOT.signature),
            profileUrl: TIKTOK_PROFILE_URL,
            followerCount:
              typeof stats?.followerCount === 'number'
                ? stats.followerCount
                : VERIFIED_PROFILE_SNAPSHOT.followerCount,
            heartCount:
              typeof stats?.heartCount === 'number'
                ? stats.heartCount
                : VERIFIED_PROFILE_SNAPSHOT.heartCount,
            videoCount:
              typeof stats?.videoCount === 'number'
                ? stats.videoCount
                : VERIFIED_PROFILE_SNAPSHOT.videoCount,
            source: 'live',
            fetchedAt: new Date().toISOString(),
          };
        }
      }
    }

    if (embedRes.status === 'fulfilled' && embedRes.value.ok) {
      const embedHtml = await embedRes.value.text();
      const stateMatch = embedHtml.match(
        /<script[^>]*id="__FRONTITY_CONNECT_STATE__"[^>]*>([\s\S]*?)<\/script>/
      );

      if (stateMatch?.[1]) {
        const state = JSON.parse(stateMatch[1]);
        const embedData = state?.source?.data?.['/embed/@anaconda.studio'];
        const embedUser = embedData?.userInfo;
        const rawList: RawEmbedVideo[] = Array.isArray(embedData?.videoList)
          ? embedData.videoList
          : [];

        if (embedUser?.uniqueId && profile.source !== 'live') {
          profile = {
            uniqueId: String(embedUser.uniqueId),
            nickname: String(embedUser.nickname || 'Anaconda Studio'),
            signature: String(embedUser.signature || VERIFIED_PROFILE_SNAPSHOT.signature),
            profileUrl: TIKTOK_PROFILE_URL,
            followerCount:
              typeof embedUser.followerCount === 'number'
                ? embedUser.followerCount
                : VERIFIED_PROFILE_SNAPSHOT.followerCount,
            heartCount:
              typeof embedUser.heartCount === 'number'
                ? embedUser.heartCount
                : VERIFIED_PROFILE_SNAPSHOT.heartCount,
            videoCount: VERIFIED_PROFILE_SNAPSHOT.videoCount,
            source: 'live',
            fetchedAt: new Date().toISOString(),
          };
        }

        videos = rawList
          .filter((item) => Boolean(item?.id))
          .map((item) => {
            const id = String(item.id);
            const desc = String(item.desc || '').trim();
            const isVideo = Boolean(item.playAddr);
            const width = Number(item.width || 0);
            const height = Number(item.height || 0);
            const rawCover = item.originCoverUrl || item.coverUrl || '';

            if (rawCover) {
              coverMap.set(id, rawCover);
            }

            return {
              id,
              title: formatCleanTitle(desc, id),
              description: desc,
              category: classifyWork(desc, isVideo),
              tiktokUrl: `${TIKTOK_PROFILE_URL}/video/${id}`,
              thumbnailUrl: rawCover ? `/api/tiktok/cover/${id}` : '',
              isVideo,
              width,
              height,
              aspectRatio: detectAspectRatio(width, height),
            };
          });
      }
    }
  } catch {
    // Retain safe fallback state if upstream TikTok request fails
  }

  cachedFeed = {
    profile,
    videos,
    coverMap,
    expiresAt: Date.now() + 1000 * 60 * 10,
  };

  return cachedFeed;
}

async function createServer() {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  app.get('/api/tiktok/profile', async (_req, res) => {
    const feed = await fetchTikTokFeed();
    res.json(feed.profile);
  });

  app.get('/api/tiktok/videos', async (_req, res) => {
    const feed = await fetchTikTokFeed();
    res.json({
      profile: feed.profile,
      videos: feed.videos,
    });
  });

  app.get('/api/tiktok/cover/:id', async (req, res) => {
    const id = req.params.id.replace(/[^0-9]/g, '');
    if (!id) {
      res.status(400).end();
      return;
    }

    const feed = await fetchTikTokFeed();
    const targetUrl = feed.coverMap.get(id);
    if (!targetUrl) {
      res.status(404).end();
      return;
    }

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);
      const imgRes = await fetch(targetUrl, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
          Referer: 'https://www.tiktok.com/',
        },
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!imgRes.ok) {
        res.status(502).end();
        return;
      }

      const contentType = imgRes.headers.get('content-type') || 'image/jpeg';
      const arrayBuffer = await imgRes.arrayBuffer();
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=1800');
      res.send(Buffer.from(arrayBuffer));
    } catch {
      res.status(502).end();
    }
  });

  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Anaconda Studio server running on port ${PORT}`);
  });
}

createServer();
