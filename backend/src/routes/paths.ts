import { Router, Request, Response } from 'express';
import { param } from 'express-validator';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth';
import { supabaseAdmin } from '../lib/supabase';

export const pathsRouter = Router();

// ─── GET /paths ───────────────────────────────────────────────────────────────
// Returns all learning paths. V1 only ships Itihaasa (Mahabharata).
pathsRouter.get('/paths', requireAuth, async (_req: Request, res: Response) => {
  const paths = [
    {
      id: 'itihaasa',
      title: 'Itihaasa',
      subtitle: 'The Mahabharata',
      description:
        "Journey through the great epic — from the Kuru dynasty's glory to the Kurukshetra war and the teachings of the Gita.",
      is_free: true,
      chapter_count: 7,
      lesson_count: 42,
      is_available: true,
    },
    {
      id: 'puranas',
      title: 'Puranas',
      subtitle: 'Stories of the Gods',
      description: 'Coming soon — the cosmic tales of Vishnu, Shiva, and the divine forces.',
      is_free: false,
      chapter_count: 0,
      lesson_count: 0,
      is_available: false,
    },
    {
      id: 'upanishads',
      title: 'Upanishads',
      subtitle: 'The Philosophy of Self',
      description: 'Coming soon — the deep philosophical teachings on Atman and Brahman.',
      is_free: false,
      chapter_count: 0,
      lesson_count: 0,
      is_available: false,
    },
  ];

  return res.json({ success: true, data: paths });
});

// ─── GET /paths/:id/chapters ──────────────────────────────────────────────────
pathsRouter.get(
  '/paths/:id/chapters',
  requireAuth,
  [param('id').notEmpty()],
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const { data: chapters, error } = await supabaseAdmin
      .from('chapters')
      .select('*')
      .eq('path_id', id)
      .order('order_index');

    if (error) {
      return res.status(500).json({ success: false, error: 'Failed to fetch chapters' });
    }

    return res.json({ success: true, data: chapters ?? [] });
  },
);

// ─── GET /chapters/:id/lessons ────────────────────────────────────────────────
pathsRouter.get(
  '/chapters/:id/lessons',
  requireAuth,
  [param('id').notEmpty()],
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const { data: lessons, error } = await supabaseAdmin
      .from('lessons')
      .select('*')
      .eq('chapter_id', id)
      .order('order_index');

    if (error) {
      return res.status(500).json({ success: false, error: 'Failed to fetch lessons' });
    }

    return res.json({ success: true, data: lessons ?? [] });
  },
);

// ─── GET /lessons/:id ─────────────────────────────────────────────────────────
pathsRouter.get(
  '/lessons/:id',
  requireAuth,
  [param('id').notEmpty()],
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const { userId } = req as AuthenticatedRequest;

    const { data: lesson, error: lessonError } = await supabaseAdmin
      .from('lessons')
      .select('*')
      .eq('id', id)
      .single();

    if (lessonError || !lesson) {
      return res.status(404).json({ success: false, error: 'Lesson not found' });
    }

    // Load exercises for this lesson (ordered)
    const { data: exercises, error: exError } = await supabaseAdmin
      .from('exercises')
      .select('*')
      .eq('lesson_id', id)
      .order('order_index');

    if (exError) {
      return res.status(500).json({ success: false, error: 'Failed to fetch exercises' });
    }

    // Load this user's progress for this lesson
    const { data: progress } = await supabaseAdmin
      .from('user_progress')
      .select('status, completed_at, punya_earned')
      .eq('user_id', userId)
      .eq('lesson_id', id)
      .maybeSingle();

    return res.json({
      success: true,
      data: {
        ...lesson,
        exercises: exercises ?? [],
        user_progress: progress ?? { status: 'available', punya_earned: 0 },
      },
    });
  },
);
