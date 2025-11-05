# Kids Event Finder

A web application to help parents find local events and activities for children in Finland. The platform aggregates event data from multiple sources using web scraping and provides a user-friendly interface for discovering kid-friendly events.

## Features

### Core Features
- **Event Aggregation**: Collects event data from various online sources
- **Advanced Search**: Filter by location, date, age group, and activity type
- **Event Details**: Comprehensive information including location, time, and contact info
- **Personalized Recommendations**: ML-based suggestions from user preferences
- **Notifications**: Event alerts and reminders
- **Mobile-First Design**: Responsive across all devices

### Nice-to-Have Features
- Multilingual support (Finnish, Swedish, English)
- User reviews and ratings
- Calendar integration (Google Calendar, iCal)

## Technology Stack

- **Monorepo**: pnpm workspaces + Turborepo
- **Frontend**: Next.js 14 + React + Tailwind CSS
- **Backend**: Node.js 24 + Express + TypeScript
- **Database**: PostgreSQL 15 + Prisma ORM
- **Cache**: Redis 7
- **State Management**: Zustand
- **Web Scraping**: Puppeteer + Cheerio
- **Deployment**: Docker + Docker Compose

## Project Structure

```
project-x/
├── packages/
│   ├── frontend/         # Next.js + React frontend
│   ├── api/              # Express backend API
│   ├── database/         # Prisma schema and migrations
│   ├── scraper/          # Web scraping service
│   └── shared/           # Shared types and utilities
├── docker-compose.yml    # Docker orchestration
├── turbo.json            # Turborepo configuration
├── pnpm-workspace.yaml   # pnpm workspace configuration
└── README.md             # This file
```

## Getting Started

### Prerequisites

- Node.js 24+
- pnpm 8+
- Docker and Docker Compose (optional, but recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project-x
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start PostgreSQL and Redis with Docker**
   ```bash
   pnpm docker:up
   ```

   This will start:
   - PostgreSQL on port 5432
   - Redis on port 6379

5. **Run database migrations**
   ```bash
   pnpm db:migrate
   ```

6. **Seed the database** (optional)
   ```bash
   pnpm db:seed
   ```

### Development

#### Recommended: Run services locally (better DX with hot reload)

1. **Start databases** (if not already running)
   ```bash
   pnpm docker:up
   ```

2. **Run all services**
   ```bash
   pnpm dev
   ```

   Or run specific packages:
   ```bash
   # Frontend only
   pnpm --filter @kids-events/frontend dev

   # API only
   pnpm --filter @kids-events/api dev

   # Scraper only
   pnpm --filter @kids-events/scraper dev
   ```

#### Alternative: Run everything in Docker

```bash
docker compose -f docker-compose.dev.yml up --build
```

This runs all services (PostgreSQL, Redis, API, Frontend, Scraper) in Docker containers.

#### Access services
- **Frontend**: http://localhost:3001
- **API**: http://localhost:3000/api/v1
- **API Health Check**: http://localhost:3000/api/v1/health
- **Prisma Studio**: Run `pnpm db:studio` (when running locally)

### Building for Production

```bash
# Build all packages
pnpm build

# Build specific package
pnpm --filter @kids-events/api build
```

## Available Scripts

### Root Level
- `pnpm dev` - Start all services in development mode
- `pnpm build` - Build all packages
- `pnpm test` - Run tests across all packages
- `pnpm lint` - Lint all packages
- `pnpm format` - Format code with Prettier
- `pnpm clean` - Clean build artifacts
- `pnpm docker:up` - Start Docker services
- `pnpm docker:down` - Stop Docker services
- `pnpm docker:logs` - View Docker logs

### Database
- `pnpm db:migrate` - Run database migrations
- `pnpm db:seed` - Seed database with sample data
- `pnpm db:studio` - Open Prisma Studio

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user

### Events
- `GET /api/v1/events` - Search events
- `GET /api/v1/events/:id` - Get event by ID
- `GET /api/v1/events/recommendations` - Get personalized recommendations
- `POST /api/v1/events` - Create event (admin)
- `PUT /api/v1/events/:id` - Update event (admin)
- `DELETE /api/v1/events/:id` - Delete event (admin)

### Users
- `GET /api/v1/users/profile` - Get user profile
- `PUT /api/v1/users/profile` - Update user profile
- `PUT /api/v1/users/preferences` - Update user preferences
- `GET /api/v1/users/saved-events` - Get saved events
- `POST /api/v1/users/saved-events/:eventId` - Save event
- `DELETE /api/v1/users/saved-events/:eventId` - Unsave event

### Reviews
- `GET /api/v1/reviews/event/:eventId` - Get reviews for event
- `POST /api/v1/reviews` - Create review
- `PUT /api/v1/reviews/:id` - Update review
- `DELETE /api/v1/reviews/:id` - Delete review

## Database Schema

The application uses PostgreSQL with the following main tables:
- `users` - User accounts and profiles
- `events` - Event information
- `reviews` - User reviews and ratings
- `saved_events` - User-saved events
- `scraping_jobs` - Web scraping job tracking
- `user_child_ages` - User's children ages
- `user_favorite_categories` - User's favorite event categories

See `packages/database/prisma/schema.prisma` for complete schema definition.

## Web Scraping

The scraper service automatically collects event data from various sources. To add a new scraper:

1. Create a new scraper class extending `BaseScraper` in `packages/scraper/src/scrapers/`
2. Implement the `scrape()` method
3. Add the scraper to the sources configuration
4. Run the scraper service

Example scrapers can be found in `packages/scraper/src/scrapers/ExampleScraper.ts`.

## Docker Deployment

### Development
```bash
docker-compose up
```

### Production
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### View logs
```bash
docker-compose logs -f [service-name]
```

### Rebuild services
```bash
docker-compose up --build
```

## Testing

```bash
# Run all tests
pnpm test

# Run tests for specific package
pnpm --filter @kids-events/api test

# Run tests in watch mode
pnpm test:watch
```

## Code Quality

### Linting
```bash
pnpm lint
pnpm lint:fix
```

### Formatting
```bash
pnpm format
```

## Environment Variables

See `.env.example` for all available environment variables. Key variables:

- `DATABASE_URL` - PostgreSQL connection string
- `REDIS_URL` - Redis connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `FRONTEND_URL` - Frontend URL for CORS
- `PORT` - API server port

## Contributing

1. Create a feature branch
2. Make your changes
3. Write or update tests
4. Ensure all tests pass
5. Submit a pull request

## Architecture

For detailed architecture information, see [Architecture.md](./Architecture.md).

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.

---

**Built with ❤️ for parents in Finland**
