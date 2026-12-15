-- Digital Quetta — Additive Metadata Columns for Job Details & Breaking Ticker
-- Backward-compatible migration preserving all 10 tables and existing RLS policies.

alter table public.city_updates
  add column if not exists age_limit text,
  add column if not exists application_procedure text,
  add column if not exists is_breaking boolean not null default false;

create index if not exists idx_city_updates_breaking_pub
  on public.city_updates (is_breaking, is_published, created_at desc);
