import puppeteer from 'puppeteer';
import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';

export async function scrapeWithPuppeteer(url: string): Promise<string> {
  logger.info(`Launching Puppeteer for ${url}`);

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();

    // Set user agent
    await page.setUserAgent(env.SCRAPER_USER_AGENT);

    // Set timeout
    page.setDefaultNavigationTimeout(env.SCRAPER_TIMEOUT);

    // Navigate to page
    await page.goto(url, {
      waitUntil: 'networkidle2',
    });

    // Wait for content to load (adjust selector as needed)
    await page.waitForSelector('body', { timeout: 10000 });

    // Get HTML content
    const html = await page.content();

    logger.info(`Successfully scraped ${url}`);
    return html;
  } finally {
    await browser.close();
  }
}
