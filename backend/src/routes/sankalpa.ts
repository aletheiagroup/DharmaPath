import { Router, Request, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth';
import { supabaseAdmin } from '../lib/supabase';

export const sankalpaRouter = Router();

// ─── GET /sankalpa ────────────────────────────────────────────────────────────
sankalpaRouter.get('/', requireAuth, async (req: Request, res: Response) => {
  const { userId } = req as AuthenticatedRequest;

  const { data, error } = await supabaseAdmin
    .from('sankalpa')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error || !data) {
    return res.status(404).json({ success: false, error: 'Sankalpa not found' });
  }

  // Compute milestone status
  const milestones = [21, 40, 108];
  const nextMilestone = milestones.find((m) => m > data.current_count) ?? null;
  const achievedMilestones = milestones.filter((m) => m <= data.current_count);

  return res.json({
    success: true,
    data: {
      ...data,
      next_milestone: nextMilestone,
      achieved_milestones: achievedMilestones,
    },
  });
});

// ─── POST /sankalpa/vishrama ──────────────────────────────────────────────────
// Vishrama = conscious rest day (grace day). Max 2 per month.
// The streak doesn't break but doesn't advance either.
sankalpaRouter.post('/vishrama', requireAuth, async (req: Request, res: Response) => {
  const { userId } = req as AuthenticatedRequest;

  const { data: sankalpa, error } = await supabaseAdmin
    .from('sankalpa')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error || !sankalpa) {
    return res.status(404).json({ success: false, error: 'Sankalpa not found' });
  }

  const MONTHLY_VISHRAMA_LIMIT = 2;

  if (sankalpa.vishrama_used_this_month >= MONTHLY_VISHRAMA_LIMIT) {
    return res.status(400).json({
      success: false,
      error: `You have used all ${MONTHLY_VISHRAMA_LIMIT} rest days for this month. Your practice resumes tomorrow.`,
      code: 'VISHRAMA_LIMIT_REACHED',
    });
  }

  const today = new Date().toISOString().split('T')[0];

  // Vishrama preserves the streak by setting last_practice_date to today
  // without incrementing current_count
  const { data: updated, error: updateError } = await supabaseAdmin
    .from('sankalpa')
    .update({
      vishrama_used_this_month: sankalpa.vishrama_used_this_month + 1,
      last_practice_date: today,
    })
    .eq('user_id', userId)
    .select()
    .single();

  if (updateError) {
    return res.status(500).json({ success: false, error: 'Failed to use Vishrama' });
  }

  return res.json({
    success: true,
    data: {
      ...updated,
      message:
        'Your practice is still here. Rest today, return tomorrow. Your Sankalpa is preserved. 🕉',
      vishrama_remaining: MONTHLY_VISHRAMA_LIMIT - updated.vishrama_used_this_month,
    },
  });
});
