import { Platform } from 'react-native';

export const FONTS = {
  REGULAR: Platform.select({
    ios: 'System',
    android: 'Roboto',
    default: 'System',
  }),

  MEDIUM: Platform.select({
    ios: 'System',
    android: 'Roboto-Medium',
    default: 'System',
  }),

  SEMI_BOLD: Platform.select({
    ios: 'System',
    android: 'Roboto-Medium',
    default: 'System',
  }),

  BOLD: Platform.select({
    ios: 'System',
    android: 'Roboto-Bold',
    default: 'System',
  }),

  LIGHT: Platform.select({
    ios: 'System',
    android: 'Roboto-Light',
    default: 'System',
  }),
} as const;

export const FONT_WEIGHTS = {
  LIGHT: '300' as const,
  REGULAR: '400' as const,
  MEDIUM: '500' as const,
  SEMI_BOLD: '600' as const,
  BOLD: '700' as const,
  EXTRA_BOLD: '800' as const,
} as const;

export type FontKey = keyof typeof FONTS;

export type FontWeightKey = keyof typeof FONT_WEIGHTS;
