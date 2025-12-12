import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { eventService } from '../services/eventService.js';

export class EventController {
  async searchEvents(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { page, limit, ...otherParams } = req.query;

      const params = {
        ...otherParams,
        page: page ? parseInt(page as string, 10) : undefined,
        limit: limit ? parseInt(limit as string, 10) : undefined,
      };

      const result = await eventService.searchEvents(params as any);
      res.json({
        data: result.events,
        pagination: result.pagination,
      });
    } catch (error) {
      next(error);
    }
  }

  async getEventById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const event = await eventService.getEventById(req.params.id);
      res.json({ data: event });
    } catch (error) {
      next(error);
    }
  }

  async createEvent(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const event = await eventService.createEvent(req.body);
      res.status(201).json({ data: event });
    } catch (error) {
      next(error);
    }
  }

  async updateEvent(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const event = await eventService.updateEvent(req.params.id, req.body);
      res.json({ data: event });
    } catch (error) {
      next(error);
    }
  }

  async deleteEvent(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await eventService.deleteEvent(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async getRecommendations(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Authentication required',
          statusCode: 401,
        });
      }

      const events = await eventService.getRecommendations(req.user.userId);
      res.json({ data: events });
    } catch (error) {
      next(error);
    }
  }
}

export const eventController = new EventController();
