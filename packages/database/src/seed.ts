import { prisma } from './index.js';
import { EventCategory, EventStatus, PriceType, Language } from '@kids-events/shared';

async function main() {
  console.log('Starting database seed...');

  // Clear existing data
  await prisma.scrapingJob.deleteMany();
  await prisma.review.deleteMany();
  await prisma.savedEvent.deleteMany();
  await prisma.event.deleteMany();
  await prisma.userFavoriteCategory.deleteMany();
  await prisma.userChildAge.deleteMany();
  await prisma.user.deleteMany();

  console.log('Cleared existing data');

  // Create sample users
  const user1 = await prisma.user.create({
    data: {
      email: 'parent1@example.com',
      passwordHash: '$2b$10$examplehash1', // In real app, use bcrypt
      firstName: 'Anna',
      lastName: 'Virtanen',
      location: 'Helsinki',
      language: Language.FINNISH,
      notificationEmail: true,
      notificationPush: false,
      notificationFrequency: 'weekly',
      childAges: {
        create: [{ age: 5 }, { age: 8 }],
      },
      favoriteCategories: {
        create: [
          { category: EventCategory.SPORTS },
          { category: EventCategory.OUTDOOR },
        ],
      },
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: 'parent2@example.com',
      passwordHash: '$2b$10$examplehash2',
      firstName: 'Mikko',
      lastName: 'Korhonen',
      location: 'Espoo',
      language: Language.FINNISH,
      notificationEmail: true,
      notificationPush: true,
      notificationFrequency: 'instant',
      childAges: {
        create: [{ age: 6 }],
      },
      favoriteCategories: {
        create: [
          { category: EventCategory.ARTS },
          { category: EventCategory.EDUCATION },
        ],
      },
    },
  });

  console.log('Created sample users');

  // Create sample events
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date(now);
  nextWeek.setDate(nextWeek.getDate() + 7);

  const event1 = await prisma.event.create({
    data: {
      title: 'Kids Soccer Training',
      description: 'Free soccer training for children aged 5-10. All skill levels welcome!',
      startDate: tomorrow,
      endDate: new Date(tomorrow.getTime() + 2 * 60 * 60 * 1000), // 2 hours later
      locationName: 'Helsinki Central Park',
      locationAddress: 'Keskuspuisto, Helsinki',
      locationCity: 'Helsinki',
      locationLat: 60.1699,
      locationLng: 24.9384,
      ageMin: 5,
      ageMax: 10,
      category: EventCategory.SPORTS,
      tags: ['soccer', 'outdoor', 'free'],
      organizerName: 'Helsinki Sports Club',
      organizerEmail: 'info@helsinkisports.fi',
      organizerWebsite: 'https://helsinkisports.fi',
      priceType: PriceType.FREE,
      sourceUrl: 'https://example.com/event1',
      source: 'helsinki_sports',
      status: EventStatus.UPCOMING,
    },
  });

  const event2 = await prisma.event.create({
    data: {
      title: 'Art Workshop for Kids',
      description: 'Creative painting and drawing workshop for children. Materials provided.',
      startDate: nextWeek,
      endDate: new Date(nextWeek.getTime() + 3 * 60 * 60 * 1000), // 3 hours later
      locationName: 'Espoo Cultural Center',
      locationAddress: 'Kulttuurikeskus, Espoo',
      locationCity: 'Espoo',
      locationLat: 60.2055,
      locationLng: 24.6559,
      ageMin: 6,
      ageMax: 12,
      category: EventCategory.ARTS,
      tags: ['art', 'painting', 'creative', 'indoor'],
      organizerName: 'Espoo Art School',
      organizerEmail: 'contact@espooart.fi',
      organizerPhone: '+358 40 1234567',
      priceType: PriceType.PAID,
      priceAmount: 15,
      priceCurrency: 'EUR',
      sourceUrl: 'https://example.com/event2',
      source: 'espoo_culture',
      status: EventStatus.UPCOMING,
    },
  });

  const event3 = await prisma.event.create({
    data: {
      title: 'Science Fair for Children',
      description: 'Interactive science experiments and demonstrations for curious young minds.',
      startDate: new Date(nextWeek.getTime() + 2 * 24 * 60 * 60 * 1000), // 2 days after next week
      endDate: new Date(nextWeek.getTime() + 2 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000),
      locationName: 'Heureka Science Center',
      locationAddress: 'Tiedekeskus Heureka, Vantaa',
      locationCity: 'Vantaa',
      locationLat: 60.2934,
      locationLng: 25.0416,
      ageMin: 7,
      ageMax: 15,
      category: EventCategory.EDUCATION,
      tags: ['science', 'educational', 'interactive', 'indoor'],
      organizerName: 'Heureka',
      organizerEmail: 'info@heureka.fi',
      organizerWebsite: 'https://heureka.fi',
      priceType: PriceType.PAID,
      priceAmount: 12,
      priceCurrency: 'EUR',
      sourceUrl: 'https://example.com/event3',
      source: 'heureka',
      status: EventStatus.UPCOMING,
    },
  });

  console.log('Created sample events');

  // Create saved events
  await prisma.savedEvent.create({
    data: {
      userId: user1.id,
      eventId: event1.id,
    },
  });

  await prisma.savedEvent.create({
    data: {
      userId: user1.id,
      eventId: event3.id,
    },
  });

  await prisma.savedEvent.create({
    data: {
      userId: user2.id,
      eventId: event2.id,
    },
  });

  console.log('Created saved events');

  // Create sample reviews
  await prisma.review.create({
    data: {
      userId: user1.id,
      eventId: event1.id,
      rating: 5,
      comment: 'Great experience! My kids loved it.',
    },
  });

  await prisma.review.create({
    data: {
      userId: user2.id,
      eventId: event2.id,
      rating: 4,
      comment: 'Very well organized, but a bit crowded.',
    },
  });

  console.log('Created sample reviews');

  // Create sample scraping job
  await prisma.scrapingJob.create({
    data: {
      source: 'helsinki_events',
      url: 'https://example.com/events',
      status: 'completed',
      startedAt: new Date(now.getTime() - 60 * 60 * 1000), // 1 hour ago
      completedAt: new Date(now.getTime() - 30 * 60 * 1000), // 30 minutes ago
      eventsFound: 25,
      eventsAdded: 20,
      eventsUpdated: 5,
    },
  });

  console.log('Created sample scraping job');

  console.log('Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during database seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
