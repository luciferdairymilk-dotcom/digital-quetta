import {
  CITY_QUICK_FACTS,
  EDUCATION_INSTITUTIONS,
  EMERGENCY_FACILITIES,
  EXPLORE_LOCATIONS,
  LOCAL_BUSINESSES,
  VERIFIED_CITY_UPDATES,
} from '../data/sampleCityData';
import {
  CityQuickFact,
  CityUpdate,
  EducationInstitution,
  EmergencyFacility,
  ExploreLocation,
  GlobalSearchResult,
  LocalBusiness,
  VerificationStatus,
} from '../types/city';
import { getSupabaseClient, getSupabaseConfig, SUPABASE_TABLES } from './supabaseClient';

export interface CityDirectoryBundle {
  updates: CityUpdate[];
  locations: ExploreLocation[];
  emergencyFacilities: EmergencyFacility[];
  institutions: EducationInstitution[];
  businesses: LocalBusiness[];
  cityFacts: CityQuickFact[];
  dataSourceMode: 'Verified Baseline (Local)' | 'Live Supabase (Connected)';
}

function resolveImage(imageKey?: string | null): string {
  switch (imageKey) {
    case 'hanna':
      return '/images/explore-hanna.jpg';
    case 'education':
      return '/images/education-civic.jpg';
    case 'hero':
      return '/images/quetta-hero.jpg';
    default:
      return '/images/explore-heritage.jpg';
  }
}

function mapSupabaseUpdate(row: Record<string, unknown>): CityUpdate {
  return {
    id: String(row.id),
    kind: (row.kind as CityUpdate['kind']) ?? 'news',
    title: String(row.title ?? ''),
    summary: String(row.summary ?? ''),
    body: String(row.body ?? ''),
    category: String(row.category ?? 'General'),
    organization: (row.organization as string | null) ?? null,
    location: String(row.location ?? 'Quetta, Balochistan'),
    qualification: (row.qualification as string | null) ?? null,
    eligibility: (row.eligibility as string | null) ?? null,
    publishedAt: (row.published_at as string | null) ?? null,
    deadline: (row.deadline as string | null) ?? null,
    deadlineDate: (row.deadline_date as string | null) ?? null,
    lastCheckedAt: String(row.last_checked_at ?? '').slice(0, 10) || '2026-12-13',
    sourceName: String(row.source_name ?? 'Official Source'),
    sourceUrl: String(row.source_url ?? '#'),
    verificationStatus: (row.verification_status as VerificationStatus) ?? 'verified',
    isFeatured: Boolean(row.is_featured),
    isTrending: Boolean(row.is_trending),
    isPublished: Boolean(row.is_published),
    createdByAi: Boolean(row.created_by_ai),
    imageUrl: resolveImage(row.image_key as string | null),
  };
}

export function getBaselineBundle(): CityDirectoryBundle {
  const cfg = getSupabaseConfig();
  return {
    updates: VERIFIED_CITY_UPDATES,
    locations: EXPLORE_LOCATIONS,
    emergencyFacilities: EMERGENCY_FACILITIES,
    institutions: EDUCATION_INSTITUTIONS,
    businesses: LOCAL_BUSINESSES,
    cityFacts: CITY_QUICK_FACTS,
    dataSourceMode: cfg.isConfigured ? 'Live Supabase (Connected)' : 'Verified Baseline (Local)',
  };
}

export async function fetchCityDirectory(): Promise<CityDirectoryBundle> {
  const baseline = getBaselineBundle();
  const supabase = getSupabaseClient();
  if (!supabase) return baseline;

  try {
    const [updatesRes, locRes, emgRes, eduRes, bizRes] = await Promise.all([
      supabase
        .from(SUPABASE_TABLES.CITY_UPDATES)
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false }),
      supabase.from(SUPABASE_TABLES.LOCATIONS).select('*').eq('is_published', true),
      supabase.from(SUPABASE_TABLES.EMERGENCY_SERVICES).select('*').eq('is_published', true),
      supabase.from(SUPABASE_TABLES.EDUCATIONAL_INSTITUTIONS).select('*').eq('is_published', true),
      supabase.from(SUPABASE_TABLES.BUSINESSES).select('*').eq('is_published', true),
    ]);

    const updates =
      updatesRes.data && updatesRes.data.length > 0
        ? updatesRes.data.map((r) => mapSupabaseUpdate(r as Record<string, unknown>))
        : baseline.updates;

    const locations: ExploreLocation[] =
      locRes.data && locRes.data.length > 0
        ? locRes.data.map((r: Record<string, unknown>) => ({
            id: String(r.id),
            name: String(r.name),
            category: r.category as ExploreLocation['category'],
            description: String(r.description),
            address: String(r.address),
            area: String(r.area),
            latitude: Number(r.latitude),
            longitude: Number(r.longitude),
            openingHours: String(r.opening_hours),
            contactNumber: (r.contact_number as string | undefined) ?? undefined,
            sourceName: String(r.source_name ?? ''),
            sourceUrl: String(r.source_url ?? '#'),
            verificationStatus: (r.verification_status as VerificationStatus) ?? 'verified',
            lastCheckedAt: String(r.last_checked_at ?? '').slice(0, 10),
            imageUrl: resolveImage(r.image_key as string | null),
            isFeatured: Boolean(r.is_featured),
          }))
        : baseline.locations;

    const emergencyFacilities: EmergencyFacility[] =
      emgRes.data && emgRes.data.length > 0
        ? emgRes.data.map((r: Record<string, unknown>) => ({
            id: String(r.id),
            name: String(r.name),
            category: r.category as EmergencyFacility['category'],
            description: String(r.description),
            address: String(r.address),
            phone: String(r.phone),
            availability: String(r.availability),
            is24Hours: Boolean(r.is_24_hours),
            sourceName: String(r.source_name ?? ''),
            sourceUrl: String(r.source_url ?? '#'),
            verificationStatus: (r.verification_status as VerificationStatus) ?? 'verified',
            lastCheckedAt: String(r.last_checked_at ?? '').slice(0, 10),
          }))
        : baseline.emergencyFacilities;

    const institutions: EducationInstitution[] =
      eduRes.data && eduRes.data.length > 0
        ? eduRes.data.map((r: Record<string, unknown>) => ({
            id: String(r.id),
            name: String(r.name),
            category: r.category as EducationInstitution['category'],
            description: String(r.description),
            address: String(r.address),
            contactInfo: String(r.contact_info),
            websiteUrl: String(r.website_url),
            admissionsStatus: String(r.admissions_status),
            admissionsAnnouncement: String(r.admissions_announcement),
            sourceName: String(r.source_name ?? ''),
            sourceUrl: String(r.source_url ?? '#'),
            verificationStatus: (r.verification_status as VerificationStatus) ?? 'verified',
            lastCheckedAt: String(r.last_checked_at ?? '').slice(0, 10),
            imageUrl: resolveImage(r.image_key as string | null),
          }))
        : baseline.institutions;

    const businesses: LocalBusiness[] =
      bizRes.data && bizRes.data.length > 0
        ? bizRes.data.map((r: Record<string, unknown>) => ({
            id: String(r.id),
            name: String(r.name),
            category: r.category as LocalBusiness['category'],
            description: String(r.description),
            address: String(r.address),
            contactNumber: String(r.contact_number),
            openingHours: String(r.opening_hours),
            websiteOrSocial: String(r.website_or_social),
            latitude: Number(r.latitude),
            longitude: Number(r.longitude),
            sourceName: String(r.source_name ?? ''),
            sourceUrl: String(r.source_url ?? '#'),
            verificationStatus: (r.verification_status as VerificationStatus) ?? 'verified',
            lastCheckedAt: String(r.last_checked_at ?? '').slice(0, 10),
            imageUrl: resolveImage(r.image_key as string | null),
            isFeatured: Boolean(r.is_featured),
          }))
        : baseline.businesses;

    return {
      updates,
      locations,
      emergencyFacilities,
      institutions,
      businesses,
      cityFacts: CITY_QUICK_FACTS,
      dataSourceMode: 'Live Supabase (Connected)',
    };
  } catch {
    return baseline;
  }
}

export function searchCityDirectory(
  query: string,
  bundle: CityDirectoryBundle = getBaselineBundle(),
): GlobalSearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: GlobalSearchResult[] = [];

  bundle.locations
    .filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.area.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q),
    )
    .forEach((item) => {
      results.push({
        id: `sr_loc_${item.id}`,
        title: item.name,
        subtitle: `${item.category} · ${item.area}`,
        type: 'Explore Quetta',
        targetRoute: `/explore?item=${item.id}`,
        targetId: item.id,
      });
    });

  bundle.emergencyFacilities
    .filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.address.toLowerCase().includes(q),
    )
    .forEach((item) => {
      results.push({
        id: `sr_emg_${item.id}`,
        title: item.name,
        subtitle: `${item.category} · ${item.phone}`,
        type: 'Healthcare & Emergency',
        targetRoute: `/emergency`,
        targetId: item.id,
      });
    });

  bundle.businesses
    .filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.address.toLowerCase().includes(q),
    )
    .forEach((item) => {
      results.push({
        id: `sr_biz_${item.id}`,
        title: item.name,
        subtitle: `${item.category} · ${item.openingHours}`,
        type: 'Local Business',
        targetRoute: `/businesses?item=${item.id}`,
        targetId: item.id,
      });
    });

  bundle.updates
    .filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        (item.organization ?? '').toLowerCase().includes(q),
    )
    .forEach((item) => {
      const routeMap: Record<CityUpdate['kind'], { type: GlobalSearchResult['type']; route: string }> = {
        news: { type: 'City News', route: `/news?item=${item.id}` },
        announcement: { type: 'City News', route: `/news?item=${item.id}` },
        job: { type: 'Jobs & Careers', route: `/jobs?item=${item.id}` },
        education: { type: 'Education', route: `/education` },
        scholarship: { type: 'Scholarships', route: `/scholarships?item=${item.id}` },
      };
      const target = routeMap[item.kind];
      results.push({
        id: `sr_upd_${item.id}`,
        title: item.title,
        subtitle: `${item.category} · ${item.sourceName}`,
        type: target.type,
        targetRoute: target.route,
        targetId: item.id,
      });
    });

  bundle.institutions
    .filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.admissionsAnnouncement.toLowerCase().includes(q),
    )
    .forEach((item) => {
      results.push({
        id: `sr_edu_${item.id}`,
        title: item.name,
        subtitle: `${item.category} · ${item.admissionsStatus}`,
        type: 'Education',
        targetRoute: `/education?item=${item.id}`,
        targetId: item.id,
      });
    });

  return results;
}
