export const API_VERSION = 'v1';

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

export const JWT_ACCESS_TOKEN_EXPIRES_IN = '7d';
export const JWT_REFRESH_TOKEN_EXPIRES_IN = '30d';

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;

export const MIN_CHILD_AGE = 0;
export const MAX_CHILD_AGE = 18;

export const RATING_MIN = 1;
export const RATING_MAX = 5;

export const SCRAPER_USER_AGENT = 'KidsEventFinder/1.0';
export const SCRAPER_CONCURRENT_JOBS = 5;
export const SCRAPER_TIMEOUT = 30000;

export const CACHE_TTL = {
  EVENT_LIST: 15 * 60, // 15 minutes
  EVENT_DETAIL: 30 * 60, // 30 minutes
  USER_PROFILE: 60 * 60, // 1 hour
  RECOMMENDATIONS: 60 * 60, // 1 hour
};

export const CITIES_FINLAND = [
  'Helsinki',
  'Espoo',
  'Tampere',
  'Vantaa',
  'Oulu',
  'Turku',
  'Jyväskylä',
  'Lahti',
  'Kuopio',
  'Pori',
] as const;

export type FinnishCity = (typeof CITIES_FINLAND)[number];
