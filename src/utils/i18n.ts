import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LANGUAGES, DEFAULT_LANGUAGE, STORAGE_KEYS } from './constants';

import en from '../locales/en.json';
import ar from '../locales/ar.json';

const getStoredLanguage = async (): Promise<string> => {
  try {
    const storedLanguage = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);
    return storedLanguage || DEFAULT_LANGUAGE;
  } catch (error) {
    console.error('Error reading stored language:', error);
    return DEFAULT_LANGUAGE;
  }
};

export const initializeI18n = async (): Promise<void> => {
  const savedLanguage = await getStoredLanguage();

  await i18n
    .use(initReactI18next)
    .init({
      resources: {
        [LANGUAGES.ENGLISH]: { translation: en },
        [LANGUAGES.ARABIC]: { translation: ar },
      },
      lng: savedLanguage,
      fallbackLng: DEFAULT_LANGUAGE,
      interpolation: {
        escapeValue: false,
      },
      compatibilityJSON: 'v3',
      react: {
        useSuspense: false,
      },
    });
};

export const changeLanguage = async (language: string): Promise<void> => {
  try {
    await i18n.changeLanguage(language);
    await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
  } catch (error) {
    console.error('Error changing language:', error);
    throw error;
  }
};

export const getCurrentLanguage = (): string => {
  return i18n.language || DEFAULT_LANGUAGE;
};

export const isCurrentLanguageRTL = (): boolean => {
  const currentLang = getCurrentLanguage();
  return currentLang === LANGUAGES.ARABIC;
};

export default i18n;
