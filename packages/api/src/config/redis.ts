import { createClient } from 'redis';
import { env } from './env.js';

export const redisClient = env.REDIS_URL
  ? createClient({
      url: env.REDIS_URL,
    })
  : null;

export async function connectRedis() {
  if (!redisClient) {
    console.log('⚠️  Redis not configured, caching disabled');
    return;
  }

  try {
    await redisClient.connect();
    console.log('✅ Redis connected');
  } catch (error) {
    console.error('❌ Redis connection error:', error);
  }
}

export async function disconnectRedis() {
  if (redisClient) {
    await redisClient.quit();
  }
}
