import { supabaseAdmin } from '../../lib/supabase';
import { AppError } from '../../utils/appError';
import { logger } from '../../utils/logger';

export class UserService {
  static async getProfile(userId: string) {
    const start = process.hrtime();
    const { data: profile, error } = await supabaseAdmin
      .from('users')
      .select('id, email, name, created_at, onboarding_completed')
      .eq('id', userId)
      .single();

    const diff = process.hrtime(start);
    const duration = (diff[0] * 1e3 + diff[1] * 1e-6).toFixed(2);
    logger.info(`Fetched user profile in ${duration}ms`, { userId, duration });

    if (error || !profile) {
      throw new AppError('User profile not found', 404);
    }

    return profile;
  }

  static async getProgress(userId: string) {
    const start = process.hrtime();
    const { data: progress, error } = await supabaseAdmin
      .from('user_progress')
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false });

    if (error) {
      throw new AppError('Failed to fetch user progress', 500);
    }

    const diff = process.hrtime(start);
    const duration = (diff[0] * 1e3 + diff[1] * 1e-6).toFixed(2);
    logger.info(`Fetched user progress in ${duration}ms`, { userId, duration });

    const data = progress ?? [];
    const punyaTotal = data.reduce((sum: number, p: any) => sum + (p.punya_earned ?? 0), 0);
    const completedLessonCount = data.filter((p: any) => p.status === 'completed').length;

    return {
      progress: data,
      punya_total: punyaTotal,
      completed_lesson_count: completedLessonCount,
    };
  }
}
