import { create } from 'zustand';

interface ComposeState {
  isOpen: boolean;
  openCompose: () => void;
  closeCompose: () => void;
}

export const useComposeStore = create<ComposeState>((set) => ({
  isOpen: false,
  openCompose: () => set({ isOpen: true }),
  closeCompose: () => set({ isOpen: false }),
}));
