import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { reviewService } from '../services/reviewService.js';

export class ReviewController {
  async getReviewsByEvent(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const reviews = await reviewService.getReviewsByEventId(req.params.eventId);
      res.json({ data: reviews });
    } catch (error) {
      next(error);
    }
  }

  async createReview(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Authentication required',
          statusCode: 401,
        });
      }

      const review = await reviewService.createReview({
        userId: req.user.userId,
        ...req.body,
      });
      res.status(201).json({ data: review });
    } catch (error: any) {
      if (error.message === 'Review already exists') {
        return res.status(409).json({
          error: 'Conflict',
          message: error.message,
          statusCode: 409,
        });
      }
      next(error);
    }
  }

  async updateReview(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Authentication required',
          statusCode: 401,
        });
      }

      const review = await reviewService.updateReview(
        req.params.id,
        req.user.userId,
        req.body
      );
      res.json({ data: review });
    } catch (error: any) {
      if (error.message === 'Unauthorized') {
        return res.status(403).json({
          error: 'Forbidden',
          message: 'You can only edit your own reviews',
          statusCode: 403,
        });
      }
      next(error);
    }
  }

  async deleteReview(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Authentication required',
          statusCode: 401,
        });
      }

      await reviewService.deleteReview(req.params.id, req.user.userId);
      res.status(204).send();
    } catch (error: any) {
      if (error.message === 'Unauthorized') {
        return res.status(403).json({
          error: 'Forbidden',
          message: 'You can only delete your own reviews',
          statusCode: 403,
        });
      }
      next(error);
    }
  }
}

export const reviewController = new ReviewController();
