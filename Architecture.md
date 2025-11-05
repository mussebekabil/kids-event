# Kids Event Finder - Architecture Document

## Executive Summary

This document outlines the technical architecture for a web application designed to help parents and guardians in Finland discover local events and activities for children. The platform aggregates event data from multiple sources using web scraping, providing a comprehensive, user-friendly interface for finding kid-friendly events.

**Key Characteristics:**
- Monorepo structure for efficient multi-package management
- Modern Next.js + React frontend with server-side rendering
- Node.js/Express backend with PostgreSQL database
- Automated web scraping for event aggregation
- Scalable, containerized deployment using Docker

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Technology Stack](#technology-stack)
4. [System Components](#system-components)
5. [Data Models](#data-models)
6. [API Design](#api-design)
7. [Frontend Architecture](#frontend-architecture)
8. [Backend Architecture](#backend-architecture)
9. [Database Schema](#database-schema)
10. [Web Scraping Architecture](#web-scraping-architecture)
11. [Security Considerations](#security-considerations)
12. [Deployment Architecture](#deployment-architecture)
13. [Scalability & Performance](#scalability--performance)
14. [Development Workflow](#development-workflow)
15. [Future Considerations](#future-considerations)

---

## Project Overview

### Purpose
Create a centralized platform for parents in Finland to discover, filter, and manage kid-friendly local events from various sources.

### Target Users
- Parents and guardians seeking activities for children
- Event organizers wanting visibility
- Community centers and educational institutions

### Core Features
1. **Event Aggregation** - Collect data from multiple online sources
2. **Advanced Search** - Filter by location, date, age group, activity type
3. **Event Details** - Comprehensive information including location, time, contact info
4. **Personalized Recommendations** - ML-based suggestions from user preferences
5. **Notifications** - Event alerts and reminders
6. **Mobile-First Design** - Responsive across all devices

### Nice-to-Have Features
- Multilingual support (Finnish, Swedish, English)
- User reviews and ratings
- Calendar integration (Google Calendar, iCal)

---

## System Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        A[Web Browser]
        B[Mobile Browser]
    end

    subgraph "CDN/Static Assets"
        C[Next.js Pages]
        D[React Components]
    end

    subgraph "Application Layer"
        E[Load Balancer]
        F[API Gateway]
        G[Express API Server 1]
        H[Express API Server 2]
    end

    subgraph "Service Layer"
        I[Event Service]
        J[User Service]
        K[Search Service]
        L[Notification Service]
        M[Recommendation Engine]
    end

    subgraph "Data Layer"
        N[PostgreSQL Primary]
        O[PostgreSQL Replica]
        P[Redis Cache]
        Q[Elasticsearch]
    end

    subgraph "Background Jobs"
        R[Web Scraper Workers]
        S[Notification Workers]
        T[Data Processing Workers]
    end

    subgraph "External Sources"
        U[Website 1]
        V[Website 2]
        W[Website N]
    end

    A --> C
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    F --> H
    G --> I
    G --> J
    G --> K
    H --> I
    H --> J
    H --> K
    I --> N
    J --> N
    K --> Q
    L --> N
    M --> N
    N --> O
    I --> P
    J --> P
    K --> P
    R --> U
    R --> V
    R --> W
    R --> N
    S --> L
    T --> N

    style A fill:#e1f5ff
    style B fill:#e1f5ff
    style N fill:#ffe1e1
    style Q fill:#ffe1e1
    style P fill:#ffe1e1
```

### Architecture Patterns

1. **Monorepo Structure** - Single repository containing multiple packages
2. **Microservices-Ready** - Service-oriented architecture for future scaling
3. **Event-Driven** - Background jobs for scraping and notifications
4. **Cache-First** - Redis caching for frequently accessed data
5. **API-First** - RESTful API design with clear contracts

---

## Technology Stack

### Frontend
- **Framework**: Next.js 14 (for server-side rendering and static generation)
- **UI Library**: React 18 (for interactive components)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Form Handling**: React Hook Form
- **HTTP Client**: Axios
- **Type Safety**: TypeScript

### Backend
- **Runtime**: Node.js (LTS version)
- **Framework**: Express.js
- **API Documentation**: Swagger/OpenAPI
- **Validation**: Zod or Joi
- **Authentication**: JWT + Passport.js
- **Rate Limiting**: Express Rate Limit

### Database
- **Primary Database**: PostgreSQL 15+
- **Caching**: Redis 7+
- **Search Engine**: Elasticsearch (optional for advanced search)
- **ORM**: Prisma or TypeORM

### Web Scraping
- **Tools**: Puppeteer (for JavaScript-heavy sites) + Cheerio (for static HTML)
- **Job Queue**: Bull (Redis-based job queue)
- **Scheduling**: Node-cron or Agenda

### DevOps & Infrastructure
- **Containerization**: Docker + Docker Compose
- **Package Manager**: pnpm
- **Monorepo Tool**: Turborepo or Nx
- **CI/CD**: GitHub Actions or GitLab CI
- **Hosting**: DigitalOcean, AWS, or Vercel (frontend)
- **Monitoring**: Sentry (error tracking) + Prometheus/Grafana

### Development Tools
- **Version Control**: Git
- **Code Quality**: ESLint + Prettier
- **Testing**: Jest + React Testing Library + Playwright
- **Type Safety**: TypeScript

---

## System Components

### 1. Frontend Application (`packages/frontend`)

**Responsibilities:**
- Render static and dynamic pages
- Handle user interactions
- Manage client-side state
- Communicate with backend APIs

**Key Modules:**
- **Pages**: Landing, Search, Event Details, User Dashboard
- **Components**: EventCard, SearchFilters, Map Integration
- **Hooks**: useEvents, useAuth, useNotifications
- **Utils**: Date formatting, location services

### 2. Backend API (`packages/api`)

**Responsibilities:**
- Handle HTTP requests
- Business logic orchestration
- Authentication and authorization
- Data validation
- API rate limiting

**Key Modules:**
- **Routes**: `/api/events`, `/api/users`, `/api/search`
- **Controllers**: Event, User, Search, Notification
- **Middleware**: Auth, Validation, Error Handling, Logging
- **Services**: Business logic layer

### 3. Database Layer (`packages/database`)

**Responsibilities:**
- Data persistence
- Query optimization
- Migrations
- Seed data

**Key Components:**
- **Schema Definitions**: Prisma schema or TypeORM entities
- **Migrations**: Version-controlled database changes
- **Seeders**: Test and initial data

### 4. Scraper Service (`packages/scraper`)

**Responsibilities:**
- Extract event data from external sources
- Transform and normalize data
- Handle scraping failures and retries
- Schedule periodic scraping jobs

**Key Modules:**
- **Scrapers**: Individual scrapers per website
- **Parser**: HTML parsing and data extraction
- **Normalizer**: Standardize data format
- **Scheduler**: Cron jobs for automated scraping

### 5. Shared Libraries (`packages/shared`)

**Responsibilities:**
- Reusable types and interfaces
- Common utilities
- Validation schemas
- Constants and configurations

---

## Data Models

### Event
```typescript
interface Event {
  id: string;
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  location: {
    name: string;
    address: string;
    city: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  ageRange: {
    min: number;
    max: number;
  };
  category: EventCategory;
  tags: string[];
  organizer: {
    name: string;
    email?: string;
    phone?: string;
    website?: string;
  };
  price: {
    type: 'free' | 'paid';
    amount?: number;
    currency?: string;
  };
  imageUrl?: string;
  sourceUrl: string;
  source: string;
  status: 'upcoming' | 'ongoing' | 'past' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

enum EventCategory {
  SPORTS = 'sports',
  ARTS = 'arts',
  EDUCATION = 'education',
  ENTERTAINMENT = 'entertainment',
  OUTDOOR = 'outdoor',
  WORKSHOP = 'workshop',
  FESTIVAL = 'festival',
  OTHER = 'other'
}
```

### User
```typescript
interface User {
  id: string;
  email: string;
  passwordHash: string;
  profile: {
    firstName: string;
    lastName: string;
    location?: string;
    language: 'fi' | 'sv' | 'en';
  };
  preferences: {
    childrenAges: number[];
    favoriteCategories: EventCategory[];
    notificationSettings: {
      email: boolean;
      push: boolean;
      frequency: 'daily' | 'weekly' | 'instant';
    };
  };
  savedEvents: string[];
  attendedEvents: string[];
  reviews: Review[];
  createdAt: Date;
  updatedAt: Date;
}
```

### Review (Nice-to-Have)
```typescript
interface Review {
  id: string;
  userId: string;
  eventId: string;
  rating: number; // 1-5
  comment?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### ScrapingJob
```typescript
interface ScrapingJob {
  id: string;
  source: string;
  url: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  startedAt?: Date;
  completedAt?: Date;
  eventsFound: number;
  eventsAdded: number;
  eventsUpdated: number;
  errorMessage?: string;
  createdAt: Date;
}
```

---

## API Design

### RESTful Endpoints

#### Events API

```
GET    /api/events
GET    /api/events/:id
POST   /api/events (admin only)
PUT    /api/events/:id (admin only)
DELETE /api/events/:id (admin only)
GET    /api/events/search
GET    /api/events/recommendations
```

#### Users API

```
POST   /api/users/register
POST   /api/users/login
GET    /api/users/profile
PUT    /api/users/profile
POST   /api/users/logout
GET    /api/users/saved-events
POST   /api/users/saved-events/:eventId
DELETE /api/users/saved-events/:eventId
```

#### Reviews API (Nice-to-Have)

```
GET    /api/reviews/event/:eventId
POST   /api/reviews
PUT    /api/reviews/:id
DELETE /api/reviews/:id
```

### Example Request/Response

**GET /api/events/search**

Request:
```json
{
  "location": "Helsinki",
  "startDate": "2025-11-10",
  "endDate": "2025-11-17",
  "ageRange": {
    "min": 5,
    "max": 10
  },
  "categories": ["sports", "outdoor"],
  "priceType": "free",
  "page": 1,
  "limit": 20
}
```

Response:
```json
{
  "data": [
    {
      "id": "evt_123",
      "title": "Kids Soccer Training",
      "description": "Free soccer training for children aged 5-10",
      "startDate": "2025-11-15T10:00:00Z",
      "endDate": "2025-11-15T12:00:00Z",
      "location": {
        "name": "Helsinki Central Park",
        "address": "Keskuspuisto, Helsinki",
        "city": "Helsinki",
        "coordinates": {
          "lat": 60.1699,
          "lng": 24.9384
        }
      },
      "ageRange": { "min": 5, "max": 10 },
      "category": "sports",
      "price": { "type": "free" },
      "imageUrl": "https://...",
      "sourceUrl": "https://..."
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "totalPages": 3
  }
}
```

---

## Frontend Architecture

### Next.js App Router Structure

```
packages/frontend/
├── public/
│   ├── images/
│   └── favicon.ico
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Landing page
│   │   ├── globals.css     # Global styles
│   │   ├── events/
│   │   │   ├── page.tsx    # Events listing
│   │   │   └── [id]/
│   │   │       └── page.tsx # Event details
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── dashboard/
│   │       └── page.tsx
│   ├── components/         # React components
│   │   ├── EventCard.tsx
│   │   ├── SearchFilters.tsx
│   │   ├── EventList.tsx
│   │   ├── Navbar.tsx
│   │   └── Map.tsx
│   ├── hooks/              # Custom React hooks
│   │   ├── useEvents.ts
│   │   ├── useAuth.ts
│   │   └── useSearch.ts
│   ├── stores/             # State management (Zustand)
│   │   ├── authStore.ts
│   │   └── searchStore.ts
│   ├── services/           # API clients
│   │   └── api.ts
│   ├── lib/                # Utilities
│   │   ├── dateFormat.ts
│   │   └── validation.ts
│   └── types/
│       └── index.ts
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── package.json
```

### Key Frontend Features

1. **Server-Side Rendering**: Next.js provides SSR for better SEO and initial load performance
2. **App Router**: Modern file-based routing with layouts and nested routes
3. **React Server Components**: Optimized rendering with server and client components
4. **Responsive Design**: Mobile-first approach with Tailwind CSS
5. **Image Optimization**: Next.js built-in Image component for automatic optimization
6. **API Routes**: Optional API routes for BFF (Backend for Frontend) pattern

---

## Backend Architecture

### Express.js Structure

```
packages/api/
├── src/
│   ├── index.ts            # Entry point
│   ├── app.ts              # Express app setup
│   ├── server.ts           # Server initialization
│   ├── config/
│   │   ├── database.ts
│   │   ├── redis.ts
│   │   └── env.ts
│   ├── routes/
│   │   ├── index.ts
│   │   ├── events.ts
│   │   ├── users.ts
│   │   └── reviews.ts
│   ├── controllers/
│   │   ├── eventController.ts
│   │   ├── userController.ts
│   │   └── reviewController.ts
│   ├── services/
│   │   ├── eventService.ts
│   │   ├── userService.ts
│   │   ├── recommendationService.ts
│   │   └── notificationService.ts
│   ├── middleware/
│   │   ├── auth.ts
│   │   ├── validation.ts
│   │   ├── errorHandler.ts
│   │   └── rateLimiter.ts
│   ├── models/             # Database models
│   │   ├── Event.ts
│   │   ├── User.ts
│   │   └── Review.ts
│   ├── utils/
│   │   ├── logger.ts
│   │   └── jwt.ts
│   └── types/
│       └── index.ts
├── tests/
├── tsconfig.json
└── package.json
```

### Layered Architecture

```mermaid
graph TB
    A[Routes Layer] --> B[Controllers Layer]
    B --> C[Services Layer]
    C --> D[Data Access Layer]
    D --> E[Database]

    F[Middleware] -.-> A
    F -.-> B

    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#f3e5f5
    style D fill:#e8f5e9
    style E fill:#ffebee
```

**Separation of Concerns:**
- **Routes**: HTTP routing and request handling
- **Controllers**: Request/response orchestration
- **Services**: Business logic
- **Data Access**: Database queries and ORM operations
- **Middleware**: Cross-cutting concerns (auth, logging, validation)

---

## Database Schema

### PostgreSQL Schema

```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  location VARCHAR(255),
  language VARCHAR(2) DEFAULT 'fi',
  notification_email BOOLEAN DEFAULT true,
  notification_push BOOLEAN DEFAULT false,
  notification_frequency VARCHAR(20) DEFAULT 'weekly',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Events Table
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP NOT NULL,
  location_name VARCHAR(255),
  location_address VARCHAR(255),
  location_city VARCHAR(100),
  location_lat DECIMAL(10, 8),
  location_lng DECIMAL(11, 8),
  age_min INTEGER,
  age_max INTEGER,
  category VARCHAR(50),
  tags TEXT[], -- PostgreSQL array
  organizer_name VARCHAR(255),
  organizer_email VARCHAR(255),
  organizer_phone VARCHAR(50),
  organizer_website VARCHAR(255),
  price_type VARCHAR(20),
  price_amount DECIMAL(10, 2),
  price_currency VARCHAR(3),
  image_url VARCHAR(500),
  source_url VARCHAR(500) NOT NULL,
  source VARCHAR(100) NOT NULL,
  status VARCHAR(20) DEFAULT 'upcoming',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  -- Indexes for common queries
  CONSTRAINT check_dates CHECK (end_date >= start_date)
);

CREATE INDEX idx_events_start_date ON events(start_date);
CREATE INDEX idx_events_location_city ON events(location_city);
CREATE INDEX idx_events_category ON events(category);
CREATE INDEX idx_events_age_range ON events(age_min, age_max);
CREATE INDEX idx_events_status ON events(status);

-- User Preferences Table (many-to-many relationships)
CREATE TABLE user_child_ages (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  age INTEGER,
  PRIMARY KEY (user_id, age)
);

CREATE TABLE user_favorite_categories (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  category VARCHAR(50),
  PRIMARY KEY (user_id, category)
);

-- Saved Events (many-to-many)
CREATE TABLE saved_events (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, event_id)
);

-- Reviews Table (Nice-to-Have)
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  UNIQUE(user_id, event_id) -- One review per user per event
);

CREATE INDEX idx_reviews_event_id ON reviews(event_id);

-- Scraping Jobs Table
CREATE TABLE scraping_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source VARCHAR(100) NOT NULL,
  url VARCHAR(500) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  events_found INTEGER DEFAULT 0,
  events_added INTEGER DEFAULT 0,
  events_updated INTEGER DEFAULT 0,
  error_message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_scraping_jobs_status ON scraping_jobs(status);
CREATE INDEX idx_scraping_jobs_source ON scraping_jobs(source);
```

---

## Web Scraping Architecture

### Scraping Strategy

```mermaid
graph TB
    A[Scheduler: Node-cron] --> B{Check Source Queue}
    B --> C[Create Scraping Job]
    C --> D[Add to Bull Queue]
    D --> E{Job Type?}

    E -->|Static HTML| F[Cheerio Worker]
    E -->|JavaScript Heavy| G[Puppeteer Worker]

    F --> H[Parse HTML]
    G --> I[Render Page & Extract]

    H --> J[Normalize Data]
    I --> J

    J --> K[Validate Data]
    K --> L{Valid?}

    L -->|Yes| M[Save to Database]
    L -->|No| N[Log Error]

    M --> O[Update Job Status: Completed]
    N --> P[Update Job Status: Failed]

    O --> Q[Send Notifications if New Events]

    style A fill:#e3f2fd
    style M fill:#c8e6c9
    style N fill:#ffcdd2
```

### Scraper Implementation

```
packages/scraper/
├── src/
│   ├── index.ts            # Main scraper entry point
│   ├── scheduler.ts        # Cron job scheduler
│   ├── queue.ts            # Bull queue setup
│   ├── scrapers/           # Individual scrapers
│   │   ├── base.ts         # Base scraper class
│   │   ├── helsinkiEvents.ts
│   │   ├── libraryEvents.ts
│   │   └── sportClubs.ts
│   ├── parsers/            # HTML parsers
│   │   ├── cheerioParser.ts
│   │   └── puppeteerParser.ts
│   ├── normalizers/        # Data normalization
│   │   └── eventNormalizer.ts
│   ├── validators/         # Data validation
│   │   └── eventValidator.ts
│   ├── utils/
│   │   ├── logger.ts
│   │   └── retry.ts
│   └── config/
│       └── sources.ts      # List of sources to scrape
├── tests/
└── package.json
```

### Base Scraper Interface

```typescript
interface BaseScraper {
  name: string;
  url: string;
  type: 'static' | 'dynamic';
  schedule: string; // Cron expression

  scrape(): Promise<RawEvent[]>;
  parse(html: string): RawEvent[];
  normalize(raw: RawEvent): Event;
  validate(event: Event): boolean;
}
```

### Scraping Sources (Finland-focused)

1. **Helsinki.fi** - City of Helsinki events
2. **Library.fi** - Public library events
3. **Sports Clubs** - Local sports organizations
4. **Museums** - Finnish museums and cultural centers
5. **Community Centers** - Local community activities
6. **Facebook Events** (if API access available)

### Error Handling & Retries

- **Exponential Backoff**: Retry failed scrapes with increasing delays
- **Circuit Breaker**: Disable problematic sources temporarily
- **Dead Letter Queue**: Store failed jobs for manual review
- **Monitoring**: Alert on scraping failures

---

## Security Considerations

### Authentication & Authorization

1. **JWT Tokens**: Stateless authentication with access/refresh tokens
2. **Password Hashing**: bcrypt with salt rounds
3. **Role-Based Access**: Admin vs regular users
4. **Rate Limiting**: Prevent API abuse
5. **CORS**: Whitelist frontend domains

### Data Protection

1. **Input Validation**: Sanitize all user inputs
2. **SQL Injection Prevention**: Use parameterized queries (ORM)
3. **XSS Protection**: Sanitize HTML content
4. **CSRF Tokens**: For state-changing operations
5. **HTTPS Only**: Enforce SSL/TLS in production

### Web Scraping Ethics

1. **robots.txt Compliance**: Respect website scraping rules
2. **Rate Limiting**: Don't overload target servers
3. **User-Agent**: Identify scraper properly
4. **Terms of Service**: Review and comply with website ToS
5. **Caching**: Avoid unnecessary repeated requests

### GDPR Compliance (Finland/EU)

1. **User Consent**: Clear opt-in for data collection
2. **Data Minimization**: Only collect necessary data
3. **Right to Delete**: User data deletion capability
4. **Data Portability**: Export user data on request
5. **Privacy Policy**: Clear documentation of data handling

---

## Deployment Architecture

### Docker Setup

```
project-x/
├── docker-compose.yml
├── docker-compose.prod.yml
├── packages/
│   ├── frontend/
│   │   └── Dockerfile
│   ├── api/
│   │   └── Dockerfile
│   └── scraper/
│       └── Dockerfile
└── nginx/
    └── nginx.conf
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  # PostgreSQL Database
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: kids_events
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U admin"]
      interval: 10s
      timeout: 5s
      retries: 5

  # Redis Cache
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    command: redis-server --appendonly yes

  # Backend API
  api:
    build:
      context: ./packages/api
      dockerfile: Dockerfile
    environment:
      NODE_ENV: production
      DATABASE_URL: postgresql://admin:${DB_PASSWORD}@postgres:5432/kids_events
      REDIS_URL: redis://redis:6379
      JWT_SECRET: ${JWT_SECRET}
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_started
    ports:
      - "3000:3000"

  # Web Scraper
  scraper:
    build:
      context: ./packages/scraper
      dockerfile: Dockerfile
    environment:
      NODE_ENV: production
      DATABASE_URL: postgresql://admin:${DB_PASSWORD}@postgres:5432/kids_events
      REDIS_URL: redis://redis:6379
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_started

  # Frontend (Static or SSR)
  frontend:
    build:
      context: ./packages/frontend
      dockerfile: Dockerfile
    ports:
      - "4321:4321"
    depends_on:
      - api

  # Nginx Reverse Proxy
  nginx:
    image: nginx:alpine
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf:ro
    ports:
      - "80:80"
      - "443:443"
    depends_on:
      - frontend
      - api

volumes:
  postgres_data:
  redis_data:
```

### Deployment Environments

1. **Development**: `docker-compose up` on local machine
2. **Staging**: Docker on cloud VM (DigitalOcean Droplet)
3. **Production**: Kubernetes cluster or managed services
   - Frontend: Vercel/Netlify (static) or Docker
   - API: DigitalOcean App Platform or AWS ECS
   - Database: Managed PostgreSQL (AWS RDS, DigitalOcean)
   - Redis: Managed Redis (AWS ElastiCache)

---

## Scalability & Performance

### Performance Optimizations

1. **Database Indexing**: Index frequently queried columns
2. **Redis Caching**: Cache popular queries and event lists
3. **CDN**: Serve static assets from CDN
4. **Image Optimization**: WebP format, lazy loading
5. **Database Connection Pooling**: Reuse connections
6. **Pagination**: Limit query results
7. **Elasticsearch**: For complex full-text search (optional)

### Caching Strategy

```typescript
// Cache hierarchy
1. Browser Cache (static assets)
2. CDN Cache (images, CSS, JS)
3. Redis Cache (API responses, user sessions)
4. Database Query Cache (PostgreSQL)
```

**Cache Keys:**
- `events:list:{location}:{date}:{category}` - Event listings
- `event:detail:{id}` - Individual events
- `user:profile:{id}` - User profiles
- `recommendations:{userId}` - Personalized recommendations

**TTL (Time to Live):**
- Event listings: 5-15 minutes
- Event details: 30 minutes
- User profiles: 1 hour
- Recommendations: 1 hour

### Horizontal Scaling

```mermaid
graph TB
    A[Load Balancer] --> B[API Instance 1]
    A --> C[API Instance 2]
    A --> D[API Instance N]

    B --> E[PostgreSQL Primary]
    C --> E
    D --> E

    B --> F[Redis Cache]
    C --> F
    D --> F

    E --> G[PostgreSQL Replica 1]
    E --> H[PostgreSQL Replica 2]

    style A fill:#e3f2fd
    style E fill:#ffebee
    style F fill:#fff3e0
```

---

## Development Workflow

### Monorepo Structure

```
project-x/
├── packages/
│   ├── frontend/          # Next.js + React app
│   ├── api/               # Express API
│   ├── scraper/           # Web scraping service
│   ├── database/          # Database schemas & migrations
│   └── shared/            # Shared types & utilities
├── apps/                  # (Optional) Additional apps
├── docker-compose.yml
├── turbo.json            # Turborepo config
├── pnpm-workspace.yaml
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

### pnpm Workspace Configuration

**pnpm-workspace.yaml:**
```yaml
packages:
  - 'packages/*'
  - 'apps/*'
```

**Root package.json:**
```json
{
  "name": "kids-event-finder",
  "private": true,
  "scripts": {
    "dev": "turbo run dev",
    "build": "turbo run build",
    "test": "turbo run test",
    "lint": "turbo run lint",
    "format": "prettier --write \"**/*.{ts,tsx,js,jsx,json,md}\"",
    "docker:up": "docker-compose up -d",
    "docker:down": "docker-compose down"
  },
  "devDependencies": {
    "turbo": "^latest",
    "prettier": "^latest",
    "typescript": "^5.0.0"
  }
}
```

### Git Workflow

1. **Main Branch**: Production-ready code
2. **Develop Branch**: Integration branch
3. **Feature Branches**: `feature/event-search`, `feature/user-auth`
4. **Bugfix Branches**: `bugfix/search-filter`
5. **Release Branches**: `release/v1.0.0`

### CI/CD Pipeline

```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm run lint
      - run: pnpm run test
      - run: pnpm run build

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Production
        run: |
          # Deploy commands here
```

---

## Future Considerations

### Phase 1: MVP (Months 1-3)
- [ ] Set up monorepo structure
- [ ] Implement basic frontend (landing, search, event details)
- [ ] Build backend API (events, users)
- [ ] Develop 3-5 web scrapers for major sources
- [ ] PostgreSQL setup with basic schema
- [ ] User authentication
- [ ] Deploy to staging environment

### Phase 2: Enhanced Features (Months 4-6)
- [ ] Personalized recommendations (basic ML)
- [ ] Email notifications
- [ ] User profiles and saved events
- [ ] Advanced search filters
- [ ] Mobile optimization
- [ ] Performance optimization (caching, indexing)
- [ ] Add 10+ scraping sources

### Phase 3: Nice-to-Have Features (Months 7-12)
- [ ] User reviews and ratings
- [ ] Calendar integration (Google, Apple, Outlook)
- [ ] Multilingual support (Finnish, Swedish, English)
- [ ] Push notifications (PWA)
- [ ] Social sharing
- [ ] Event organizer portal
- [ ] Advanced recommendation engine (collaborative filtering)
- [ ] Elasticsearch for advanced search

### Technical Debt & Improvements
- [ ] Migrate to microservices if scaling requires
- [ ] Implement GraphQL API (optional)
- [ ] Add E2E testing with Playwright
- [ ] Set up monitoring (Prometheus, Grafana)
- [ ] Implement feature flags
- [ ] Add A/B testing framework
- [ ] Optimize database queries
- [ ] Implement WebSockets for real-time updates

### Business Considerations
- [ ] Analytics and user tracking (privacy-focused)
- [ ] SEO optimization
- [ ] Marketing site and blog
- [ ] Partnerships with event organizers
- [ ] Monetization strategy (premium features, ads)
- [ ] Community features (forums, parent groups)

---

## Appendix

### Environment Variables

```bash
# .env.example

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/kids_events
DB_HOST=localhost
DB_PORT=5432
DB_NAME=kids_events
DB_USER=admin
DB_PASSWORD=your_secure_password

# Redis
REDIS_URL=redis://localhost:6379
REDIS_HOST=localhost
REDIS_PORT=6379

# API
NODE_ENV=development
PORT=3000
API_URL=http://localhost:3000
FRONTEND_URL=http://localhost:4321

# Authentication
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRES_IN=30d

# Web Scraping
SCRAPER_USER_AGENT=KidsEventFinder/1.0
SCRAPER_CONCURRENT_JOBS=5
SCRAPER_TIMEOUT=30000

# Notifications
EMAIL_SERVICE=sendgrid
EMAIL_API_KEY=your_sendgrid_api_key
EMAIL_FROM=noreply@kidseventfinder.fi

# Monitoring
SENTRY_DSN=your_sentry_dsn
LOG_LEVEL=info

# External APIs (optional)
GOOGLE_MAPS_API_KEY=your_google_maps_key
FACEBOOK_APP_ID=your_facebook_app_id
FACEBOOK_APP_SECRET=your_facebook_app_secret
```

### Useful Commands

```bash
# Install dependencies
pnpm install

# Development
pnpm dev                    # Start all services
pnpm dev --filter=frontend  # Start only frontend
pnpm dev --filter=api       # Start only API

# Build
pnpm build

# Testing
pnpm test                   # Run all tests
pnpm test:watch            # Watch mode
pnpm test:coverage         # Coverage report

# Linting & Formatting
pnpm lint
pnpm lint:fix
pnpm format

# Database
pnpm db:migrate            # Run migrations
pnpm db:seed               # Seed database
pnpm db:studio             # Open Prisma Studio

# Docker
pnpm docker:up             # Start Docker services
pnpm docker:down           # Stop Docker services
pnpm docker:logs           # View logs
```

### Key Dependencies

**Frontend:**
- astro: ^4.0.0
- react: ^18.0.0
- react-dom: ^18.0.0
- tailwindcss: ^3.0.0

**Backend:**
- express: ^4.18.0
- prisma: ^5.0.0
- @prisma/client: ^5.0.0
- jsonwebtoken: ^9.0.0
- bcrypt: ^5.0.0
- zod: ^3.0.0

**Scraping:**
- puppeteer: ^21.0.0
- cheerio: ^1.0.0
- bull: ^4.0.0

**DevOps:**
- typescript: ^5.0.0
- tsx: ^4.0.0
- turbo: ^1.10.0

---

## Conclusion

This architecture document provides a comprehensive blueprint for building a scalable, maintainable kids' event finder application for Finland. The monorepo structure with Next.js, React, Express, and PostgreSQL provides a modern, performant stack suitable for both MVP and future scaling.

**Key Success Factors:**
1. Start with MVP features and iterate
2. Prioritize data quality from web scraping
3. Focus on mobile-first responsive design
4. Implement proper caching for performance
5. Plan for scalability from the beginning
6. Maintain clean code architecture
7. Automate testing and deployment

**Next Steps:**
1. Set up monorepo structure with pnpm and Turborepo
2. Initialize PostgreSQL database and schema
3. Create basic Express API with authentication
4. Build frontend landing and search pages
5. Implement first web scraper for a major event source
6. Set up Docker development environment
7. Deploy MVP to staging environment

For questions or clarifications about this architecture, please refer to the CLAUDE.md file or consult the development team.

---

**Document Version:** 1.0
**Last Updated:** 2025-11-04
**Author:** Architecture Team
**Status:** Draft → Review → Approved
