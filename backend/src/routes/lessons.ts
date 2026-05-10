import { Router, Request, Response } from 'express';
import { param } from 'express-validator';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth';
import { supabaseAdmin } from '../lib/supabase';
import { PUNYA_VALUES } from '@dharmapath/shared';

export const lessonsRouter = Router();

// ─── POST /lessons/:id/complete ───────────────────────────────────────────────
lessonsRouter.post('/:id/complete', requireAuth, [param('id').notEmpty()], async (req: Request, res: Response) => {
  const { userId } = req as AuthenticatedRequest;
  const { id: lessonId } = req.params;

  // Verify lesson exists
  const { data: lesson } = await supabaseAdmin
    .from('lessons')
    .select('id, exercise_count')
    .eq('id', lessonId)
    .single();

  if (!lesson) {
    return res.status(404).json({ success: false, error: 'Lesson not found' });
  }

  // Get exercises for this lesson
  const { data: exercises } = await supabaseAdmin
    .from('exercises')
    .select('id')
    .eq('lesson_id', lessonId);

  const lessonExerciseIds = new Set((exercises ?? []).map((e: { id: string }) => e.id));

  // Get user responses for these exercises
  const { data: responses } = await supabaseAdmin
    .from('user_exercise_responses')
    .select('exercise_id, is_correct')
    .eq('user_id', userId)
    .in('exercise_id', [...lessonExerciseIds]);

  const correctCount = (responses ?? []).filter((r: { is_correct: boolean }) => r.is_correct === true).length;
  const isPerfect = exercises && exercises.length > 0 && correctCount === exercises.length;

  const punyaEarned = isPerfect
    ? PUNYA_VALUES.perfect_lesson
    : PUNYA_VALUES.lesson_complete;

  // Upsert progress — idempotent
  const { data: progress, error: progressError } = await supabaseAdmin
    .from('user_progress')
    .upsert(
      {
        user_id: userId,
        lesson_id: lessonId,
        status: 'completed',
        completed_at: new Date().toISOString(),
        punya_earned: punyaEarned,
      },
      { onConflict: 'user_id,lesson_id' },
    )
    .select()
    .single();

  if (progressError) {
    return res.status(500).json({ success: false, error: 'Failed to record lesson completion' });
  }

  // Update sankalpa streak
  await updateSankalpa(userId);

  // Unlock next lesson in chapter
  await unlockNextLesson(userId, lessonId);

  return res.json({
    success: true,
    data: {
      progress,
      punya_earned: punyaEarned,
      is_perfect: isPerfect,
    },
  });
});

// ─── Helpers ──────────────────────────────────────────────────────────────────

async function updateSankalpa(userId: string) {
  const today = new Date().toISOString().split('T')[0];

  const { data: sankalpa } = await supabaseAdmin
    .from('sankalpa')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (!sankalpa) return;

  const lastDate = sankalpa.last_practice_date;
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().split('T')[0];

  if (lastDate === today) return; // already practiced today

  const newCount = lastDate === yesterday ? sankalpa.current_count + 1 : 1;
  const longest = Math.max(newCount, sankalpa.longest_count);

  await supabaseAdmin
    .from('sankalpa')
    .update({ current_count: newCount, longest_count: longest, last_practice_date: today })
    .eq('user_id', userId);
}

async function unlockNextLesson(userId: string, completedLessonId: string) {
  const { data: completedLesson } = await supabaseAdmin
    .from('lessons')
    .select('chapter_id, order_index')
    .eq('id', completedLessonId)
    .single();

  if (!completedLesson) return;

  const { data: nextLesson } = await supabaseAdmin
    .from('lessons')
    .select('id')
    .eq('chapter_id', completedLesson.chapter_id)
    .eq('order_index', completedLesson.order_index + 1)
    .maybeSingle();

  if (!nextLesson) return;

  await supabaseAdmin.from('user_progress').upsert(
    { user_id: userId, lesson_id: nextLesson.id, status: 'available' },
    { onConflict: 'user_id,lesson_id' },
  );
}
