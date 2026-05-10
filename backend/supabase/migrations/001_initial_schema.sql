-- ============================================================
-- DharmaPath — Supabase Migration
-- 001_initial_schema.sql
-- ============================================================
-- Run in Supabase SQL editor or via supabase db push

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ─── users ────────────────────────────────────────────────────────────────────
create table if not exists public.users (
  id          uuid primary key default gen_random_uuid(),
  email       text unique not null,
  name        text,
  created_at  timestamptz default now(),
  onboarding_completed boolean default false
);

-- ─── chapters ─────────────────────────────────────────────────────────────────
create table if not exists public.chapters (
  id               text primary key,
  path_id          text not null,
  title            text not null,
  order_index      integer not null,
  manhwa_available boolean default false
);

-- ─── lessons ──────────────────────────────────────────────────────────────────
create table if not exists public.lessons (
  id                text primary key,
  path_id           text not null,
  chapter_id        text references public.chapters(id),
  title             text not null,
  order_index       integer not null,
  exercise_count    integer default 0,
  estimated_minutes integer default 5
);

-- ─── exercises ────────────────────────────────────────────────────────────────
create table if not exists public.exercises (
  id                  text primary key,
  lesson_id           text references public.lessons(id),
  type                text not null check (type in (
                        'shloka_translation',
                        'character_matching',
                        'story_sequencing',
                        'fill_blank',
                        'listening',
                        'reflection',
                        'moral_question'
                      )),
  content_json        jsonb not null,
  correct_answer_json jsonb,
  order_index         integer not null
);

-- ─── user_progress ────────────────────────────────────────────────────────────
create table if not exists public.user_progress (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid references public.users(id) on delete cascade,
  lesson_id    text references public.lessons(id),
  status       text not null check (status in ('locked', 'available', 'completed')),
  completed_at timestamptz,
  punya_earned integer default 0,
  unique (user_id, lesson_id)
);

-- ─── sankalpa ─────────────────────────────────────────────────────────────────
create table if not exists public.sankalpa (
  id                        uuid primary key default gen_random_uuid(),
  user_id                   uuid references public.users(id) on delete cascade unique,
  current_count             integer default 0,
  longest_count             integer default 0,
  last_practice_date        date,
  vishrama_used_this_month  integer default 0,
  sankalpa_started_at       timestamptz default now()
);

-- ─── user_exercise_responses ──────────────────────────────────────────────────
create table if not exists public.user_exercise_responses (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid references public.users(id) on delete cascade,
  exercise_id         text references public.exercises(id),
  response_json       jsonb,
  is_correct          boolean,
  time_taken_seconds  integer,
  attempted_at        timestamptz default now()
);

-- ─── Row Level Security ───────────────────────────────────────────────────────
alter table public.users enable row level security;
alter table public.user_progress enable row level security;
alter table public.sankalpa enable row level security;
alter table public.user_exercise_responses enable row level security;
-- chapters, lessons, exercises are read-only public content (no RLS needed for reads)

-- Users can only read/update their own row
create policy "users: own row" on public.users
  for all using (auth.uid() = id);

-- Users can read/write their own progress
create policy "progress: own rows" on public.user_progress
  for all using (auth.uid() = user_id);

-- Users can read/write their own sankalpa
create policy "sankalpa: own row" on public.sankalpa
  for all using (auth.uid() = user_id);

-- Users can read/insert their own exercise responses
create policy "responses: own rows" on public.user_exercise_responses
  for all using (auth.uid() = user_id);

-- ─── Indexes ──────────────────────────────────────────────────────────────────
create index if not exists idx_user_progress_user_id on public.user_progress(user_id);
create index if not exists idx_user_progress_lesson_id on public.user_progress(lesson_id);
create index if not exists idx_exercises_lesson_id on public.exercises(lesson_id);
create index if not exists idx_lessons_chapter_id on public.lessons(chapter_id);
create index if not exists idx_lessons_path_id on public.lessons(path_id);
create index if not exists idx_chapters_path_id on public.chapters(path_id);
create index if not exists idx_responses_user_id on public.user_exercise_responses(user_id);
create index if not exists idx_responses_exercise_id on public.user_exercise_responses(exercise_id);

-- ─── Seed: Itihaasa Path — 7 Chapters ────────────────────────────────────────
insert into public.chapters (id, path_id, title, order_index, manhwa_available) values
  ('ch-01', 'itihaasa', 'The Kuru Dynasty', 1, false),
  ('ch-02', 'itihaasa', 'The Princes of Hastinapura', 2, false),
  ('ch-03', 'itihaasa', 'The Dice Game', 3, false),
  ('ch-04', 'itihaasa', 'The Forest Years', 4, false),
  ('ch-05', 'itihaasa', 'The Year of Incognito', 5, false),
  ('ch-06', 'itihaasa', 'The Bhagavad Gita', 6, false),
  ('ch-07', 'itihaasa', 'Kurukshetra', 7, false)
on conflict (id) do nothing;

-- ─── Seed: Chapter 1 Lessons (6 lessons × 7 exercises = 42 per chapter) ───────
insert into public.lessons (id, path_id, chapter_id, title, order_index, exercise_count, estimated_minutes) values
  ('les-01-01', 'itihaasa', 'ch-01', 'Shantanu and the Ganga', 1, 6, 7),
  ('les-01-02', 'itihaasa', 'ch-01', 'The Vow of Bhishma', 2, 6, 8),
  ('les-01-03', 'itihaasa', 'ch-01', 'The Throne of Hastinapura', 3, 6, 6),
  ('les-01-04', 'itihaasa', 'ch-01', 'Satyavati's Bargain', 4, 6, 7),
  ('les-01-05', 'itihaasa', 'ch-01', 'The Sons of Vichitravirya', 5, 6, 6),
  ('les-01-06', 'itihaasa', 'ch-01', 'Vyasa and the Birth of Knowledge', 6, 6, 7)
on conflict (id) do nothing;
