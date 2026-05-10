import { Router } from 'express';
import { UserController } from './controller';
import { requireAuth } from '../../middleware/auth';

export const userModuleRouter = Router();

// ─── GET /user/profile ────────────────────────────────────────────────────────
userModuleRouter.get('/profile', requireAuth, UserController.getProfile);

// ─── GET /user/progress ───────────────────────────────────────────────────────
userModuleRouter.get('/progress', requireAuth, UserController.getProgress);
