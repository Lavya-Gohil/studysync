-- ============================================================
-- StudySync Migration — run this INSTEAD of the full schema.sql
-- Safe to run on existing database. Adds only what is new.
-- ============================================================

-- ── 1. New columns on profiles ──────────────────────────────
alter table public.profiles add column if not exists dob date;
alter table public.profiles add column if not exists country text not null default '';
alter table public.profiles add column if not exists state_region text not null default '';
alter table public.profiles add column if not exists student_id_url text;

-- ── 2. New columns on sessions ──────────────────────────────
alter table public.sessions add column if not exists country text not null default '';
alter table public.sessions add column if not exists state_region text not null default '';

-- ── 3. Replace the open sessions select policy with
--        a location-filtered one ──────────────────────────────
drop policy if exists "Sessions are viewable by everyone" on public.sessions;

create policy "Sessions visible within same location"
  on public.sessions for select
  using (
    -- Show if viewer has no location yet (still onboarding)
    (select country from public.profiles where id = auth.uid()) = ''
    or
    -- Show if session has no location set (legacy rows)
    country = ''
    or
    -- Show only if country + state match the viewer's profile
    (
      country = (select country from public.profiles where id = auth.uid())
      and state_region = (select state_region from public.profiles where id = auth.uid())
    )
  );

-- ── 4. Private storage bucket for student ID uploads ────────
insert into storage.buckets (id, name, public)
values ('student-verification', 'student-verification', false)
on conflict do nothing;

drop policy if exists "Users can upload their own student ID" on storage.objects;
create policy "Users can upload their own student ID"
  on storage.objects for insert
  with check (bucket_id = 'student-verification' and auth.uid()::text = (storage.foldername(name))[1]);

drop policy if exists "Users can view their own student ID" on storage.objects;
create policy "Users can view their own student ID"
  on storage.objects for select
  using (bucket_id = 'student-verification' and auth.uid()::text = (storage.foldername(name))[1]);
