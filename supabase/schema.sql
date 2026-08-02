create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  email text not null,
  avatar_url text,
  xp integer not null default 0,
  level integer not null default 1,
  coins integer not null default 120,
  streak integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  content text,
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.likes (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(post_id, user_id)
);

create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  options jsonb not null,
  answer text not null,
  category text,
  created_at timestamptz not null default now()
);

create table if not exists public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  score integer not null default 0,
  total integer not null default 0,
  completed_at timestamptz not null default now()
);

create table if not exists public.leaderboard (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  score integer not null default 0,
  rank integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.badges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  earned_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  topic text not null,
  progress integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.likes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_results enable row level security;
alter table public.leaderboard enable row level security;
alter table public.badges enable row level security;
alter table public.notifications enable row level security;
alter table public.user_progress enable row level security;

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create policy profiles_select_own on public.profiles
  for select using (auth.uid() = id);
create policy profiles_update_own on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);
create policy profiles_insert_own on public.profiles
  for insert with check (auth.uid() = id);

create policy posts_select_public on public.posts
  for select using (true);
create policy posts_insert_own on public.posts
  for insert with check (auth.uid() = user_id);
create policy posts_update_own on public.posts
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy posts_delete_own on public.posts
  for delete using (auth.uid() = user_id);

create policy comments_select_public on public.comments
  for select using (true);
create policy comments_insert_own on public.comments
  for insert with check (auth.uid() = user_id);
create policy comments_update_own on public.comments
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy comments_delete_own on public.comments
  for delete using (auth.uid() = user_id);

create policy likes_select_public on public.likes
  for select using (true);
create policy likes_insert_own on public.likes
  for insert with check (auth.uid() = user_id);
create policy likes_delete_own on public.likes
  for delete using (auth.uid() = user_id);

create policy quiz_questions_select_public on public.quiz_questions
  for select using (true);

create policy quiz_results_select_own on public.quiz_results
  for select using (auth.uid() = user_id);
create policy quiz_results_insert_own on public.quiz_results
  for insert with check (auth.uid() = user_id);

create policy leaderboard_select_public on public.leaderboard
  for select using (true);

create policy badges_select_own on public.badges
  for select using (auth.uid() = user_id);
create policy badges_insert_own on public.badges
  for insert with check (auth.uid() = user_id);

create policy notifications_select_own on public.notifications
  for select using (auth.uid() = user_id);
create policy notifications_update_own on public.notifications
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy user_progress_select_own on public.user_progress
  for select using (auth.uid() = user_id);
create policy user_progress_insert_own on public.user_progress
  for insert with check (auth.uid() = user_id);
create policy user_progress_update_own on public.user_progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
