import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';
import {
  sessionToAuthUser,
  signInWithEdge,
  signOut as supabaseSignOut,
  signUpWithEdge,
} from '@/lib/supabaseAuth';
import type { AuthUser } from '@/types';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  initialized: boolean;
  setUser: (user: AuthUser | null) => void;
  initialize: () => Promise<void>;
  signIn: (identifier: string, password: string) => Promise<void>;
  signUp: (input: {
    name: string;
    username: string;
    email: string;
    password: string;
  }) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  initialized: false,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  initialize: async () => {
    if (get().initialized) return;

    set({ isLoading: true });

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user) {
        const user = await sessionToAuthUser(session.user.id, session.user.email);
        set({ user, isAuthenticated: true });
      }

      supabase.auth.onAuthStateChange(async (_event, session) => {
        if (session?.user) {
          const user = await sessionToAuthUser(session.user.id, session.user.email);
          set({ user, isAuthenticated: true, isLoading: false });
        } else {
          set({ user: null, isAuthenticated: false, isLoading: false });
        }
      });
    } finally {
      set({ isLoading: false, initialized: true });
    }
  },

  signIn: async (identifier, password) => {
    const user = await signInWithEdge(identifier, password);
    set({ user, isAuthenticated: true });
  },

  signUp: async (input) => {
    const user = await signUpWithEdge(input);
    set({ user, isAuthenticated: true });
  },

  signOut: async () => {
    await supabaseSignOut();
    set({ user: null, isAuthenticated: false });
  },
}));
