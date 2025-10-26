import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../store';
import { changeLanguage as changeI18nLanguage } from '../utils/i18n';
import { setRTL as setNativeRTL, isRTLLanguage } from '../utils/rtl';

interface UseLanguageReturn {
  language: string;
  isRTL: boolean;
  changeLanguage: (newLanguage: string) => Promise<void>;
  t: (key: string) => string;
}

export const useLanguage = (): UseLanguageReturn => {
  const language = useAppStore(state => state.language);
  const isRTL = useAppStore(state => state.isRTL);
  const setStoreLanguage = useAppStore(state => state.setLanguage);
  const setStoreRTL = useAppStore(state => state.setRTL);
  const { t } = useTranslation();

  const changeLanguage = useCallback(
    async (newLanguage: string) => {
      try {
        await changeI18nLanguage(newLanguage);
        const newIsRTL = isRTLLanguage(newLanguage);
        setNativeRTL(newIsRTL);
        setStoreLanguage(newLanguage);
        setStoreRTL(newIsRTL);
      } catch (error) {
        console.error('Error changing language:', error);
        throw error;
      }
    },
    [setStoreLanguage, setStoreRTL],
  );

  return {
    language,
    isRTL,
    changeLanguage,
    t,
  };
};
