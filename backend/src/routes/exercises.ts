import { Router, Request, Response } from 'express';
import { body, param, validationResult } from 'express-validator';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth';
import { supabaseAdmin } from '../lib/supabase';
import { PUNYA_VALUES } from '@dharmapath/shared';

export const exercisesRouter = Router();

// ─── POST /exercises/:id/respond ─────────────────────────────────────────────
exercisesRouter.post(
  '/:id/respond',
  requireAuth,
  [
    param('id').notEmpty(),
    body('response_json').notEmpty(),
    body('time_taken_seconds').optional().isInt({ min: 0 }),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, error: 'Validation failed', details: errors.array() });
    }

    const { userId } = req as AuthenticatedRequest;
    const { id: exerciseId } = req.params;
    const { response_json, time_taken_seconds } = req.body as {
      response_json: Record<string, unknown>;
      time_taken_seconds?: number;
    };

    // Fetch exercise to check type and correct answer
    const { data: exercise, error: exError } = await supabaseAdmin
      .from('exercises')
      .select('*')
      .eq('id', exerciseId)
      .single();

    if (exError || !exercise) {
      return res.status(404).json({ success: false, error: 'Exercise not found' });
    }

    // Auto-graded exercise types
    const autoGradedTypes = [
      'shloka_translation',
      'character_matching',
      'story_sequencing',
      'fill_blank',
      'listening',
    ];

    let isCorrect: boolean | null = null;

    if (autoGradedTypes.includes(exercise.type)) {
      const userAnswer = response_json.answer;
      const correctAnswer = exercise.correct_answer_json;

      if (Array.isArray(correctAnswer)) {
        isCorrect = Array.isArray(userAnswer)
          ? JSON.stringify(userAnswer) === JSON.stringify(correctAnswer)
          : userAnswer === correctAnswer[0];
      } else {
        isCorrect = userAnswer === correctAnswer;
      }
    }
    // reflection and moral_question are NOT auto-graded — Dharmi reads and responds

    // Store the response
    const { data: savedResponse, error: saveError } = await supabaseAdmin
      .from('user_exercise_responses')
      .insert({
        user_id: userId,
        exercise_id: exerciseId,
        response_json,
        is_correct: isCorrect,
        time_taken_seconds: time_taken_seconds ?? null,
        attempted_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (saveError) {
      return res.status(500).json({ success: false, error: 'Failed to save response' });
    }

    // Calculate punya for this exercise
    const punyaBase = PUNYA_VALUES[exercise.type as keyof typeof PUNYA_VALUES] ?? 3;
    const punyaEarned = isCorrect === false ? 0 : punyaBase;

    return res.json({
      success: true,
      data: {
        response: savedResponse,
        is_correct: isCorrect,
        punya_earned: punyaEarned,
        // For reflection/moral_question, the client should follow up with /dharmi/message
        requires_dharmi_review: ['reflection', 'moral_question'].includes(exercise.type),
      },
    });
  },
);
