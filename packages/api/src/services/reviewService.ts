import { prisma } from '@kids-events/database';

export class ReviewService {
  async getReviewsByEventId(eventId: string) {
    const reviews = await prisma.review.findMany({
      where: { eventId },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return reviews;
  }

  async createReview(data: {
    userId: string;
    eventId: string;
    rating: number;
    comment?: string;
  }) {
    // Check if review already exists
    const existing = await prisma.review.findUnique({
      where: {
        userId_eventId: {
          userId: data.userId,
          eventId: data.eventId,
        },
      },
    });

    if (existing) {
      throw new Error('Review already exists');
    }

    const review = await prisma.review.create({
      data,
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    return review;
  }

  async updateReview(id: string, userId: string, data: {
    rating?: number;
    comment?: string;
  }) {
    // Check if review belongs to user
    const review = await prisma.review.findUnique({
      where: { id },
    });

    if (!review) {
      throw new Error('Review not found');
    }

    if (review.userId !== userId) {
      throw new Error('Unauthorized');
    }

    const updated = await prisma.review.update({
      where: { id },
      data,
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    return updated;
  }

  async deleteReview(id: string, userId: string) {
    // Check if review belongs to user
    const review = await prisma.review.findUnique({
      where: { id },
    });

    if (!review) {
      throw new Error('Review not found');
    }

    if (review.userId !== userId) {
      throw new Error('Unauthorized');
    }

    await prisma.review.delete({
      where: { id },
    });
  }
}

export const reviewService = new ReviewService();
