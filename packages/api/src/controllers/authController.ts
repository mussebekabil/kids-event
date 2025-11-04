import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/authService.js';

export class AuthController {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.register(req.body);
      res.status(201).json(result);
    } catch (error: any) {
      if (error.message === 'User already exists') {
        return res.status(409).json({
          error: 'Conflict',
          message: error.message,
          statusCode: 409,
        });
      }
      next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);
      res.json(result);
    } catch (error: any) {
      if (error.message === 'Invalid credentials') {
        return res.status(401).json({
          error: 'Unauthorized',
          message: error.message,
          statusCode: 401,
        });
      }
      next(error);
    }
  }
}

export const authController = new AuthController();
