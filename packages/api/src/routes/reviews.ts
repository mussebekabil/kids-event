import { Router } from 'express';
import { reviewController } from '../controllers/reviewController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/event/:eventId', reviewController.getReviewsByEvent.bind(reviewController));
router.post('/', authenticate, reviewController.createReview.bind(reviewController));
router.put('/:id', authenticate, reviewController.updateReview.bind(reviewController));
router.delete('/:id', authenticate, reviewController.deleteReview.bind(reviewController));

export default router;
