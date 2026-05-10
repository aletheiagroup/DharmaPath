import { Request, Response, NextFunction } from 'express';
import { UserService } from './service';
import { AuthenticatedRequest } from '../../middleware/auth';

export class UserController {
  static async getProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req as AuthenticatedRequest;
      const profile = await UserService.getProfile(userId);
      
      return res.json({
        success: true,
        data: profile,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getProgress(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req as AuthenticatedRequest;
      const progressData = await UserService.getProgress(userId);
      
      return res.json({
        success: true,
        data: progressData,
      });
    } catch (error) {
      next(error);
    }
  }
}
