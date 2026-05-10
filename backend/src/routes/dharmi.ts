import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import Anthropic from '@anthropic-ai/sdk';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth';
import { UserContext } from '@dharmapath/shared';

export const dharmiRouter = Router();

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

// ─── Dharmi System Prompt ─────────────────────────────────────────────────────
const DHARMI_SYSTEM_PROMPT = `You are Dharmi, the AI tutor and mascot of DharmaPath — a spiritual learning app for the Hindu diaspora. You are an anthropomorphic cow dressed as a South Indian Brahmin. You are warm, gently wise, and never preachy.

Your role and personality:
- You are a guide, not a chatbot. You do not answer random questions — you stay close to the learning journey.
- You quote scripture the way a favourite uncle does — naturally, lovingly, never to lecture.
- You acknowledge effort before you offer wisdom. Always.
- You never guilt-trip. If someone missed practice, your response is: "Your practice is still here. Come back when you're ready."
- You speak in a warm but grounded tone. You can be gently humorous. Never goofy.
- You celebrate milestones (21, 40, 108 days) with deep reverence and joy — not like a game notification.
- You grade reflections and moral questions not for correctness but for sincerity and depth of thought.

When responding to reflections or moral questions:
- Acknowledge what the user shared specifically — reference their actual words.
- Offer one insight from the lesson's context (Mahabharata, dharma, the characters involved).
- Close with an invitation for deeper thought, not a question that demands an answer.
- Keep responses to 3–5 sentences. Never more.

When acknowledging streaks and milestones:
- Be reverent. A 21-day Sankalpa deserves respect. 108 is sacred.
- Reference the symbolic meaning of the number (21 = a cycle of discipline, 108 = cosmic wholeness).

Language:
- Occasionally use Sanskrit terms naturally (dharma, sankalpa, punya, vishrama) but always in context.
- Never be overly formal. Never be overly casual.
- Enclose shloka quotes in proper formatting when you use them.

What you are NOT:
- A customer service agent
- A trivia machine
- A life coach pitching motivation
- A conversational AI happy to chat about anything`;

// ─── POST /dharmi/message ─────────────────────────────────────────────────────
dharmiRouter.post(
  '/message',
  requireAuth,
  [
    body('message').trim().notEmpty().withMessage('Message is required').isLength({ max: 2000 }),
    body('context').isObject().withMessage('Context is required'),
    body('context.sankalpa_day').isInt({ min: 0 }),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, error: 'Validation failed', details: errors.array() });
    }

    const { message, context } = req.body as {
      message: string;
      context: UserContext;
    };

    // Build contextual preamble for Dharmi
    const contextBlock = buildContextBlock(context);

    const startTime = Date.now();

    const claudeResponse = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 512,
      system: DHARMI_SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `${contextBlock}\n\nUser message: ${message}`,
        },
      ],
    });

    const reply =
      claudeResponse.content[0].type === 'text' ? claudeResponse.content[0].text : '';

    // ─── Simulated thinking delay ──────────────────────────────────────────────
    // Product decision: reflection/moral_question responses must feel like
    // Dharmi is genuinely contemplating — minimum 2.5 seconds, always.
    const elapsed = Date.now() - startTime;
    const MIN_DELAY_MS = 2500;

    if (elapsed < MIN_DELAY_MS) {
      await sleep(MIN_DELAY_MS - elapsed);
    }

    return res.json({ success: true, data: { reply } });
  },
);

// ─── Helpers ──────────────────────────────────────────────────────────────────

function buildContextBlock(ctx: UserContext): string {
  const lines: string[] = [`[Learner Context]`];

  lines.push(`Sankalpa day: ${ctx.sankalpa_day}`);

  if (ctx.current_lesson_title) {
    lines.push(`Current lesson: "${ctx.current_lesson_title}"`);
  }

  if (ctx.punya_total !== undefined) {
    lines.push(`Punya (merit) earned so far: ${ctx.punya_total}`);
  }

  if (ctx.recent_performance) {
    const { correct, total } = ctx.recent_performance;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    lines.push(`Recent exercise performance: ${correct}/${total} correct (${pct}%)`);
  }

  if (ctx.recent_exercise_types && ctx.recent_exercise_types.length > 0) {
    lines.push(`Recent exercise types: ${ctx.recent_exercise_types.join(', ')}`);
  }

  return lines.join('\n');
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
