-- ACCA FA Cloud, step 1: accounts and progress sync. Paste into Supabase → SQL Editor → Run.
-- Every row belongs to one user; Row Level Security lets a user read and write only their own rows.

-- Latest merged progress per user (the app merges local + cloud, so nothing is lost on either side).
create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Append-only log of every answer: the source for fair leaderboard points and analytics later.
create table if not exists public.attempts (
  id uuid primary key,                 -- generated on the device, so retries never duplicate
  user_id uuid not null references auth.users (id) on delete cascade,
  qid text not null,
  ok boolean not null,
  sure boolean,
  at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists attempts_user_at on public.attempts (user_id, at);

alter table public.progress enable row level security;
alter table public.attempts enable row level security;

drop policy if exists "own progress" on public.progress;
create policy "own progress" on public.progress for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own attempts read" on public.attempts;
create policy "own attempts read" on public.attempts for select using (auth.uid() = user_id);
drop policy if exists "own attempts insert" on public.attempts;
create policy "own attempts insert" on public.attempts for insert with check (auth.uid() = user_id);
-- no update/delete policy: the attempts log cannot be rewritten from the app

-- Realtime: the other device hears about new progress immediately.
do $$ begin
  alter publication supabase_realtime add table public.progress;
exception when duplicate_object then null; end $$;

-- FR (F7) trainer: same account, separate progress row (its attempts go to public.attempts with qid prefix 'f7:').
create table if not exists public.progress_f7 (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.progress_f7 enable row level security;
drop policy if exists "own progress f7" on public.progress_f7;
create policy "own progress f7" on public.progress_f7 for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
do $$ begin
  alter publication supabase_realtime add table public.progress_f7;
exception when duplicate_object then null; end $$;

-- НСБУ trainer: same account, separate progress row (its attempts go to public.attempts with qid prefix 'nsbu:').
create table if not exists public.progress_nsbu (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.progress_nsbu enable row level security;
drop policy if exists "own progress nsbu" on public.progress_nsbu;
create policy "own progress nsbu" on public.progress_nsbu for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
do $$ begin
  alter publication supabase_realtime add table public.progress_nsbu;
exception when duplicate_object then null; end $$;

-- SQL trainer: same account, separate progress row (its attempts go to public.attempts with qid prefix 'sql:').
create table if not exists public.progress_sql (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.progress_sql enable row level security;
drop policy if exists "own progress sql" on public.progress_sql;
create policy "own progress sql" on public.progress_sql for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
do $$ begin
  alter publication supabase_realtime add table public.progress_sql;
exception when duplicate_object then null; end $$;
