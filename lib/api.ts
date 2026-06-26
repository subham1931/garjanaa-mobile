import axios from 'axios';
import { API_BASE_URL } from '@/constants/config';
import type { PostWithMeta } from '@/types';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

export async function fetchFeed(tab: string = 'for-you'): Promise<PostWithMeta[]> {
  try {
    const { data } = await api.get<{ posts: PostWithMeta[] }>('/api/posts', {
      params: { tab },
    });
    return data.posts ?? [];
  } catch {
    return [];
  }
}

export async function loginWithCredentials(
  identifier: string,
  password: string
): Promise<{ ok: boolean; error?: string }> {
  try {
    await api.post('/api/auth/callback/credentials', {
      email: identifier,
      password,
      redirect: false,
    });
    return { ok: true };
  } catch {
    return { ok: false, error: 'CredentialsSignin' };
  }
}

export async function registerUser(payload: {
  name: string;
  username: string;
  email: string;
  password: string;
}): Promise<{ ok: boolean; error?: string }> {
  try {
    await api.post('/api/register', payload);
    return { ok: true };
  } catch {
    return { ok: false, error: 'Registration failed' };
  }
}
