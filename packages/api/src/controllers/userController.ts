import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { userService } from '../services/userService.js';

export class UserController {
  async getProfile(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Authentication required',
          statusCode: 401,
        });
      }

      const user = await userService.getUserById(req.user.userId);
      const { passwordHash, ...userWithoutPassword } = user;
      res.json({ data: userWithoutPassword });
    } catch (error) {
      next(error);
    }
  }

  async updateProfile(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Authentication required',
          statusCode: 401,
        });
      }

      const user = await userService.updateUserProfile(req.user.userId, req.body);
      const { passwordHash, ...userWithoutPassword } = user;
      res.json({ data: userWithoutPassword });
    } catch (error) {
      next(error);
    }
  }

  async updatePreferences(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Authentication required',
          statusCode: 401,
        });
      }

      const user = await userService.updateUserPreferences(req.user.userId, req.body);
      const { passwordHash, ...userWithoutPassword } = user;
      res.json({ data: userWithoutPassword });
    } catch (error) {
      next(error);
    }
  }

  async getSavedEvents(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Authentication required',
          statusCode: 401,
        });
      }

      const events = await userService.getSavedEvents(req.user.userId);
      res.json({ data: events });
    } catch (error) {
      next(error);
    }
  }

  async saveEvent(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Authentication required',
          statusCode: 401,
        });
      }

      await userService.saveEvent(req.user.userId, req.params.eventId);
      res.status(201).json({ message: 'Event saved' });
    } catch (error) {
      next(error);
    }
  }

  async unsaveEvent(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Authentication required',
          statusCode: 401,
        });
      }

      await userService.unsaveEvent(req.user.userId, req.params.eventId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

export const userController = new UserController();
