import { create } from 'zustand';
import { DEFAULT_LANGUAGE } from '../utils/constants';
import { isRTLLanguage } from '../utils/rtl';
import type { AppState } from './types';

const initialState = {
  language: DEFAULT_LANGUAGE,
  isRTL: false,
  isInitialized: false,
};

export const useAppStore = create<AppState>(set => ({
  ...initialState,
  setLanguage: (language: string) => {
    const rtl = isRTLLanguage(language);
    set({ language, isRTL: rtl });
  },
  setRTL: (isRTL: boolean) => set({ isRTL }),
  setInitialized: (initialized: boolean) => set({ isInitialized: initialized }),
  reset: () => set(initialState),
}));
