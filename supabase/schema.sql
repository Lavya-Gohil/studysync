-- ============================================================
-- StudySync Database Schema
-- Run this in Supabase Dashboard → SQL Editor
-- ============================================================

-- ===== PROFILES (extends auth.users) =====
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text,
  full_name text not null default '',
  age integer,
  college text not null default '',
  course text not null default '',
  year_of_study integer,
  subjects text[] not null default '{}',
  bio text not null default '',
  avatar_url text,
  verification_status text not null default 'none'
    check (verification_status in ('none', 'pending', 'verified', 'rejected')),
  study_streak integer not null default 0,
  completed_sessions integer not null default 0,
  onboarding_complete boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

-- RLS for profiles
alter table public.profiles enable row level security;

create policy "Profiles are viewable by everyone"
  on public.profiles for select using (true);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- ===== SESSIONS =====
create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  host_id uuid references public.profiles(id) on delete cascade not null,
  subject text not null,
  session_type text not null check (session_type in ('in-person', 'online')),
  location_name text,
  location_lat double precision,
  location_lng double precision,
  start_time timestamptz not null,
  end_time timestamptz not null,
  max_participants integer not null default 4,
  current_participants integer not null default 1,
  study_vibe text not null check (study_vibe in (
    'silent-study', 'pomodoro', 'group-discussion',
    'coding-session', 'exam-prep', 'casual-study'
  )),
  description text,
  status text not null default 'upcoming'
    check (status in ('upcoming', 'active', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

alter table public.sessions enable row level security;

create policy "Sessions are viewable by everyone"
  on public.sessions for select using (true);

create policy "Authenticated users can create sessions"
  on public.sessions for insert
  with check (auth.uid() = host_id);

create policy "Hosts can update their sessions"
  on public.sessions for update
  using (auth.uid() = host_id);

create policy "Hosts can delete their sessions"
  on public.sessions for delete
  using (auth.uid() = host_id);

-- ===== SESSION INTERESTS =====
create table if not exists public.session_interests (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references public.sessions(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  created_at timestamptz not null default now(),
  unique(session_id, user_id)
);

alter table public.session_interests enable row level security;

create policy "Interests are viewable by everyone"
  on public.session_interests for select using (true);

create policy "Authenticated users can express interest"
  on public.session_interests for insert
  with check (auth.uid() = user_id);

create policy "Users can remove their own interest"
  on public.session_interests for delete
  using (auth.uid() = user_id);

-- ===== SESSION PARTICIPANTS =====
create table if not exists public.session_participants (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references public.sessions(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  joined_at timestamptz not null default now(),
  unique(session_id, user_id)
);

alter table public.session_participants enable row level security;

create policy "Participants are viewable by everyone"
  on public.session_participants for select using (true);

create policy "Authenticated users can join sessions"
  on public.session_participants for insert
  with check (auth.uid() = user_id);

create policy "Users can leave sessions"
  on public.session_participants for delete
  using (auth.uid() = user_id);

-- ===== MESSAGES =====
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references public.sessions(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  content text not null,
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

create policy "Messages are viewable by everyone"
  on public.messages for select using (true);

create policy "Authenticated users can send messages"
  on public.messages for insert
  with check (auth.uid() = user_id);

-- Enable Realtime on messages and sessions
alter publication supabase_realtime add table public.messages;
alter publication supabase_realtime add table public.sessions;
alter publication supabase_realtime add table public.session_interests;

-- ===== NOTIFICATIONS =====
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  type text not null check (type in (
    'session_accepted', 'new_interest', 'session_reminder', 'new_message'
  )),
  title text not null,
  body text not null,
  data jsonb not null default '{}',
  read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.notifications enable row level security;

create policy "Users can view their own notifications"
  on public.notifications for select
  using (auth.uid() = user_id);

create policy "Users can mark notifications read"
  on public.notifications for update
  using (auth.uid() = user_id);

-- ===== STORAGE BUCKETS =====
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict do nothing;

create policy "Avatars are publicly viewable"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "Authenticated users can upload avatar"
  on storage.objects for insert
  with check (bucket_id = 'avatars' and auth.role() = 'authenticated');

create policy "Users can update their own avatar"
  on storage.objects for update
  using (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);
