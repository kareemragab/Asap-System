import { create } from 'zustand';
import type { AuthState } from './types';
import type { User } from '../types';

const initialState = {
  user: null,
  isAuthenticated: false,
};

export const useAuthStore = create<AuthState>(set => ({
  ...initialState,
  setUser: (user: User | null) => set({ user }),
  setAuthenticated: (authenticated: boolean) =>
    set({ isAuthenticated: authenticated }),

  login: (user: User) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
  reset: () => set(initialState),
}));
