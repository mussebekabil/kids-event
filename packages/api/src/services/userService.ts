import { prisma } from '@kids-events/database';
import { hashPassword } from '../utils/password.js';

export class UserService {
  async createUser(data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    language?: string;
  }) {
    const passwordHash = await hashPassword(data.password);

    const user = await prisma.user.create({
      data: {
        email: data.email,
        passwordHash,
        firstName: data.firstName,
        lastName: data.lastName,
        language: data.language || 'fi',
      },
    });

    return user;
  }

  async getUserById(id: string) {
    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        childAges: true,
        favoriteCategories: true,
      },
    });

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  async getUserByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      include: {
        childAges: true,
        favoriteCategories: true,
      },
    });
  }

  async updateUserProfile(userId: string, data: any) {
    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        location: data.location,
        language: data.language,
        notificationEmail: data.notificationEmail,
        notificationPush: data.notificationPush,
        notificationFrequency: data.notificationFrequency,
      },
    });

    return user;
  }

  async updateUserPreferences(userId: string, data: {
    childrenAges?: number[];
    favoriteCategories?: string[];
  }) {
    // Update child ages
    if (data.childrenAges) {
      // Delete existing
      await prisma.userChildAge.deleteMany({
        where: { userId },
      });

      // Create new
      if (data.childrenAges.length > 0) {
        await prisma.userChildAge.createMany({
          data: data.childrenAges.map((age) => ({
            userId,
            age,
          })),
        });
      }
    }

    // Update favorite categories
    if (data.favoriteCategories) {
      // Delete existing
      await prisma.userFavoriteCategory.deleteMany({
        where: { userId },
      });

      // Create new
      if (data.favoriteCategories.length > 0) {
        await prisma.userFavoriteCategory.createMany({
          data: data.favoriteCategories.map((category) => ({
            userId,
            category,
          })),
        });
      }
    }

    return this.getUserById(userId);
  }

  async getSavedEvents(userId: string) {
    const savedEvents = await prisma.savedEvent.findMany({
      where: { userId },
      include: {
        event: true,
      },
      orderBy: { savedAt: 'desc' },
    });

    return savedEvents.map((se) => se.event);
  }

  async saveEvent(userId: string, eventId: string) {
    const savedEvent = await prisma.savedEvent.create({
      data: {
        userId,
        eventId,
      },
    });

    return savedEvent;
  }

  async unsaveEvent(userId: string, eventId: string) {
    await prisma.savedEvent.delete({
      where: {
        userId_eventId: {
          userId,
          eventId,
        },
      },
    });
  }
}

export const userService = new UserService();
