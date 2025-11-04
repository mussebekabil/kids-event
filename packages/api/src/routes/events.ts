import { Router } from 'express';
import { eventController } from '../controllers/eventController.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', optionalAuth, eventController.searchEvents.bind(eventController));
router.get('/recommendations', authenticate, eventController.getRecommendations.bind(eventController));
router.get('/:id', eventController.getEventById.bind(eventController));
router.post('/', authenticate, eventController.createEvent.bind(eventController));
router.put('/:id', authenticate, eventController.updateEvent.bind(eventController));
router.delete('/:id', authenticate, eventController.deleteEvent.bind(eventController));

export default router;
