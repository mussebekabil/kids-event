export interface ScraperSource {
  name: string;
  url: string;
  type: 'static' | 'dynamic';
  schedule: string; // Cron expression
  enabled: boolean;
}

export const SCRAPER_SOURCES: ScraperSource[] = [
  {
    name: 'helsinki_events',
    url: 'https://www.hel.fi/fi/paatoksenteko-ja-hallinto/osallistu-ja-vaikuta/tapahtumat',
    type: 'dynamic',
    schedule: '0 */6 * * *', // Every 6 hours
    enabled: true,
  },
  {
    name: 'library_events',
    url: 'https://www.helmet.fi/en-US/Events_and_action',
    type: 'dynamic',
    schedule: '0 */12 * * *', // Every 12 hours
    enabled: true,
  },
  {
    name: 'example_static',
    url: 'https://example.com/events',
    type: 'static',
    schedule: '0 0 * * *', // Daily at midnight
    enabled: false, // Disabled by default - example only
  },
];
