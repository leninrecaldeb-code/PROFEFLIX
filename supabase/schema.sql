-- PROFEFLIX — Esquema SQL para Supabase (PostgreSQL)
-- Ejecuta este script en el SQL Editor de tu proyecto Supabase.

create table if not exists public.profiles (
  id text primary key,
  name text not null,
  email text not null,
  role text not null check (role in ('student', 'admin')),
  cohort text not null,
  avatar_url text,
  progress_label text not null default '0% (0/18 cr.)',
  status text not null default 'Activo' check (status in ('Activo', 'Pendiente')),
  created_at timestamptz not null default now()
);

create table if not exists public.courses (
  id text primary key,
  title text not null,
  subtitle text not null,
  description text not null,
  category text not null,
  image_url text not null,
  progress integer not null default 0,
  status text not null default 'in-progress' check (status in ('in-progress', 'completed')),
  lesson_label text not null,
  remaining_label text not null,
  next_label text not null,
  modules_count integer not null default 1,
  affinity integer,
  final_grade integer,
  target_route text not null default 'player',
  featured_in_continue boolean not null default false,
  featured_in_recommended boolean not null default false,
  modules_summary text not null default '',
  views_summary text not null default '',
  admin_status text not null default 'Publicado' check (admin_status in ('Publicado', 'En revisión')),
  created_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id text primary key,
  course_id text not null references public.courses(id) on delete cascade,
  number integer not null,
  title text not null,
  duration text not null,
  duration_seconds integer not null,
  description text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  id text primary key,
  profile_id text not null references public.profiles(id) on delete cascade,
  lesson_id text not null references public.lessons(id) on delete cascade,
  saved_seconds integer not null default 0,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (profile_id, lesson_id)
);

create table if not exists public.quiz_results (
  id text primary key,
  profile_id text not null references public.profiles(id) on delete cascade,
  lesson_id text not null,
  score_pct integer not null,
  correct_count integer not null,
  total_questions integer not null,
  answers jsonb not null default '{}'::jsonb,
  achievement_level text not null,
  completed_at timestamptz not null default now(),
  unique (profile_id, lesson_id)
);

create table if not exists public.lesson_chat_messages (
  id text primary key,
  lesson_id text not null,
  sender text not null,
  is_tutor boolean not null default false,
  time_label text not null,
  text text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_modules (
  id text primary key,
  title text not null,
  course_name text not null,
  lessons_count text not null,
  completion_rate text not null default '80%',
  status text not null default 'Publicado' check (status in ('Publicado', 'En revisión')),
  created_at timestamptz not null default now()
);

create table if not exists public.admin_videos (
  id text primary key,
  title text not null,
  module_name text not null,
  duration text not null,
  retention text not null default '85% • 64 h',
  status text not null default 'Publicado' check (status in ('Publicado', 'En revisión')),
  created_at timestamptz not null default now()
);

-- Índices para consultas frecuentes
create index if not exists idx_lesson_progress_profile on public.lesson_progress(profile_id);
create index if not exists idx_quiz_results_profile on public.quiz_results(profile_id);
create index if not exists idx_chat_messages_lesson on public.lesson_chat_messages(lesson_id);

-- Habilitar Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.quiz_results enable row level security;
alter table public.lesson_chat_messages enable row level security;
alter table public.admin_modules enable row level security;
alter table public.admin_videos enable row level security;

-- Políticas de acceso para cliente PROFEFLIX (ajusta según tu esquema de Auth si habilitas Supabase Auth)
drop policy if exists "profeflix_profiles_all" on public.profiles;
create policy "profeflix_profiles_all" on public.profiles for all using (true) with check (true);

drop policy if exists "profeflix_courses_all" on public.courses;
create policy "profeflix_courses_all" on public.courses for all using (true) with check (true);

drop policy if exists "profeflix_lessons_all" on public.lessons;
create policy "profeflix_lessons_all" on public.lessons for all using (true) with check (true);

drop policy if exists "profeflix_lesson_progress_all" on public.lesson_progress;
create policy "profeflix_lesson_progress_all" on public.lesson_progress for all using (true) with check (true);

drop policy if exists "profeflix_quiz_results_all" on public.quiz_results;
create policy "profeflix_quiz_results_all" on public.quiz_results for all using (true) with check (true);

drop policy if exists "profeflix_chat_all" on public.lesson_chat_messages;
create policy "profeflix_chat_all" on public.lesson_chat_messages for all using (true) with check (true);

drop policy if exists "profeflix_admin_modules_all" on public.admin_modules;
create policy "profeflix_admin_modules_all" on public.admin_modules for all using (true) with check (true);

drop policy if exists "profeflix_admin_videos_all" on public.admin_videos;
create policy "profeflix_admin_videos_all" on public.admin_videos for all using (true) with check (true);
