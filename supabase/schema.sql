-- KanaGo Supabase Database Schema
-- Jalankan file ini di Supabase Dashboard -> SQL Editor (sebelum seed.sql)

create extension if not exists pgcrypto;

-- 1. Profil pengguna (terhubung ke Supabase Auth)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default 'Peserta KanaGo',
  nickname text,
  email text,
  preferred_theme text not null default 'light' check (preferred_theme in ('light', 'dark')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Pastikan kolom nickname ada jika tabel profiles sudah dibuat sebelumnya
alter table public.profiles add column if not exists nickname text;
update public.profiles set nickname = full_name where nickname is null;

create index if not exists idx_profiles_nickname_lower
  on public.profiles (lower(trim(nickname)));

create index if not exists idx_profiles_fullname_lower
  on public.profiles (lower(trim(full_name)));

-- 2. Progres belajar (huruf/kata/bunpo/kanji yang sudah hafal & skor kuis terbaik)
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  mastered_ids text[] not null default '{}',
  best_quiz_score integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 3. Riwayat tes JLPT N5 & N4 beserta sertifikat kelulusan
create table if not exists public.jlpt_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  level text not null check (level in ('n5', 'n4')),
  participant_name text not null,
  score_percent integer not null check (score_percent between 0 and 100),
  correct_count integer not null check (correct_count >= 0),
  total_questions integer not null check (total_questions > 0),
  passing_score integer not null check (passing_score between 0 and 100),
  passed boolean not null,
  duration_seconds integer not null check (duration_seconds >= 0),
  section_breakdown jsonb not null default '{}'::jsonb,
  certificate_code text unique,
  created_at timestamptz not null default now()
);

create index if not exists idx_jlpt_attempts_user_level
  on public.jlpt_attempts (user_id, level, created_at desc);

-- 4. Master data Kosakata
create table if not exists public.vocab_items (
  id text primary key,
  cat text not null,
  tone text not null check (tone in ('formal', 'kasual', 'sosmed')),
  jp text not null,
  romaji text not null,
  id_text text not null,
  note text not null,
  sort_order integer not null default 0
);

-- 5. Master data Bunpō & Grammar
create table if not exists public.grammar_items (
  id text primary key,
  level text not null check (level in ('shokyu', 'chukyu')),
  jlpt text not null,
  cat text not null,
  pattern text not null,
  romaji text not null,
  meaning text not null,
  connection text not null,
  explanation text not null,
  example_jp text not null,
  example_romaji text not null,
  example_id text not null,
  quiz_sentence text not null,
  quiz_answer text not null,
  quiz_distractors text[] not null,
  sort_order integer not null default 0
);

-- 6. Master data Kanji
create table if not exists public.kanji_items (
  id text primary key,
  level text not null check (level in ('easy', 'medium', 'hard')),
  jlpt text not null,
  cat text not null,
  char text not null,
  strokes integer not null,
  meaning text not null,
  onyomi text not null,
  kunyomi text not null,
  radical text not null,
  mnemonic text not null,
  example_jp text not null,
  example_romaji text not null,
  example_id text not null,
  speak_word text not null,
  sort_order integer not null default 0
);

-- 7. Bank Soal Tes JLPT N5 & N4
create table if not exists public.jlpt_questions (
  id text primary key,
  level text not null check (level in ('n5', 'n4')),
  section text not null,
  passage text,
  prompt text not null,
  options text[] not null,
  answer_index integer not null check (answer_index between 0 and 3),
  explain text not null,
  sort_order integer not null default 0
);

-- ==========================================
-- ROW LEVEL SECURITY (RLS)
-- ==========================================
alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;
alter table public.jlpt_attempts enable row level security;
alter table public.vocab_items enable row level security;
alter table public.grammar_items enable row level security;
alter table public.kanji_items enable row level security;
alter table public.jlpt_questions enable row level security;

-- Policies: profiles
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Policies: user_progress
drop policy if exists "Users can view own progress" on public.user_progress;
create policy "Users can view own progress"
  on public.user_progress for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own progress" on public.user_progress;
create policy "Users can insert own progress"
  on public.user_progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own progress" on public.user_progress;
create policy "Users can update own progress"
  on public.user_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Policies: jlpt_attempts
drop policy if exists "Users can view own jlpt attempts" on public.jlpt_attempts;
create policy "Users can view own jlpt attempts"
  on public.jlpt_attempts for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own jlpt attempts" on public.jlpt_attempts;
create policy "Users can insert own jlpt attempts"
  on public.jlpt_attempts for insert
  with check (auth.uid() = user_id);

-- Policies: master learning data (public read)
drop policy if exists "Public read vocab_items" on public.vocab_items;
create policy "Public read vocab_items"
  on public.vocab_items for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read grammar_items" on public.grammar_items;
create policy "Public read grammar_items"
  on public.grammar_items for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read kanji_items" on public.kanji_items;
create policy "Public read kanji_items"
  on public.kanji_items for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read jlpt_questions" on public.jlpt_questions;
create policy "Public read jlpt_questions"
  on public.jlpt_questions for select
  to anon, authenticated
  using (true);

-- ==========================================
-- TRIGGER OTOMATIS SAAT SIGNUP USER BARU
-- ==========================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text;
  v_nick text;
begin
  v_name := coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1), 'Peserta KanaGo');
  v_nick := coalesce(nullif(trim(new.raw_user_meta_data ->> 'nickname'), ''), v_name);

  insert into public.profiles (id, full_name, nickname, email)
  values (new.id, v_name, v_nick, new.email)
  on conflict (id) do update
    set full_name = excluded.full_name,
        nickname = coalesce(public.profiles.nickname, excluded.nickname),
        email = excluded.email;

  insert into public.user_progress (user_id, mastered_ids, best_quiz_score)
  values (new.id, '{}', 0)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ==========================================
-- RPC LOGIN PAKAI NAMA / NICKNAME & CEK NICKNAME
-- ==========================================
create or replace function public.resolve_login_email(identifier text)
returns text
language sql
security definer
set search_path = public
as $$
  select email
  from public.profiles
  where email is not null
    and (
      lower(trim(nickname)) = lower(trim(identifier))
      or lower(trim(full_name)) = lower(trim(identifier))
    )
  order by
    case when lower(trim(nickname)) = lower(trim(identifier)) then 0 else 1 end,
    updated_at desc
  limit 1;
$$;

grant execute on function public.resolve_login_email(text) to anon, authenticated;

create or replace function public.is_nickname_taken(candidate text, current_user_id uuid default null)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where lower(trim(nickname)) = lower(trim(candidate))
      and (current_user_id is null or id <> current_user_id)
  );
$$;

grant execute on function public.is_nickname_taken(text, uuid) to anon, authenticated;
