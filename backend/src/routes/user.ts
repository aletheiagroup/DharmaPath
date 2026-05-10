import { Router, Request, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth';
import { supabaseAdmin } from '../lib/supabase';

export const userRouter = Router();

// ─── GET /user/profile ────────────────────────────────────────────────────────
userRouter.get('/profile', requireAuth, async (req: Request, res: Response) => {
  const { userId } = req as AuthenticatedRequest;

  const { data: profile, error } = await supabaseAdmin
    .from('users')
    .select('id, email, name, created_at, onboarding_completed')
    .eq('id', userId)
    .single();

  if (error || !profile) {
    return res.status(404).json({ success: false, error: 'User profile not found' });
  }

  return res.json({ success: true, data: profile });
});

// ─── GET /user/progress ───────────────────────────────────────────────────────
userRouter.get('/progress', requireAuth, async (req: Request, res: Response) => {
  const { userId } = req as AuthenticatedRequest;

  const { data: progress, error } = await supabaseAdmin
    .from('user_progress')
    .select('*')
    .eq('user_id', userId)
    .order('completed_at', { ascending: false });

  if (error) {
    return res.status(500).json({ success: false, error: 'Failed to fetch progress' });
  }

  // Aggregate punya total
  const punyaTotal = (progress ?? []).reduce((sum: number, p: any) => sum + (p.punya_earned ?? 0), 0);

  return res.json({
    success: true,
    data: {
      progress: progress ?? [],
      punya_total: punyaTotal,
      completed_lesson_count: (progress ?? []).filter((p: any) => p.status === 'completed').length,
    },
  });
});
