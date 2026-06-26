import { formatDistanceToNow } from 'date-fns';
import type { PostWithMeta } from '@/types';

export function formatPostDate(date: string | Date): string {
  if (date instanceof Date) {
    if (Number.isNaN(date.getTime())) return '';
    return formatDistanceToNow(date, { addSuffix: true });
  }

  if (!date) return '';

  // ISO timestamps from raw DB rows
  if (date.includes('T')) {
    const parsed = new Date(date);
    if (!Number.isNaN(parsed.getTime())) {
      return formatDistanceToNow(parsed, { addSuffix: true });
    }
  }

  // Already human-readable from the web API (e.g. "about 2 hours ago")
  return date;
}

export function extractHashtags(content: string): string[] {
  const matches = content.match(/#[\w\u0900-\u097F\u0B80-\u0BFF\u0C00-\u0C7F]+/g);
  return matches ? Array.from(new Set(matches.map((t) => t.slice(1).toLowerCase()))) : [];
}

export function detectLanguage(content: string): string {
  if (/[\u0900-\u097F]/.test(content)) return 'hi';
  if (/[\u0B80-\u0BFF]/.test(content)) return 'ta';
  if (/[\u0C00-\u0C7F]/.test(content)) return 'te';
  if (/[\u0980-\u09FF]/.test(content)) return 'bn';
  if (/[\u0A80-\u0AFF]/.test(content)) return 'gu';
  if (/[\u0C80-\u0CFF]/.test(content)) return 'kn';
  if (/[\u0D00-\u0D7F]/.test(content)) return 'ml';
  if (/[\u0A00-\u0A7F]/.test(content)) return 'pa';
  if (/[\u0B00-\u0B7F]/.test(content)) return 'or';
  return 'en';
}

export function calculateGarjanScore(stats: {
  posts: number;
  likesReceived: number;
  followers: number;
}): number {
  const score = Math.min(
    1000,
    stats.posts * 5 + stats.likesReceived * 2 + stats.followers * 3
  );
  return Math.round(score);
}

export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

export const MOCK_POSTS: PostWithMeta[] = [
  {
    id: '1',
    content:
      "भारत की आवाज़ गर्ज रही है! 🇮🇳 Garjanaa is live — Bharat ki awaaz, India's roar. #Garjanaa #JaiHind",
    author: {
      id: 'u1',
      name: 'Priya Sharma',
      username: 'priya_sh',
      isVerified: true,
      avatarUrl: null,
    },
    likes: 1240,
    reposts: 312,
    replies: 89,
    views: 15400,
    createdAt: '2h',
    language: 'hi',
    mediaUrls: [],
    isLiked: false,
    isReposted: false,
    isBookmarked: false,
  },
  {
    id: '2',
    content:
      'What a match! 🇮🇳 beats Australia in the final over. Cricket Buzz is on fire today! 🏏 #CricketBuzz #INDvsAUS',
    author: {
      id: 'u2',
      name: 'Arjun Patel',
      username: 'arjun_cricket',
      isVerified: false,
      avatarUrl: null,
    },
    likes: 8900,
    reposts: 2100,
    replies: 456,
    views: 98000,
    createdAt: '4h',
    language: 'en',
    mediaUrls: [],
    isLiked: true,
    isReposted: false,
    isBookmarked: false,
  },
  {
    id: '3',
    content:
      'Startup India is booming! Just raised Series A for our ed-tech platform. Proud to build from Bengaluru. 💼🚀 #StartupIndia',
    author: {
      id: 'u3',
      name: 'Kavya Reddy',
      username: 'kavya_builds',
      isVerified: true,
      avatarUrl: null,
    },
    likes: 567,
    reposts: 123,
    replies: 45,
    views: 12000,
    createdAt: '6h',
    language: 'en',
    mediaUrls: [],
    isLiked: false,
    isReposted: true,
    isBookmarked: true,
  },
  {
    id: '4',
    content:
      'இன்று சென்னையில் அருமையான மழை! ☔ Shehar Samachar from Chennai. #ChennaiRains',
    author: {
      id: 'u4',
      name: 'Meera Iyer',
      username: 'meera_chennai',
      isVerified: false,
      avatarUrl: null,
    },
    likes: 234,
    reposts: 56,
    replies: 23,
    views: 4500,
    createdAt: '8h',
    language: 'ta',
    mediaUrls: [],
    isLiked: false,
    isReposted: false,
    isBookmarked: false,
  },
];
