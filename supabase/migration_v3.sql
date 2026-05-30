-- ============================================================
-- StudySync Migration v3 — presence & status system
-- Run in Supabase Dashboard → SQL Editor
-- ============================================================

alter table public.profiles add column if not exists status text not null default 'active'
  check (status in ('active', 'dnd', 'invisible'));

alter table public.profiles add column if not exists last_seen timestamptz not null default now();
