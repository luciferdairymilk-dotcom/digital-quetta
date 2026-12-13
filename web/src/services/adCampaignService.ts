import { AdPlacement, SponsoredCampaign } from '../types/city';
import { getSupabaseClient, SUPABASE_TABLES } from './supabaseClient';

const LOCAL_CAMPAIGNS_KEY = 'dq_local_ad_campaigns_v1';

function mapRowToCampaign(row: Record<string, unknown>): SponsoredCampaign {
  return {
    id: String(row.id),
    title: String(row.title ?? ''),
    sponsorName: String(row.sponsor_name ?? ''),
    summary: String(row.summary ?? ''),
    ctaLabel: String(row.cta_label ?? 'Learn More'),
    destinationUrl: String(row.destination_url ?? '#'),
    imageUrl: (row.image_url as string | null) ?? null,
    placement: (row.placement as AdPlacement) ?? 'homepage_banner',
    badgeLabel: row.badge_label === 'Advertisement' ? 'Advertisement' : 'Sponsored',
    startDate: (row.start_date as string | null) ?? null,
    endDate: (row.end_date as string | null) ?? null,
    isActive: Boolean(row.is_active),
    priority: Number(row.priority ?? 10),
    createdAt: (row.created_at as string | undefined) ?? undefined,
  };
}

export function isCampaignCurrentlyActive(campaign: SponsoredCampaign): boolean {
  if (!campaign.isActive) return false;
  const today = new Date().toISOString().slice(0, 10);
  if (campaign.startDate && campaign.startDate > today) return false;
  if (campaign.endDate && campaign.endDate < today) return false;
  return true;
}

export function readLocalPreviewCampaigns(): SponsoredCampaign[] {
  try {
    const raw = localStorage.getItem(LOCAL_CAMPAIGNS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SponsoredCampaign[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalPreviewCampaigns(list: SponsoredCampaign[]) {
  try {
    localStorage.setItem(LOCAL_CAMPAIGNS_KEY, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
}

export async function fetchActiveCampaigns(): Promise<SponsoredCampaign[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return readLocalPreviewCampaigns().filter(isCampaignCurrentlyActive);
  }

  try {
    const { data, error } = await supabase
      .from(SUPABASE_TABLES.SPONSORED_CAMPAIGNS)
      .select('*')
      .eq('is_active', true)
      .order('priority', { ascending: false });

    if (error || !data) {
      return [];
    }
    return data.map((r) => mapRowToCampaign(r as Record<string, unknown>)).filter(isCampaignCurrentlyActive);
  } catch {
    return [];
  }
}

export async function fetchAllCampaignsForAdmin(): Promise<SponsoredCampaign[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return readLocalPreviewCampaigns();
  }

  const { data } = await supabase
    .from(SUPABASE_TABLES.SPONSORED_CAMPAIGNS)
    .select('*')
    .order('priority', { ascending: false })
    .order('created_at', { ascending: false });

  return (data ?? []).map((r) => mapRowToCampaign(r as Record<string, unknown>));
}

export const AD_PLACEMENT_LABELS: Record<AdPlacement, string> = {
  homepage_banner: 'Homepage Top Banner',
  news_jobs_banner: 'Mid-Page News & Jobs Banner',
  sponsored_business: 'Sponsored Local Business Card',
  footer_promo: 'Footer Promotional Placement',
};
