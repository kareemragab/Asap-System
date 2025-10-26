export const APP_NAME = 'ASAP Systems';
export const APP_VERSION = '1.0.0';
export const COMPANY_NAME = 'ASAP Systems';

export const DATABASE_NAME = 'InventorySales.db';
export const DATABASE_VERSION = '1.0';
export const DATABASE_DISPLAY_NAME = 'ASAP Systems Database';
export const DATABASE_SIZE = 200000;

export const VAT_RATE = 0.15;

export const LOW_STOCK_THRESHOLD = 10;

export const INVOICE_PREFIX = 'INV-';

export const INVOICE_NUMBER_LENGTH = 5;

export const MIN_PASSWORD_LENGTH = 6;

export const MAX_PASSWORD_LENGTH = 50;

export const MIN_PHONE_LENGTH = 10;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PHONE_REGEX = /^\+?[\d\s\-()]+$/;

export const BORDER_RADIUS = {
  SMALL: 6,
  MEDIUM: 8,
  LARGE: 12,
  EXTRA_LARGE: 16,
} as const;

export const SPACING = {
  TINY: 4,
  SMALL: 8,
  MEDIUM: 12,
  LARGE: 16,
  EXTRA_LARGE: 20,
  HUGE: 24,
  MASSIVE: 32,
  HORIZONTAL_PERCENTAGE: 5.5,
  VERTICAL_PERCENTAGE: 2,
} as const;

export const ELEVATION = {
  LOW: 2,
  MEDIUM: 4,
  HIGH: 8,
  VERY_HIGH: 16,
} as const;

export const TOAST_DURATION = {
  SHORT: 2000,
  MEDIUM: 3000,
  LONG: 4000,
} as const;

export const STORAGE_KEYS = {
  LANGUAGE: 'app_language',
  USER_SESSION: 'user_session',
  THEME: 'app_theme',
} as const;

export const LANGUAGES = {
  ENGLISH: 'en',
  ARABIC: 'ar',
} as const;

export const DEFAULT_LANGUAGE = LANGUAGES.ENGLISH;

export const DATE_FORMAT = 'YYYY-MM-DD';

export const DISPLAY_DATE_FORMAT = 'DD MMM YYYY';

export const DATETIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';

export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;

export const DEFAULT_USER = {
  EMAIL: 'asap@gmail.com',
  PASSWORD: 'admin123',
} as const;

export const DEFAULT_CATEGORIES = [
  'Electronics',
  'Furniture',
  'Clothing',
  'Food & Beverages',
  'Stationery',
] as const;
