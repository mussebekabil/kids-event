import dotenv from 'dotenv';

dotenv.config();

export const env = {
  DATABASE_URL: process.env.DATABASE_URL!,
  REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
  SCRAPER_USER_AGENT: process.env.SCRAPER_USER_AGENT || 'KidsEventFinder/1.0',
  SCRAPER_CONCURRENT_JOBS: parseInt(process.env.SCRAPER_CONCURRENT_JOBS || '5'),
  SCRAPER_TIMEOUT: parseInt(process.env.SCRAPER_TIMEOUT || '30000'),
};
