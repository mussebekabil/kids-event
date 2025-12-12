import dotenv from 'dotenv';
import { resolve } from 'path';
import { prisma } from '@kids-events/database';
import { ExampleScraper } from './scrapers/ExampleScraper.js';
import { logger } from './utils/logger.js';

// Load environment variables from root directory (two levels up from package directory)
dotenv.config({ path: resolve(process.cwd(), '../../.env') });

async function main() {
  logger.info('Starting scraper service');

  try {
    // Connect to database
    await prisma.$connect();
    logger.info('✅ Database connected');

    // Run scrapers
    const scrapers = [
      new ExampleScraper(),
      // Add more scrapers here
    ];

    for (const scraper of scrapers) {
      try {
        logger.info(`Running scraper: ${scraper.name}`);
        const result = await scraper.run();
        logger.info(`Scraper ${scraper.name} results:`, result);
      } catch (error) {
        logger.error(`Scraper ${scraper.name} failed:`, error);
      }
    }

    logger.info('All scrapers completed');
  } catch (error) {
    logger.error('Scraper service error:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
