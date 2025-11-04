// Event Types
export enum EventCategory {
  SPORTS = 'sports',
  ARTS = 'arts',
  EDUCATION = 'education',
  ENTERTAINMENT = 'entertainment',
  OUTDOOR = 'outdoor',
  WORKSHOP = 'workshop',
  FESTIVAL = 'festival',
  OTHER = 'other',
}

export enum EventStatus {
  UPCOMING = 'upcoming',
  ONGOING = 'ongoing',
  PAST = 'past',
  CANCELLED = 'cancelled',
}

export enum PriceType {
  FREE = 'free',
  PAID = 'paid',
}

export interface Location {
  name: string;
  address: string;
  city: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface AgeRange {
  min: number;
  max: number;
}

export interface Price {
  type: PriceType;
  amount?: number;
  currency?: string;
}

export interface Organizer {
  name: string;
  email?: string;
  phone?: string;
  website?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  location: Location;
  ageRange: AgeRange;
  category: EventCategory;
  tags: string[];
  organizer: Organizer;
  price: Price;
  imageUrl?: string;
  sourceUrl: string;
  source: string;
  status: EventStatus;
  createdAt: Date;
  updatedAt: Date;
}

// User Types
export enum Language {
  FINNISH = 'fi',
  SWEDISH = 'sv',
  ENGLISH = 'en',
}

export enum NotificationFrequency {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  INSTANT = 'instant',
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  frequency: NotificationFrequency;
}

export interface UserPreferences {
  childrenAges: number[];
  favoriteCategories: EventCategory[];
  notificationSettings: NotificationSettings;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  location?: string;
  language: Language;
}

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  profile: UserProfile;
  preferences: UserPreferences;
  savedEvents: string[];
  attendedEvents: string[];
  reviews: Review[];
  createdAt: Date;
  updatedAt: Date;
}

// Review Types
export interface Review {
  id: string;
  userId: string;
  eventId: string;
  rating: number; // 1-5
  comment?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Scraping Job Types
export enum ScrapingJobStatus {
  PENDING = 'pending',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export interface ScrapingJob {
  id: string;
  source: string;
  url: string;
  status: ScrapingJobStatus;
  startedAt?: Date;
  completedAt?: Date;
  eventsFound: number;
  eventsAdded: number;
  eventsUpdated: number;
  errorMessage?: string;
  createdAt: Date;
}

// API Request/Response Types
export interface EventSearchParams {
  location?: string;
  startDate?: string;
  endDate?: string;
  ageRange?: AgeRange;
  categories?: EventCategory[];
  priceType?: PriceType;
  page?: number;
  limit?: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data: T;
  pagination?: PaginationMeta;
}

export interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
}

// Auth Types
export interface RegisterDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  language?: Language;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: Omit<User, 'passwordHash'>;
}

export interface JwtPayload {
  userId: string;
  email: string;
}
