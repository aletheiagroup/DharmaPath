import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { supabaseClient, supabaseAdmin } from '../lib/supabase';

export const authRouter = Router();

// ─── POST /auth/register ──────────────────────────────────────────────────────
authRouter.post(
  '/register',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
    body('name').optional().trim().notEmpty(),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, error: 'Validation failed', details: errors.array() });
    }

    const { email, password, name } = req.body as { email: string; password: string; name?: string };

    // Sign up via Supabase Auth
    const { data: authData, error: authError } = await supabaseClient.auth.signUp({
      email,
      password,
    });

    if (authError || !authData.user) {
      return res.status(400).json({ success: false, error: authError?.message ?? 'Registration failed' });
    }

    // Upsert into our users table
    const { error: dbError } = await supabaseAdmin.from('users').upsert({
      id: authData.user.id,
      email,
      name: name ?? null,
      created_at: new Date().toISOString(),
      onboarding_completed: false,
    });

    if (dbError) {
      console.error('[register] DB upsert error:', dbError);
    }

    // Create sankalpa record immediately
    await supabaseAdmin.from('sankalpa').upsert({
      user_id: authData.user.id,
      current_count: 0,
      longest_count: 0,
      vishrama_used_this_month: 0,
      sankalpa_started_at: new Date().toISOString(),
    });

    return res.status(201).json({
      success: true,
      data: {
        user: { id: authData.user.id, email, name },
        access_token: authData.session?.access_token,
        refresh_token: authData.session?.refresh_token,
      },
    });
  },
);

// ─── POST /auth/login ─────────────────────────────────────────────────────────
authRouter.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty(),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, error: 'Validation failed', details: errors.array() });
    }

    const { email, password } = req.body as { email: string; password: string };

    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });

    if (error || !data.user || !data.session) {
      return res.status(401).json({ success: false, error: 'Invalid email or password' });
    }

    // Fetch user profile
    const { data: profile } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', data.user.id)
      .single();

    return res.json({
      success: true,
      data: {
        user: profile ?? { id: data.user.id, email },
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
      },
    });
  },
);
