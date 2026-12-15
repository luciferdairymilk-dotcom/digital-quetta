import {
  CITY_QUICK_FACTS,
  EDUCATION_INSTITUTIONS,
  EMERGENCY_FACILITIES,
  EXPLORE_LOCATIONS,
  LOCAL_BUSINESSES,
  SUPPLEMENTAL_PULSE_CHANNELS,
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
  QuettaPulseCategory,
  QuettaPulseItem,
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

export function inferUpdatePoster(
  kind: CityUpdate['kind'],
  category: string,
  title: string,
): string {
  const cat = category.toLowerCase();
  const txt = `${cat} ${title.toLowerCase()}`;
  if (txt.includes('emergency') || txt.includes('1122') || txt.includes('pdma') || txt.includes('gas leakage') || txt.includes('explosion') || txt.includes('rescue')) {
    return '/images/categories/emergency.svg';
  }
  if (txt.includes('polio') || txt.includes('hospital') || txt.includes('health') || txt.includes('medical') || txt.includes('clinic')) {
    return '/images/editorial/health-clinic.jpg';
  }
  if (txt.includes('cricket') || txt.includes('stadium') || txt.includes('sport') || txt.includes('tournament')) {
    return '/images/editorial/cricket-quetta.jpg';
  }
  if (txt.includes('qesco') || txt.includes('electric') || txt.includes('220kv') || txt.includes('feeder') || txt.includes('power') || txt.includes('grid')) {
    return '/images/editorial/qesco-grid.jpg';
  }
  if (txt.includes('traffic') || txt.includes('flyover') || txt.includes('n-25') || txt.includes('highway') || txt.includes('road')) {
    return '/images/editorial/infra-flyover.jpg';
  }
  if (txt.includes('buitems') || txt.includes('uob') || txt.includes('sbkwu') || txt.includes('university')) {
    return '/images/education-civic.jpg';
  }
  if (kind === 'education' || kind === 'scholarship' || cat.includes('educat') || cat.includes('scholar')) {
    return '/images/categories/education.svg';
  }
  if (txt.includes('bpsc') || txt.includes('fpsc') || txt.includes('njp') || kind === 'job' || cat.includes('job') || cat.includes('career')) {
    return '/images/editorial/civic-secretariat.jpg';
  }
  if (txt.includes('water') || txt.includes('wasa') || txt.includes('phed')) {
    return '/images/categories/water.svg';
  }
  if (txt.includes('weather') || txt.includes('rain') || txt.includes('snow') || txt.includes('frost') || txt.includes('pmd')) {
    return '/images/categories/weather.svg';
  }
  if (txt.includes('tech') || txt.includes('software') || txt.includes('digital') || txt.includes('oric')) {
    return '/images/categories/technology.svg';
  }
  if (txt.includes('business') || txt.includes('market') || txt.includes('trade')) {
    return '/images/explore-bazaar.jpg';
  }
  if (txt.includes('event') || txt.includes('culture') || txt.includes('seminar')) {
    return '/images/categories/events.svg';
  }
  if (kind === 'announcement' || cat.includes('gov') || cat.includes('notice')) {
    return '/images/editorial/civic-secretariat.jpg';
  }
  return '/images/editorial/civic-secretariat.jpg';
}

function isSafeImageUrl(url?: string | null): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed.startsWith('https://') || trimmed.startsWith('/');
}

function resolveImage(imageKey?: string | null): string {
  switch (imageKey) {
    case 'hanna':
      return '/images/explore-hanna.jpg';
    case 'education-campus':
      return '/images/education-civic.jpg';
    case 'education':
      return '/images/categories/education.svg';
    case 'murdar':
      return '/images/quetta-murdar.jpg';
    case 'ziarat':
      return '/images/explore-ziarat.jpg';
    case 'bazaar':
      return '/images/explore-bazaar.jpg';
    case 'hero':
      return '/images/quetta-hero.jpg';
    case 'infra-flyover':
      return '/images/editorial/infra-flyover.jpg';
    case 'qesco-grid':
      return '/images/editorial/qesco-grid.jpg';
    case 'health-clinic':
      return '/images/editorial/health-clinic.jpg';
    case 'cricket-quetta':
      return '/images/editorial/cricket-quetta.jpg';
    case 'civic-secretariat':
      return '/images/editorial/civic-secretariat.jpg';
    case 'gov':
      return '/images/editorial/civic-secretariat.jpg';
    case 'jobs':
      return '/images/categories/jobs.svg';
    case 'health':
      return '/images/editorial/health-clinic.jpg';
    case 'sports':
      return '/images/editorial/cricket-quetta.jpg';
    case 'traffic':
      return '/images/editorial/infra-flyover.jpg';
    case 'weather':
      return '/images/categories/weather.svg';
    case 'electricity':
      return '/images/editorial/qesco-grid.jpg';
    case 'water':
      return '/images/categories/water.svg';
    case 'business':
      return '/images/explore-bazaar.jpg';
    case 'emergency':
      return '/images/categories/emergency.svg';
    case 'technology':
      return '/images/categories/technology.svg';
    case 'events':
      return '/images/categories/events.svg';
    case 'news':
      return '/images/categories/news.svg';
    default:
      return '/images/explore-heritage.jpg';
  }
}

function mapSupabaseUpdate(row: Record<string, unknown>): CityUpdate {
  const kind = (row.kind as CityUpdate['kind']) ?? 'news';
  const category = String(row.category ?? 'General');
  const title = String(row.title ?? '');
  const rawImageUrl = row.image_url as string | null | undefined;
  const rawKey = row.image_key as string | null | undefined;
  const resolvedPoster = isSafeImageUrl(rawImageUrl)
    ? rawImageUrl.trim()
    : !rawKey || rawKey === 'heritage' || rawKey === 'hero' || rawKey === 'murdar' || rawKey === 'hanna'
      ? inferUpdatePoster(kind, category, title)
      : resolveImage(rawKey);

  return {
    id: String(row.id),
    kind,
    title,
    summary: String(row.summary ?? ''),
    body: String(row.body ?? ''),
    category,
    organization: (row.organization as string | null) ?? null,
    location: String(row.location ?? 'Quetta, Balochistan'),
    qualification: (row.qualification as string | null) ?? null,
    eligibility: (row.eligibility as string | null) ?? null,
    ageLimit: (row.age_limit as string | null) ?? null,
    applicationProcedure: (row.application_procedure as string | null) ?? null,
    publishedAt: (row.published_at as string | null) ?? null,
    deadline: (row.deadline as string | null) ?? null,
    deadlineDate: (row.deadline_date as string | null) ?? null,
    lastCheckedAt: String(row.last_checked_at ?? '').slice(0, 10) || '2026-12-14',
    sourceName: String(row.source_name ?? 'Official Source'),
    sourceUrl: String(row.source_url ?? '#'),
    verificationStatus: (row.verification_status as VerificationStatus) ?? 'verified',
    isFeatured: Boolean(row.is_featured),
    isTrending: Boolean(row.is_trending),
    isBreaking: Boolean(row.is_breaking ?? row.is_trending),
    isPublished: Boolean(row.is_published),
    createdByAi: Boolean(row.created_by_ai),
    imageUrl: resolvedPoster,
  };
}

export function mapUpdateToPulseCategory(update: CityUpdate): Exclude<QuettaPulseCategory, 'All'> {
  const cat = update.category.toLowerCase();
  const title = update.title.toLowerCase();

  if (update.kind === 'job') return 'Jobs';
  if (update.kind === 'education') return 'Education';
  if (update.kind === 'scholarship') return 'Scholarships';

  if (cat.includes('weather') || title.includes('weather') || title.includes('rain') || title.includes('snow')) {
    return 'Weather';
  }
  if (cat.includes('traffic') || cat.includes('road') || title.includes('flyover') || title.includes('highway')) {
    return 'Traffic';
  }
  if (cat.includes('water') || title.includes('water') || title.includes('wasa')) {
    return 'Water';
  }
  if (cat.includes('electric') || cat.includes('utilit') || title.includes('qesco') || title.includes('electricity') || title.includes('feeder')) {
    return 'Electricity';
  }
  if (cat.includes('tech') || title.includes('software') || title.includes('digital') || title.includes('ai')) {
    return 'Technology';
  }
  if (cat.includes('emergen') || title.includes('1122') || title.includes('hospital') || title.includes('pdma')) {
    return 'Emergency Alerts';
  }
  if (cat.includes('event') || cat.includes('culture')) {
    return 'Events';
  }
  if (cat.includes('business') || cat.includes('market') || cat.includes('economy')) {
    return 'Business';
  }
  if (cat.includes('community')) {
    return 'Community Reports';
  }
  if (update.kind === 'announcement' || cat.includes('gov') || cat.includes('notice')) {
    return 'Government Notices';
  }
  return 'News';
}

export function buildQuettaPulseFeed(bundle: CityDirectoryBundle): QuettaPulseItem[] {
  const activeUpdates = bundle.updates.filter((u) => u.verificationStatus !== 'expired');

  const fromUpdates: QuettaPulseItem[] = activeUpdates.map((upd) => {
    const targetRoute =
      upd.kind === 'job'
        ? `/jobs?item=${upd.id}`
        : upd.kind === 'scholarship'
          ? `/scholarships?item=${upd.id}`
          : upd.kind === 'education'
            ? '/education'
            : `/news?item=${upd.id}`;

    const originType = upd.createdByAi
      ? 'Live Supabase / AI'
      : bundle.dataSourceMode === 'Live Supabase (Connected)'
        ? 'Live Supabase / AI'
        : 'Official Source';

    return {
      id: upd.id,
      pulseCategory: mapUpdateToPulseCategory(upd),
      title: upd.title,
      summary: upd.summary,
      body: upd.body,
      imageUrl: upd.imageUrl,
      publishedAt: upd.publishedAt,
      lastCheckedAt: upd.lastCheckedAt,
      sourceName: upd.sourceName,
      sourceUrl: upd.sourceUrl,
      verificationStatus: upd.verificationStatus,
      originType,
      organization: upd.organization,
      location: upd.location,
      targetRoute,
      isTrending: upd.isTrending,
    };
  });

  const existingIds = new Set(fromUpdates.map((item) => item.id));
  const combined = [...fromUpdates];
  for (const ch of SUPPLEMENTAL_PULSE_CHANNELS) {
    if (!existingIds.has(ch.id)) {
      combined.push(ch);
    }
  }
  return combined;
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
