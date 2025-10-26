import { I18nManager } from 'react-native';
import { LANGUAGES } from './constants';

export const isRTLLanguage = (language: string): boolean => {
  const rtlLanguages = [LANGUAGES.ARABIC, 'he', 'fa', 'ur'];
  return rtlLanguages.includes(language);
};

export const getCurrentRTL = (): boolean => {
  return I18nManager.isRTL;
};

export const setRTL = (isRTL: boolean): void => {
  I18nManager.forceRTL(isRTL);
};

export const allowRTL = (): void => {
  I18nManager.allowRTL(true);
};

export const getFlexDirection = (isRTL: boolean): 'flex-start' | 'flex-end' => {
  return isRTL ? 'flex-end' : 'flex-start';
};

export const getTextAlign = (isRTL: boolean): 'left' | 'right' => {
  return isRTL ? 'right' : 'left';
};

export const flipValue = (value: number, isRTL: boolean): number => {
  return isRTL ? -value : value;
};

export const getIconRotation = (isRTL: boolean): number => {
  return isRTL ? 180 : 0;
};

export const getWritingDirection = (isRTL: boolean): 'ltr' | 'rtl' => {
  return isRTL ? 'rtl' : 'ltr';
};

export const getRowDirection = (isRTL: boolean): 'row' | 'row-reverse' => {
  return isRTL ? 'row-reverse' : 'row';
};
