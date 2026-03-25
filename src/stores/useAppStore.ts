import { create } from 'zustand';

interface AppState {
  locale: 'pt' | 'en';
  setLocale: (locale: 'pt' | 'en') => void;
  user: null | { id: string; name: string; email: string; role: string };
  setUser: (user: AppState['user']) => void;
  isAuthenticated: boolean;
}

export const useAppStore = create<AppState>((set) => ({
  locale: 'pt',
  setLocale: (locale) => set({ locale }),
  user: null,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  isAuthenticated: false,
}));
