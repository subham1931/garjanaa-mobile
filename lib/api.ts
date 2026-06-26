import axios from 'axios';
import { API_BASE_URL } from '@/constants/config';
import { supabase } from '@/lib/supabase/client';
import type {
  Community,
  Conversation,
  FeedTab,
  NotificationItem,
  PostWithMeta,
  UserProfile,
} from '@/types';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(async (config) => {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`;
  }

  return config;
});

// ── Feed & posts ──────────────────────────────────────────────

export async function fetchFeed(
  tab: FeedTab = 'for-you',
  language = 'all'
): Promise<PostWithMeta[]> {
  const { data } = await api.get<{ posts: PostWithMeta[] }>('/api/posts', {
    params: { tab, language },
  });
  return data.posts ?? [];
}

export async function createPost(content: string, mediaUrls?: string[]) {
  const { data } = await api.post<PostWithMeta>('/api/posts', {
    content,
    mediaUrls,
  });
  return data;
}

export async function toggleLike(postId: string) {
  const { data } = await api.post<{ liked: boolean; likeCount: number }>(
    `/api/posts/${postId}/like`
  );
  return data;
}

export async function toggleRepost(postId: string) {
  const { data } = await api.post<{ reposted: boolean; repostCount: number }>(
    `/api/posts/${postId}/repost`
  );
  return data;
}

export async function toggleBookmark(postId: string) {
  const { data } = await api.post<{ bookmarked: boolean }>(
    `/api/posts/${postId}/bookmark`
  );
  return data;
}

// ── Users & profile ─────────────────────────────────────────

export async function fetchProfile(username: string) {
  const { data } = await api.get<{ user: UserProfile; posts: PostWithMeta[] }>(
    `/api/users/${encodeURIComponent(username)}`
  );
  return data;
}

export async function updateProfile(
  username: string,
  updates: Partial<Pick<UserProfile, 'name' | 'bio' | 'location' | 'website' | 'avatarUrl' | 'bannerUrl' | 'language'>>
) {
  const { data } = await api.patch<UserProfile>(
    `/api/users/${encodeURIComponent(username)}`,
    updates
  );
  return data;
}

export async function toggleFollow(username: string) {
  const { data } = await api.post<{ following: boolean; followerCount: number }>(
    `/api/users/${encodeURIComponent(username)}/follow`
  );
  return data;
}

export async function fetchUserSuggestions() {
  const { data } = await api.get<{ users: PostWithMeta['author'][] }>(
    '/api/users/suggestions'
  );
  return data.users ?? [];
}

// ── Notifications ───────────────────────────────────────────

export async function fetchNotifications() {
  const { data } = await api.get<{
    notifications: NotificationItem[];
    unreadCount: number;
  }>('/api/notifications');
  return data;
}

export async function markNotificationsRead(options: { id?: string; markAll?: boolean }) {
  await api.patch('/api/notifications', options);
}

// ── Messages ────────────────────────────────────────────────

export async function fetchConversations() {
  const { data } = await api.get<{
    conversations: Conversation[];
    unreadCount: number;
  }>('/api/messages');
  return data;
}

export async function fetchMessageThread(username: string) {
  const { data } = await api.get(`/api/messages/${encodeURIComponent(username)}`);
  return data;
}

export async function sendMessage(username: string, content: string) {
  const { data } = await api.post(`/api/messages/${encodeURIComponent(username)}`, {
    content,
  });
  return data;
}

// ── Communities ─────────────────────────────────────────────

export async function fetchCommunities() {
  const { data } = await api.get<{ communities: Community[] }>('/api/communities');
  return data.communities ?? [];
}

export async function toggleCommunityJoin(slug: string) {
  const { data } = await api.post<{ joined: boolean }>('/api/communities', { slug });
  return data;
}

// ── Search & explore ────────────────────────────────────────

export async function searchGarjanaa(query: string) {
  const { data } = await api.get<{
    users: UserProfile[];
    posts: PostWithMeta[];
    hashtags: { name: string; count: number }[];
  }>('/api/search', { params: { q: query } });
  return data;
}

export async function fetchSheharRadar(city?: string) {
  const { data } = await api.get('/api/shehar-radar', { params: city ? { city } : {} });
  return data;
}
