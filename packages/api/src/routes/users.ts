import { Router } from 'express';
import { userController } from '../controllers/userController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/profile', authenticate, userController.getProfile.bind(userController));
router.put('/profile', authenticate, userController.updateProfile.bind(userController));
router.put('/preferences', authenticate, userController.updatePreferences.bind(userController));
router.get('/saved-events', authenticate, userController.getSavedEvents.bind(userController));
router.post('/saved-events/:eventId', authenticate, userController.saveEvent.bind(userController));
router.delete('/saved-events/:eventId', authenticate, userController.unsaveEvent.bind(userController));

export default router;
