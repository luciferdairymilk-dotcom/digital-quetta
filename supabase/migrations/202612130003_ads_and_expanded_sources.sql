-- Digital Quetta — Additive Migration 0003
-- Adds responsive Sponsored Campaigns / Advertising table with RLS
-- and expands Trusted Sources across provincial, federal, utility, traffic, and news portals.

create table if not exists public.sponsored_campaigns (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  sponsor_name text not null,
  summary text not null,
  cta_label text not null default 'Learn More',
  destination_url text not null,
  image_url text,
  placement text not null check (
    placement in (
      'homepage_banner',
      'news_jobs_banner',
      'sponsored_business',
      'footer_promo'
    )
  ),
  badge_label text not null default 'Sponsored' check (
    badge_label in ('Sponsored', 'Advertisement')
  ),
  start_date date,
  end_date date,
  is_active boolean not null default true,
  priority integer not null default 10,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_sponsored_campaigns_active
  on public.sponsored_campaigns (placement, is_active, priority desc);

alter table public.sponsored_campaigns enable row level security;

create policy "Public can read active campaigns within schedule"
  on public.sponsored_campaigns for select
  using (
    (
      is_active = true
      and (start_date is null or start_date <= current_date)
      and (end_date is null or end_date >= current_date)
    )
    or public.is_admin()
  );

create policy "Admins manage sponsored campaigns"
  on public.sponsored_campaigns for all
  using (public.is_admin())
  with check (public.is_admin());

do $$
begin
  alter publication supabase_realtime add table public.sponsored_campaigns;
exception when duplicate_object then null;
end $$;

-- Expand curated trusted official & news sources for Digital Quetta AI Collector
insert into public.trusted_sources (name, url, source_type, default_kind, default_category, auto_publish, enabled)
values
  ('Sardar Bahadur Khan Women''s University (SBKWU)', 'https://www.sbkwu.edu.pk/', 'portal', 'education', 'Universities', true, true),
  ('Bolan University of Medical & Health Sciences (BUMHS)', 'http://www.bumhs.edu.pk/', 'portal', 'education', 'Universities', true, true),
  ('Federal Public Service Commission (FPSC)', 'https://www.fpsc.gov.pk/', 'portal', 'job', 'Federal / Forces', true, true),
  ('National Job Portal (NJP Pakistan)', 'https://njp.gov.pk/', 'portal', 'job', 'Government Jobs', false, true),
  ('Punjab Public Service Commission (PPSC Reference)', 'https://www.ppsc.gop.pk/', 'portal', 'job', 'Government Jobs', false, false),
  ('Pakistan Meteorological Department (PMD)', 'https://www.pmd.gov.pk/', 'portal', 'announcement', 'Weather', true, true),
  ('National Highways & Motorway Police (NHMP)', 'https://nhmp.gov.pk/', 'portal', 'announcement', 'Traffic', true, true),
  ('PDMA Balochistan Disaster Management', 'https://pdma.gob.pk/', 'portal', 'announcement', 'Emergency Alerts', true, true),
  ('MERC 1122 Balochistan Emergency Response', 'https://erc1122.com.pk/', 'portal', 'announcement', 'Emergency Alerts', true, true),
  ('Dawn Pakistan News RSS', 'https://www.dawn.com/feeds/home', 'rss', 'news', 'News', false, true),
  ('The Express Tribune Pakistan RSS', 'https://tribune.com.pk/feed/home', 'rss', 'news', 'News', false, true),
  ('ProPakistani Tech & Business Feed', 'https://propakistani.pk/feed/', 'rss', 'news', 'Technology', false, true)
on conflict (url) do nothing;
