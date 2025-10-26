import type { User } from '../types';
export interface AppState {
  language: string;
  isRTL: boolean;
  isInitialized: boolean;
  setLanguage: (language: string) => void;
  setRTL: (isRTL: boolean) => void;
  setInitialized: (initialized: boolean) => void;
  reset: () => void;
}


export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  setAuthenticated: (authenticated: boolean) => void;
  login: (user: User) => void;
  logout: () => void;
  reset: () => void;
}
