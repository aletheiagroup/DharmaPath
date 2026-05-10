import { create } from 'zustand';
import { User, Sankalpa, UserProgress } from '@dharmapath/shared';

// ─── Auth Store ───────────────────────────────────────────────────────────────

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  setAuth: (user, accessToken) => set({ user, accessToken, isAuthenticated: true }),
  clearAuth: () => set({ user: null, accessToken: null, isAuthenticated: false }),
}));

// ─── Sankalpa Store ───────────────────────────────────────────────────────────

interface SankalpaState {
  sankalpa: Sankalpa | null;
  setSankalpa: (s: Sankalpa) => void;
  clearSankalpa: () => void;
}

export const useSankalpaStore = create<SankalpaState>((set) => ({
  sankalpa: null,
  setSankalpa: (sankalpa) => set({ sankalpa }),
  clearSankalpa: () => set({ sankalpa: null }),
}));

// ─── Progress Store ───────────────────────────────────────────────────────────

interface ProgressState {
  progress: UserProgress[];
  punyaTotal: number;
  setProgress: (progress: UserProgress[], punyaTotal: number) => void;
  markLessonComplete: (lessonId: string, punyaEarned: number) => void;
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  progress: [],
  punyaTotal: 0,

  setProgress: (progress, punyaTotal) => set({ progress, punyaTotal }),

  markLessonComplete: (lessonId, punyaEarned) => {
    const updated = get().progress.map((p) =>
      p.lesson_id === lessonId
        ? { ...p, status: 'completed' as const, completed_at: new Date().toISOString(), punya_earned: punyaEarned }
        : p,
    );
    set({ progress: updated, punyaTotal: get().punyaTotal + punyaEarned });
  },
}));

// ─── Lesson Store (active lesson session) ────────────────────────────────────

interface ActiveLessonState {
  lessonId: string | null;
  exerciseIndex: number;
  responses: Record<string, unknown>;
  startLesson: (lessonId: string) => void;
  recordResponse: (exerciseId: string, response: unknown) => void;
  nextExercise: () => void;
  resetLesson: () => void;
}

export const useActiveLessonStore = create<ActiveLessonState>((set) => ({
  lessonId: null,
  exerciseIndex: 0,
  responses: {},

  startLesson: (lessonId) => set({ lessonId, exerciseIndex: 0, responses: {} }),

  recordResponse: (exerciseId, response) =>
    set((state) => ({
      responses: { ...state.responses, [exerciseId]: response },
    })),

  nextExercise: () => set((state) => ({ exerciseIndex: state.exerciseIndex + 1 })),

  resetLesson: () => set({ lessonId: null, exerciseIndex: 0, responses: {} }),
}));
