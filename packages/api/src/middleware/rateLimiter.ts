import rateLimit from 'express-rate-limit';
import { env } from '../config/env.js';

export const apiRateLimiter = rateLimit({
  windowMs: parseInt(env.API_RATE_LIMIT_WINDOW_MS),
  max: parseInt(env.API_RATE_LIMIT_MAX),
  message: {
    error: 'Too Many Requests',
    message: 'Too many requests from this IP, please try again later',
    statusCode: 429,
  },
  standardHeaders: true,
  legacyHeaders: false,
});

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  skipSuccessfulRequests: true,
  message: {
    error: 'Too Many Requests',
    message: 'Too many login attempts, please try again later',
    statusCode: 429,
  },
});
