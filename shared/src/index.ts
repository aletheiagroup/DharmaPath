// ─── User & Auth ─────────────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  name?: string;
  created_at: string;
  onboarding_completed: boolean;
}

export interface AuthResponse {
  user: User;
  access_token: string;
  refresh_token: string;
}

// ─── Paths & Chapters ────────────────────────────────────────────────────────

export type PathId = 'itihaasa' | 'puranas' | 'upanishads';

export interface Path {
  id: PathId;
  title: string;
  description: string;
  is_free: boolean;
  chapter_count: number;
}

export interface Chapter {
  id: string;
  path_id: PathId;
  title: string;
  order_index: number;
  manhwa_available: boolean;
}

// ─── Lessons ─────────────────────────────────────────────────────────────────

export interface Lesson {
  id: string;
  path_id: string;
  chapter_id: string;
  title: string;
  order_index: number;
  exercise_count: number;
  estimated_minutes: number;
}

// ─── Exercises ───────────────────────────────────────────────────────────────

export type ExerciseType =
  | 'shloka_translation'
  | 'character_matching'
  | 'story_sequencing'
  | 'fill_blank'
  | 'listening'
  | 'reflection'
  | 'moral_question';

export interface Exercise {
  id: string;
  lesson_id: string;
  type: ExerciseType;
  content_json: ExerciseContent;
  correct_answer_json?: CorrectAnswer;
  order_index: number;
}

// ─── Exercise Content Types ───────────────────────────────────────────────────

export interface ShlokaTranslationContent {
  shloka_text: string;
  shloka_transliteration: string;
  options: string[];
  hint?: string;
}

export interface CharacterMatchingContent {
  characters: Array<{ name: string; image_url?: string }>;
  descriptions: string[];
}

export interface StorySequencingContent {
  events: Array<{ id: string; text: string; image_url?: string }>;
  instructions: string;
}

export interface FillBlankContent {
  sentence: string;
  options: string[];
  context?: string;
}

export interface ListeningContent {
  audio_url: string;
  question: string;
  options: string[];
  transcript?: string;
}

export interface ReflectionContent {
  prompt: string;
  context?: string;
  min_words?: number;
}

export interface MoralQuestionContent {
  scenario: string;
  question: string;
  context?: string;
}

export type ExerciseContent =
  | ShlokaTranslationContent
  | CharacterMatchingContent
  | StorySequencingContent
  | FillBlankContent
  | ListeningContent
  | ReflectionContent
  | MoralQuestionContent;

export type CorrectAnswer = string | string[] | Record<string, string>;

// ─── User Progress ────────────────────────────────────────────────────────────

export type LessonStatus = 'locked' | 'available' | 'completed';

export interface UserProgress {
  id: string;
  user_id: string;
  lesson_id: string;
  status: LessonStatus;
  completed_at?: string;
  punya_earned: number;
}

export interface UserExerciseResponse {
  id: string;
  user_id: string;
  exercise_id: string;
  response_json: Record<string, unknown>;
  is_correct?: boolean;
  time_taken_seconds?: number;
  attempted_at: string;
}

// ─── Sankalpa (Streak) ───────────────────────────────────────────────────────

export interface Sankalpa {
  id: string;
  user_id: string;
  current_count: number;
  longest_count: number;
  last_practice_date?: string;
  vishrama_used_this_month: number;
  sankalpa_started_at: string;
}

/** Sacred milestones for Sankalpa */
export const SANKALPA_MILESTONES = [21, 40, 108] as const;
export type SankalpaMilestone = typeof SANKALPA_MILESTONES[number];

// ─── Dharmi (AI Tutor) ───────────────────────────────────────────────────────

export interface UserContext {
  sankalpa_day: number;
  current_lesson_id?: string;
  current_lesson_title?: string;
  recent_exercise_types?: ExerciseType[];
  recent_performance?: {
    correct: number;
    total: number;
  };
  punya_total?: number;
}

export interface DharmiMessageRequest {
  message: string;
  context: UserContext;
}

export interface DharmiMessageResponse {
  reply: string;
}

// ─── API Responses ────────────────────────────────────────────────────────────

export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiError {
  success: false;
  error: string;
  code?: string;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

// ─── Punya (Points) ──────────────────────────────────────────────────────────

export const PUNYA_VALUES = {
  lesson_complete: 10,
  perfect_lesson: 25,
  shloka_translation: 5,
  character_matching: 3,
  story_sequencing: 4,
  fill_blank: 3,
  listening: 4,
  reflection: 6,
  moral_question: 6,
} as const;
