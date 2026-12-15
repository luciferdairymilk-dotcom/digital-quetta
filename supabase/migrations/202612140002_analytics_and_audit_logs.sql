-- Digital Quetta — Additive Audit History & Performance Indexes
-- Preserves all 10 core tables and existing RLS policies without breaking changes.

create table if not exists public.admin_activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users (id) on delete set null,
  action_type text not null,
  target_table text not null,
  target_id text,
  summary text not null,
  created_at timestamptz not null default now()
);

alter table public.admin_activity_logs enable row level security;

drop policy if exists "admin_activity_logs_admin_only" on public.admin_activity_logs;
create policy "admin_activity_logs_admin_only"
  on public.admin_activity_logs
  for all
  using (public.is_admin())
  with check (public.is_admin());

create index if not exists idx_admin_activity_logs_created
  on public.admin_activity_logs (created_at desc);

create index if not exists idx_city_updates_kind_pub_created
  on public.city_updates (kind, is_published, created_at desc);
