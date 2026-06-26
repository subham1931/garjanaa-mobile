import type { Session } from '@supabase/supabase-js';
import { getSupabaseEnv } from '@/lib/supabase/env';
import { supabase } from '@/lib/supabase/client';
import type { AuthUser } from '@/types';

type AuthAction = 'signup' | 'login';

interface AuthEdgeResponse {
  user?: AuthUser;
  session?: Session;
  error?: string;
}

async function callAuthEdge(
  action: AuthAction,
  payload: Record<string, string>
): Promise<AuthEdgeResponse> {
  const { url, key } = getSupabaseEnv();

  const res = await fetch(`${url}/functions/v1/auth`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
      apikey: key,
    },
    body: JSON.stringify({ action, ...payload }),
  });

  const data = (await res.json()) as AuthEdgeResponse;

  if (!res.ok) {
    throw new Error(data.error || 'Authentication failed');
  }

  return data;
}

async function applySession(session: Session) {
  const { error } = await supabase.auth.setSession({
    access_token: session.access_token,
    refresh_token: session.refresh_token,
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function signUpWithEdge(input: {
  name: string;
  username: string;
  email: string;
  password: string;
}): Promise<AuthUser> {
  const data = await callAuthEdge('signup', input);

  if (!data.session) {
    throw new Error('No session returned');
  }

  await applySession(data.session);
  return data.user!;
}

export async function signInWithEdge(
  identifier: string,
  password: string
): Promise<AuthUser> {
  const data = await callAuthEdge('login', { identifier, password });

  if (!data.session) {
    throw new Error('No session returned');
  }

  await applySession(data.session);
  return data.user!;
}

export async function signOut() {
  await supabase.auth.signOut();
}

export async function getProfileForUser(userId: string) {
  const { data } = await supabase
    .from('User')
    .select('username, name, avatarUrl, email')
    .eq('id', userId)
    .maybeSingle();

  return data;
}

export async function sessionToAuthUser(userId: string, email?: string | null): Promise<AuthUser> {
  const profile = await getProfileForUser(userId);

  return {
    id: userId,
    email: profile?.email ?? email ?? '',
    name: profile?.name ?? 'Garjanaa User',
    username: profile?.username ?? 'user',
    image: profile?.avatarUrl ?? null,
  };
}
