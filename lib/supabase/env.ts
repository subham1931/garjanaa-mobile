import { SUPABASE_ANON_KEY, SUPABASE_URL } from '@/constants/config';

export function getSupabaseEnv() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error(
      'Missing Supabase env vars. Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY to .env'
    );
  }

  return { url: SUPABASE_URL, key: SUPABASE_ANON_KEY };
}
