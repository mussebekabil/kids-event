import { EventCategory, PriceType } from './types.js';

/**
 * Format date to ISO string
 */
export function formatDate(date: Date): string {
  return date.toISOString();
}

/**
 * Check if event is upcoming
 */
export function isUpcoming(startDate: Date): boolean {
  return new Date(startDate) > new Date();
}

/**
 * Check if event is ongoing
 */
export function isOngoing(startDate: Date, endDate: Date): boolean {
  const now = new Date();
  return new Date(startDate) <= now && new Date(endDate) >= now;
}

/**
 * Check if event is past
 */
export function isPast(endDate: Date): boolean {
  return new Date(endDate) < new Date();
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate age range
 */
export function isValidAge(age: number): boolean {
  return age >= 0 && age <= 18;
}

/**
 * Validate rating
 */
export function isValidRating(rating: number): boolean {
  return rating >= 1 && rating <= 5;
}

/**
 * Sanitize string for database storage
 */
export function sanitizeString(str: string): string {
  return str.trim().replace(/\s+/g, ' ');
}

/**
 * Generate slug from title
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Parse category from string
 */
export function parseCategory(category: string): EventCategory {
  const normalized = category.toLowerCase();
  switch (normalized) {
    case 'sports':
    case 'sport':
      return EventCategory.SPORTS;
    case 'arts':
    case 'art':
      return EventCategory.ARTS;
    case 'education':
    case 'educational':
      return EventCategory.EDUCATION;
    case 'entertainment':
      return EventCategory.ENTERTAINMENT;
    case 'outdoor':
    case 'outdoors':
      return EventCategory.OUTDOOR;
    case 'workshop':
    case 'workshops':
      return EventCategory.WORKSHOP;
    case 'festival':
    case 'festivals':
      return EventCategory.FESTIVAL;
    default:
      return EventCategory.OTHER;
  }
}

/**
 * Parse price type from string or number
 */
export function parsePriceType(price?: string | number): PriceType {
  if (price === undefined || price === null || price === 0 || price === 'free' || price === '0') {
    return PriceType.FREE;
  }
  return PriceType.PAID;
}

/**
 * Calculate age range overlap
 */
export function ageRangesOverlap(
  range1: { min: number; max: number },
  range2: { min: number; max: number }
): boolean {
  return range1.min <= range2.max && range2.min <= range1.max;
}

/**
 * Generate cache key
 */
export function generateCacheKey(prefix: string, params: Record<string, any>): string {
  const sortedParams = Object.keys(params)
    .sort()
    .map((key) => `${key}:${params[key]}`)
    .join(':');
  return `${prefix}:${sortedParams}`;
}
