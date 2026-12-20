-- AccentScribe schema. Run once in Supabase Dashboard → SQL Editor (or `supabase db push`).
create extension if not exists "pgcrypto";

-- Profiles ---------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  status text not null default 'active',
  current_period_start timestamptz not null default now(),
  current_period_end timestamptz,
  stripe_customer_id text,
  stripe_subscription_id text,
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name')
    on conflict (id) do nothing;
  insert into public.subscriptions (user_id) values (new.id) on conflict (user_id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Backfill for users created before this migration
insert into public.profiles (id) select id from auth.users on conflict do nothing;
insert into public.subscriptions (user_id) select id from auth.users on conflict do nothing;

-- Product data -----------------------------------------------------------
create table if not exists public.transcripts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  file_path text not null,
  file_name text not null,
  file_size bigint,
  mime_type text,
  duration_seconds numeric,
  status text not null default 'processing' check (status in ('processing','completed','failed')),
  language text,
  accent text,
  transcript_text text,
  segments jsonb not null default '[]',
  speakers jsonb not null default '[]',
  summary text,
  topics jsonb not null default '[]',
  sentiment text,
  options jsonb not null default '{}',
  error text,
  created_at timestamptz not null default now()
);
create index if not exists transcripts_user_created on public.transcripts (user_id, created_at desc);

create table if not exists public.tts_generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  input_text text not null,
  voice text not null,
  file_path text not null,
  characters int not null,
  created_at timestamptz not null default now()
);
create index if not exists tts_user_created on public.tts_generations (user_id, created_at desc);

create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('stt_seconds','tts_chars')),
  amount numeric not null check (amount >= 0),
  ref_id uuid,
  created_at timestamptz not null default now()
);
create index if not exists usage_user_created on public.usage_events (user_id, created_at desc);

create table if not exists public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  first_name text not null, last_name text not null, email text not null,
  phone text, job_title text, company text, request_type text, message text,
  created_at timestamptz not null default now()
);
create table if not exists public.newsletter_subscribers (
  email text primary key, created_at timestamptz not null default now()
);
-- Stripe idempotency + audit (service role only; no policies = no client access)
create table if not exists public.payment_events (
  stripe_event_id text primary key,
  type text not null,
  user_id uuid,
  payload jsonb,
  created_at timestamptz not null default now()
);

-- Row Level Security -----------------------------------------------------
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.transcripts enable row level security;
alter table public.tts_generations enable row level security;
alter table public.usage_events enable row level security;
alter table public.contact_requests enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.payment_events enable row level security;

drop policy if exists "own profile read" on public.profiles;
drop policy if exists "own profile update" on public.profiles;
create policy "own profile read" on public.profiles for select to authenticated using (id = auth.uid());
create policy "own profile update" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Subscriptions: users may READ only. Writes happen via the verified Stripe webhook (service role).
drop policy if exists "own subscription read" on public.subscriptions;
create policy "own subscription read" on public.subscriptions for select to authenticated using (user_id = auth.uid());

drop policy if exists "own transcripts all" on public.transcripts;
create policy "own transcripts all" on public.transcripts for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "own tts all" on public.tts_generations;
create policy "own tts all" on public.tts_generations for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "own usage read" on public.usage_events;
drop policy if exists "own usage insert" on public.usage_events;
create policy "own usage read" on public.usage_events for select to authenticated using (user_id = auth.uid());
create policy "own usage insert" on public.usage_events for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "public contact insert" on public.contact_requests;
create policy "public contact insert" on public.contact_requests for insert to anon, authenticated with check (true);
drop policy if exists "public newsletter insert" on public.newsletter_subscribers;
create policy "public newsletter insert" on public.newsletter_subscribers for insert to anon, authenticated with check (true);

-- Storage ----------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('audio', 'audio', false, 15728640), ('speech', 'speech', false, 52428800)
on conflict (id) do nothing;

drop policy if exists "audio own all" on storage.objects;
create policy "audio own all" on storage.objects for all to authenticated
  using (bucket_id in ('audio','speech') and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id in ('audio','speech') and (storage.foldername(name))[1] = auth.uid()::text);
