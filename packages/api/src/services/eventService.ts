import { prisma } from '@kids-events/database';
import { Event, EventSearchParams, PaginationMeta } from '@kids-events/shared';
import { redisClient } from '../config/redis.js';
import { CACHE_TTL } from '@kids-events/shared';

export class EventService {
  async searchEvents(params: EventSearchParams) {
    const {
      location,
      startDate,
      endDate,
      ageRange,
      categories,
      priceType,
      page = 1,
      limit = 20,
    } = params;

    const skip = (page - 1) * limit;

    const where: any = {
      status: 'upcoming',
    };

    if (location) {
      where.locationCity = {
        contains: location,
        mode: 'insensitive',
      };
    }

    if (startDate || endDate) {
      where.startDate = {};
      if (startDate) where.startDate.gte = new Date(startDate);
      if (endDate) where.startDate.lte = new Date(endDate);
    }

    if (ageRange) {
      where.AND = [
        { ageMin: { lte: ageRange.max } },
        { ageMax: { gte: ageRange.min } },
      ];
    }

    if (categories && categories.length > 0) {
      where.category = { in: categories };
    }

    if (priceType) {
      where.priceType = priceType;
    }

    const [events, total] = await Promise.all([
      prisma.event.findMany({
        where,
        skip,
        take: limit,
        orderBy: { startDate: 'asc' },
      }),
      prisma.event.count({ where }),
    ]);

    const pagination: PaginationMeta = {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    };

    return { events, pagination };
  }

  async getEventById(id: string) {
    // Try cache first
    if (redisClient) {
      const cached = await redisClient.get(`event:${id}`);
      if (cached) {
        return JSON.parse(cached);
      }
    }

    const event = await prisma.event.findUnique({
      where: { id },
      include: {
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
              },
            },
          },
        },
      },
    });

    if (!event) {
      throw new Error('Event not found');
    }

    // Cache the result
    if (redisClient) {
      await redisClient.setEx(`event:${id}`, CACHE_TTL.EVENT_DETAIL, JSON.stringify(event));
    }

    return event;
  }

  async createEvent(data: any) {
    const event = await prisma.event.create({
      data,
    });

    return event;
  }

  async updateEvent(id: string, data: any) {
    const event = await prisma.event.update({
      where: { id },
      data,
    });

    // Invalidate cache
    if (redisClient) {
      await redisClient.del(`event:${id}`);
    }

    return event;
  }

  async deleteEvent(id: string) {
    await prisma.event.delete({
      where: { id },
    });

    // Invalidate cache
    if (redisClient) {
      await redisClient.del(`event:${id}`);
    }
  }

  async getRecommendations(userId: string, limit: number = 10) {
    // Get user preferences
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        childAges: true,
        favoriteCategories: true,
      },
    });

    if (!user) {
      throw new Error('User not found');
    }

    const childAges = user.childAges.map((ca) => ca.age);
    const categories = user.favoriteCategories.map((fc) => fc.category);

    if (childAges.length === 0 && categories.length === 0) {
      // No preferences, return upcoming events
      return prisma.event.findMany({
        where: { status: 'upcoming' },
        take: limit,
        orderBy: { startDate: 'asc' },
      });
    }

    const where: any = {
      status: 'upcoming',
      OR: [],
    };

    // Match age range
    if (childAges.length > 0) {
      const minAge = Math.min(...childAges);
      const maxAge = Math.max(...childAges);

      where.OR.push({
        AND: [
          { ageMin: { lte: maxAge } },
          { ageMax: { gte: minAge } },
        ],
      });
    }

    // Match categories
    if (categories.length > 0) {
      where.OR.push({
        category: { in: categories },
      });
    }

    const events = await prisma.event.findMany({
      where,
      take: limit,
      orderBy: { startDate: 'asc' },
    });

    return events;
  }
}

export const eventService = new EventService();
