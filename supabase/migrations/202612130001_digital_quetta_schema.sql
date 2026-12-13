-- Digital Quetta — Unified Production PostgreSQL Schema & Row Level Security
-- Shared single source of truth for Android (Kotlin/Compose) and Web (React/TypeScript)

create extension if not exists pgcrypto;

-- 1. User Profiles & Roles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'citizen' check (role in ('citizen', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    'citizen'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can update own non-role profile fields"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));

-- 2. Unified City Updates (News, Jobs, Education Notices, Scholarships, Civic Announcements)
create table if not exists public.city_updates (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('news', 'job', 'education', 'scholarship', 'announcement')),
  title text not null,
  summary text not null,
  body text not null,
  category text not null,
  organization text,
  location text default 'Quetta, Balochistan',
  qualification text,
  eligibility text,
  published_at text, -- Nullable when original publication date cannot be confirmed
  deadline text,     -- Nullable when ongoing or unconfirmed
  deadline_date date, -- Optional ISO date for automatic expiration marking
  last_checked_at timestamptz not null default now(),
  source_name text not null,
  source_url text not null,
  source_hash text not null unique, -- Prevents duplicate publishing
  verification_status text not null default 'pending_review'
    check (verification_status in ('verified', 'pending_review', 'unconfirmed_date', 'expired', 'rejected')),
  is_featured boolean not null default false,
  is_trending boolean not null default false,
  is_published boolean not null default false,
  created_by_ai boolean not null default false,
  image_key text default 'heritage',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_city_updates_kind_pub
  on public.city_updates (kind, is_published, created_at desc);

alter table public.city_updates enable row level security;

create policy "Public can read published updates"
  on public.city_updates for select
  using (is_published = true or public.is_admin());

create policy "Admins can insert updates"
  on public.city_updates for insert
  with check (public.is_admin());

create policy "Admins can update updates"
  on public.city_updates for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete updates"
  on public.city_updates for delete
  using (public.is_admin());

-- Automatic expiration marker function
create or replace function public.refresh_expired_city_updates()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  affected integer;
begin
  update public.city_updates
  set verification_status = 'expired',
      updated_at = now()
  where deadline_date is not null
    and deadline_date < current_date
    and verification_status <> 'expired';
  get diagnostics affected = row_count;
  return affected;
end;
$$;

-- 3. Locations Directory (Explore Quetta)
create table if not exists public.locations (
  id text primary key,
  name text not null,
  category text not null,
  description text not null,
  address text not null,
  area text not null,
  latitude double precision not null,
  longitude double precision not null,
  opening_hours text not null,
  contact_number text,
  source_name text not null,
  source_url text not null,
  verification_status text not null default 'verified',
  last_checked_at timestamptz not null default now(),
  image_key text default 'hanna',
  is_featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.locations enable row level security;

create policy "Public can read published locations"
  on public.locations for select
  using (is_published = true or public.is_admin());

create policy "Admins manage locations"
  on public.locations for all
  using (public.is_admin())
  with check (public.is_admin());

-- 4. Emergency & Healthcare Directory
create table if not exists public.emergency_services (
  id text primary key,
  name text not null,
  category text not null,
  description text not null,
  address text not null,
  phone text not null,
  availability text not null,
  is_24_hours boolean not null default false,
  source_name text not null,
  source_url text not null,
  verification_status text not null default 'verified',
  last_checked_at timestamptz not null default now(),
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.emergency_services enable row level security;

create policy "Public can read published emergency services"
  on public.emergency_services for select
  using (is_published = true or public.is_admin());

create policy "Admins manage emergency services"
  on public.emergency_services for all
  using (public.is_admin())
  with check (public.is_admin());

-- 5. Educational Institutions Directory
create table if not exists public.educational_institutions (
  id text primary key,
  name text not null,
  category text not null,
  description text not null,
  address text not null,
  contact_info text not null,
  website_url text not null,
  admissions_status text not null,
  admissions_announcement text not null,
  source_name text not null,
  source_url text not null,
  verification_status text not null default 'verified',
  last_checked_at timestamptz not null default now(),
  image_key text default 'education',
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.educational_institutions enable row level security;

create policy "Public can read published institutions"
  on public.educational_institutions for select
  using (is_published = true or public.is_admin());

create policy "Admins manage institutions"
  on public.educational_institutions for all
  using (public.is_admin())
  with check (public.is_admin());

-- 6. Local Businesses Directory
create table if not exists public.businesses (
  id text primary key,
  name text not null,
  category text not null,
  description text not null,
  address text not null,
  contact_number text not null,
  opening_hours text not null,
  website_or_social text not null,
  latitude double precision not null,
  longitude double precision not null,
  source_name text not null,
  source_url text not null,
  verification_status text not null default 'verified',
  last_checked_at timestamptz not null default now(),
  image_key text default 'heritage',
  is_featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.businesses enable row level security;

create policy "Public can read published businesses"
  on public.businesses for select
  using (is_published = true or public.is_admin());

create policy "Admins manage businesses"
  on public.businesses for all
  using (public.is_admin())
  with check (public.is_admin());

-- 7. Trusted AI Sources & Automation Config (Admin Only)
create table if not exists public.trusted_sources (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  url text not null unique,
  source_type text not null default 'rss' check (source_type in ('rss', 'html', 'portal')),
  default_kind text not null check (default_kind in ('news', 'job', 'education', 'scholarship', 'announcement')),
  default_category text not null,
  auto_publish boolean not null default false,
  enabled boolean not null default true,
  last_checked_at timestamptz,
  last_status text,
  last_error text,
  created_at timestamptz not null default now()
);

alter table public.trusted_sources enable row level security;

create policy "Admins manage trusted sources"
  on public.trusted_sources for all
  using (public.is_admin())
  with check (public.is_admin());

create table if not exists public.automation_settings (
  id integer primary key default 1 check (id = 1),
  ai_enabled boolean not null default true,
  check_frequency_minutes integer not null default 60 check (check_frequency_minutes between 15 and 1440),
  auto_publish_trusted boolean not null default true,
  updated_at timestamptz not null default now()
);

insert into public.automation_settings (id, ai_enabled, check_frequency_minutes, auto_publish_trusted)
values (1, true, 60, true)
on conflict (id) do nothing;

alter table public.automation_settings enable row level security;

create policy "Admins manage automation settings"
  on public.automation_settings for all
  using (public.is_admin())
  with check (public.is_admin());

-- 8. AI Run Logs (Admin Only)
create table if not exists public.ai_run_logs (
  id uuid primary key default gen_random_uuid(),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  status text not null default 'running' check (status in ('running', 'success', 'partial_error', 'skipped', 'failed')),
  sources_checked integer not null default 0,
  items_discovered integer not null default 0,
  items_published integer not null default 0,
  items_pending_review integer not null default 0,
  items_expired integer not null default 0,
  errors_summary text,
  details jsonb not null default '[]'::jsonb
);

alter table public.ai_run_logs enable row level security;

create policy "Admins read AI logs"
  on public.ai_run_logs for select
  using (public.is_admin());

-- 9. User Favorites
create table if not exists public.user_favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  item_type text not null check (item_type in ('location', 'business', 'update')),
  item_id text not null,
  created_at timestamptz not null default now(),
  unique (user_id, item_type, item_id)
);

alter table public.user_favorites enable row level security;

create policy "Users manage own favorites"
  on public.user_favorites for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 10. Enable Supabase Realtime for unified Android + Web live sync
do $$
begin
  alter publication supabase_realtime add table public.city_updates;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.locations;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.emergency_services;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.educational_institutions;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.businesses;
exception when duplicate_object then null;
end $$;
