import { moderateScale } from './responsive';

export const FONT_SIZES = {
  TINY: moderateScale(10),
  EXTRA_SMALL: moderateScale(12),
  SMALL: moderateScale(14),
  MEDIUM: moderateScale(16),
  MEDIUM_LARGE: moderateScale(18),
  LARGE: moderateScale(20),
  EXTRA_LARGE: moderateScale(24),
  H1: moderateScale(32),
  H2: moderateScale(28),
  H3: moderateScale(24),
  H4: moderateScale(20),
  H5: moderateScale(18),
  H6: moderateScale(16),
} as const;

export const LINE_HEIGHTS = {
  TIGHT: 1.2,
  NORMAL: 1.5,
  RELAXED: 1.75,
} as const;

export type FontSizeKey = keyof typeof FONT_SIZES;

export type LineHeightKey = keyof typeof LINE_HEIGHTS;
