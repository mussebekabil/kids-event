import { Router } from 'express';
import eventRoutes from './events.js';
import authRoutes from './auth.js';
import userRoutes from './users.js';
import reviewRoutes from './reviews.js';

const router = Router();

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
router.use('/events', eventRoutes);
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/reviews', reviewRoutes);

export default router;
