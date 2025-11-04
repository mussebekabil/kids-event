import { prisma } from '@kids-events/database';
import { Event, EventCategory, EventStatus, PriceType } from '@kids-events/shared';
import { logger } from '../utils/logger.js';

export interface RawEvent {
  title: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  location: {
    name?: string;
    address?: string;
    city?: string;
    lat?: number;
    lng?: number;
  };
  ageRange?: {
    min: number;
    max: number;
  };
  category?: string;
  tags?: string[];
  organizer?: {
    name?: string;
    email?: string;
    phone?: string;
    website?: string;
  };
  price?: {
    type: 'free' | 'paid';
    amount?: number;
    currency?: string;
  };
  imageUrl?: string;
  sourceUrl: string;
}

export abstract class BaseScraper {
  abstract name: string;
  abstract url: string;
  abstract type: 'static' | 'dynamic';

  async run(): Promise<{ added: number; updated: number; found: number }> {
    logger.info(`Starting scraper: ${this.name}`);

    const job = await this.createJob();

    try {
      await this.updateJob(job.id, { status: 'running', startedAt: new Date() });

      // Scrape events
      const rawEvents = await this.scrape();
      logger.info(`Found ${rawEvents.length} events from ${this.name}`);

      // Normalize and save events
      let added = 0;
      let updated = 0;

      for (const rawEvent of rawEvents) {
        try {
          const normalized = this.normalize(rawEvent);
          const existing = await prisma.event.findFirst({
            where: {
              sourceUrl: normalized.sourceUrl,
              source: this.name,
            },
          });

          if (existing) {
            await prisma.event.update({
              where: { id: existing.id },
              data: normalized as any,
            });
            updated++;
          } else {
            await prisma.event.create({
              data: {
                ...normalized,
                source: this.name,
              } as any,
            });
            added++;
          }
        } catch (error) {
          logger.error(`Error saving event: ${error}`);
        }
      }

      await this.updateJob(job.id, {
        status: 'completed',
        completedAt: new Date(),
        eventsFound: rawEvents.length,
        eventsAdded: added,
        eventsUpdated: updated,
      });

      logger.info(`Scraper ${this.name} completed: ${added} added, ${updated} updated`);

      return { added, updated, found: rawEvents.length };
    } catch (error: any) {
      logger.error(`Scraper ${this.name} failed:`, error);

      await this.updateJob(job.id, {
        status: 'failed',
        completedAt: new Date(),
        errorMessage: error.message,
      });

      throw error;
    }
  }

  abstract scrape(): Promise<RawEvent[]>;

  normalize(raw: RawEvent): any {
    return {
      title: raw.title.trim(),
      description: raw.description?.trim(),
      startDate: raw.startDate,
      endDate: raw.endDate,
      locationName: raw.location.name,
      locationAddress: raw.location.address,
      locationCity: raw.location.city || 'Helsinki',
      locationLat: raw.location.lat,
      locationLng: raw.location.lng,
      ageMin: raw.ageRange?.min || 0,
      ageMax: raw.ageRange?.max || 18,
      category: raw.category || EventCategory.OTHER,
      tags: raw.tags || [],
      organizerName: raw.organizer?.name,
      organizerEmail: raw.organizer?.email,
      organizerPhone: raw.organizer?.phone,
      organizerWebsite: raw.organizer?.website,
      priceType: raw.price?.type || PriceType.FREE,
      priceAmount: raw.price?.amount,
      priceCurrency: raw.price?.currency || 'EUR',
      imageUrl: raw.imageUrl,
      sourceUrl: raw.sourceUrl,
      status: EventStatus.UPCOMING,
    };
  }

  private async createJob() {
    return prisma.scrapingJob.create({
      data: {
        source: this.name,
        url: this.url,
        status: 'pending',
      },
    });
  }

  private async updateJob(id: string, data: any) {
    return prisma.scrapingJob.update({
      where: { id },
      data,
    });
  }
}
