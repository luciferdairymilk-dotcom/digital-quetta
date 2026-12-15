export type ExploreCategory =
  | 'All'
  | 'Tourist Attractions'
  | 'Parks'
  | 'Markets'
  | 'Shopping Areas'
  | 'Restaurants'
  | 'Hotels'
  | 'Public Places'
  | 'Historical Places'
  | 'Landmarks';

export type EmergencyCategory =
  | 'All'
  | 'Hospitals'
  | 'Clinics'
  | 'Pharmacies'
  | 'Emergency Services'
  | 'Police Stations'
  | 'Rescue Services'
  | 'Public Facilities';

export type NewsCategory =
  | 'All'
  | 'Civic Updates'
  | 'Infrastructure'
  | 'Weather & Roads'
  | 'Education'
  | 'Culture'
  | 'Economy';

export type EducationCategory =
  | 'All'
  | 'Universities'
  | 'Colleges'
  | 'Schools'
  | 'Technical Institutes'
  | 'Educational Centers';

export type JobCategory =
  | 'All'
  | 'Government Jobs'
  | 'Federal / Forces'
  | 'Private Jobs'
  | 'Educational'
  | 'Internships'
  | 'Local Vacancies';

export type BusinessCategory =
  | 'All'
  | 'Restaurants'
  | 'Shops'
  | 'Hotels'
  | 'Tech Services'
  | 'Repair Services'
  | 'Clothing'
  | 'Grocery'
  | 'Other';

export type QuettaPulseCategory =
  | 'All'
  | 'News'
  | 'Jobs'
  | 'Education'
  | 'Scholarships'
  | 'Government Notices'
  | 'Traffic'
  | 'Weather'
  | 'Electricity'
  | 'Water'
  | 'Business'
  | 'Technology'
  | 'Events'
  | 'Emergency Alerts'
  | 'Community Reports';

export type UpdateKind = 'news' | 'job' | 'education' | 'scholarship' | 'announcement';

export type VerificationStatus =
  | 'verified'
  | 'pending_review'
  | 'unconfirmed_date'
  | 'expired'
  | 'rejected';

export type PulseOriginType =
  | 'Live Supabase / AI'
  | 'Official Source'
  | 'Community Desk'
  | 'Verified Baseline';

export interface CityUpdate {
  id: string;
  kind: UpdateKind;
  title: string;
  summary: string;
  body: string;
  category: string;
  organization: string | null;
  location: string;
  qualification: string | null;
  eligibility: string | null;
  ageLimit?: string | null;
  applicationProcedure?: string | null;
  publishedAt: string | null;
  deadline: string | null;
  deadlineDate: string | null;
  lastCheckedAt: string;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  isFeatured: boolean;
  isTrending: boolean;
  isBreaking?: boolean;
  isPublished: boolean;
  createdByAi: boolean;
  imageUrl: string;
}

export type UsefulServiceType = 'android_app' | 'official_website';

export interface UsefulAppService {
  id: string;
  name: string;
  category: 'Citizen Services' | 'Jobs & Careers' | 'Education & Boards' | 'Utilities & Safety' | 'Travel & Identity';
  type: UsefulServiceType;
  badgeLabel: 'Android App (Google Play)' | 'Official Website';
  description: string;
  url: string;
  provider: string;
}

export interface QuettaPulseItem {
  id: string;
  pulseCategory: Exclude<QuettaPulseCategory, 'All'>;
  title: string;
  summary: string;
  body: string;
  imageUrl: string;
  publishedAt: string | null;
  lastCheckedAt: string;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  originType: PulseOriginType;
  organization: string | null;
  location: string;
  targetRoute: string;
  isTrending?: boolean;
}

export interface ExploreLocation {
  id: string;
  name: string;
  category: Exclude<ExploreCategory, 'All'>;
  description: string;
  address: string;
  area: string;
  latitude: number;
  longitude: number;
  openingHours: string;
  contactNumber?: string;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  lastCheckedAt: string;
  imageUrl: string;
  isFeatured?: boolean;
}

export interface EmergencyFacility {
  id: string;
  name: string;
  category: Exclude<EmergencyCategory, 'All'>;
  description: string;
  address: string;
  phone: string;
  availability: string;
  is24Hours: boolean;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  lastCheckedAt: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  body: string;
  category: Exclude<NewsCategory, 'All'> | string;
  publishedDate: string | null;
  lastCheckedAt: string;
  sourceLabel: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  imageUrl: string;
  isFeatured?: boolean;
  isTrending?: boolean;
}

export interface EducationInstitution {
  id: string;
  name: string;
  category: Exclude<EducationCategory, 'All'>;
  description: string;
  address: string;
  contactInfo: string;
  websiteUrl: string;
  admissionsStatus: string;
  admissionsAnnouncement: string;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  lastCheckedAt: string;
  imageUrl: string;
}

export interface JobListing {
  id: string;
  title: string;
  organization: string;
  category: Exclude<JobCategory, 'All'> | string;
  location: string;
  qualification: string;
  eligibility?: string | null;
  ageLimit?: string | null;
  applicationProcedure?: string | null;
  publishedAt: string | null;
  deadline: string | null;
  lastCheckedAt: string;
  description: string;
  sourceName: string;
  applicationUrl: string;
  employmentType: string;
  verificationStatus: VerificationStatus;
  isTrending?: boolean;
}

export interface LocalBusiness {
  id: string;
  name: string;
  category: Exclude<BusinessCategory, 'All'>;
  description: string;
  address: string;
  contactNumber: string;
  openingHours: string;
  websiteOrSocial: string;
  latitude: number;
  longitude: number;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  lastCheckedAt: string;
  imageUrl: string;
  isFeatured?: boolean;
}

export interface TrustedSource {
  id: string;
  name: string;
  url: string;
  source_type: 'rss' | 'html' | 'portal';
  default_kind: UpdateKind;
  default_category: string;
  auto_publish: boolean;
  enabled: boolean;
  last_checked_at: string | null;
  last_status: string | null;
  last_error: string | null;
}

export interface AutomationSettings {
  id: number;
  ai_enabled: boolean;
  check_frequency_minutes: number;
  auto_publish_trusted: boolean;
  updated_at: string;
}

export interface AiRunLog {
  id: string;
  started_at: string;
  finished_at: string | null;
  status: 'running' | 'success' | 'partial_error' | 'skipped' | 'failed';
  sources_checked: number;
  items_discovered: number;
  items_published: number;
  items_pending_review: number;
  items_expired: number;
  errors_summary: string | null;
}

export interface CityQuickFact {
  id: string;
  title: string;
  value: string;
  subtitle: string;
}

export interface RoadmapFeature {
  id: string;
  title: string;
  description: string;
  status: 'Available in v1.0' | 'Configured (Requires Supabase Env)' | 'Upcoming Planned';
  category: string;
}

export type SearchResultType =
  | 'Explore Quetta'
  | 'Healthcare & Emergency'
  | 'Local Business'
  | 'City News'
  | 'Jobs & Careers'
  | 'Education'
  | 'Scholarships';

export interface GlobalSearchResult {
  id: string;
  title: string;
  subtitle: string;
  type: SearchResultType;
  targetRoute: string;
  targetId: string;
}

export type AdPlacement =
  | 'homepage_banner'
  | 'news_jobs_banner'
  | 'sponsored_business'
  | 'footer_promo';

export type AdBadgeLabel = 'Sponsored' | 'Advertisement';

export interface SponsoredCampaign {
  id: string;
  title: string;
  sponsorName: string;
  summary: string;
  ctaLabel: string;
  destinationUrl: string;
  imageUrl: string | null;
  placement: AdPlacement;
  badgeLabel: AdBadgeLabel;
  startDate: string | null;
  endDate: string | null;
  isActive: boolean;
  priority: number;
  createdAt?: string;
}

