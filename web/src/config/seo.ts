import { FOUNDER_PROFILE } from '../data/sampleCityData';
import {
  CityUpdate,
  EducationInstitution,
  EmergencyFacility,
  ExploreLocation,
  LocalBusiness,
} from '../types/city';

export const SITE_NAME = 'Digital Quetta';
export const SITE_TAGLINE = 'Quetta, Connected.';
export const DEFAULT_SITE_URL = 'https://digital-quetta.pages.dev';

export function getSiteBaseUrl(): string {
  const envUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
  const base = envUrl && /^https?:\/\//i.test(envUrl) ? envUrl : DEFAULT_SITE_URL;
  return base.replace(/\/+$/, '');
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${getSiteBaseUrl()}${normalized}`;
}

export const DEFAULT_OG_IMAGE = '/images/og-digital-quetta.png';
export const DEFAULT_OG_IMAGE_ALT =
  'Digital Quetta — Official Civic Platform for Quetta, Balochistan';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageSeoOptions {
  path: string;
  keywords?: string[];
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: 'website' | 'article' | 'profile';
  noIndex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  jsonLd?: Array<Record<string, unknown>>;
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const baseUrl = getSiteBaseUrl();
  return {
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: SITE_NAME,
    alternateName: 'Digital Quetta Platform',
    url: baseUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}/branding/dq-logo-icon.png`,
      width: 512,
      height: 512,
    },
    description:
      'Digital Quetta is an Android-first digital city platform connecting citizens, businesses, healthcare, universities, scholarships, careers, and civic updates across Quetta, Balochistan, Pakistan.',
    slogan: FOUNDER_PROFILE.tagline,
    founder: {
      '@type': 'Person',
      '@id': `${baseUrl}/founder/harsh-sanam/#person`,
      name: FOUNDER_PROFILE.name,
      jobTitle: FOUNDER_PROFILE.title,
      url: `${baseUrl}/founder/harsh-sanam/`,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Quetta',
      addressRegion: 'Balochistan',
      addressCountry: 'PK',
    },
    areaServed: {
      '@type': 'City',
      name: 'Quetta',
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: 'Balochistan, Pakistan',
      },
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'Civic Tips & Partnerships',
        telephone: '+92-316-1034858',
        url: FOUNDER_PROFILE.whatsappUrl,
        availableLanguage: ['English', 'Urdu'],
      },
    ],
    sameAs: [FOUNDER_PROFILE.whatsappUrl],
  };
}

export function buildWebsiteSchema(): Record<string, unknown> {
  const baseUrl = getSiteBaseUrl();
  return {
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: SITE_NAME,
    alternateName: 'Digital Quetta — Quetta, Connected.',
    url: baseUrl,
    inLanguage: ['en', 'ur'],
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  const baseUrl = getSiteBaseUrl();
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}

export function buildLocalBusinessSchemas(businesses: LocalBusiness[]): Array<Record<string, unknown>> {
  const baseUrl = getSiteBaseUrl();
  return businesses.map((biz) => {
    const schemaType =
      biz.category === 'Hotels'
        ? 'Hotel'
        : biz.category === 'Restaurants'
          ? 'Restaurant'
          : 'LocalBusiness';
    return {
      '@type': schemaType,
      '@id': `${baseUrl}/businesses?item=${encodeURIComponent(biz.id)}`,
      name: biz.name,
      description: biz.description,
      image: toAbsoluteUrl(biz.imageUrl),
      url: biz.websiteOrSocial || biz.sourceUrl || `${baseUrl}/businesses?item=${encodeURIComponent(biz.id)}`,
      ...(biz.contactNumber ? { telephone: biz.contactNumber } : {}),
      address: {
        '@type': 'PostalAddress',
        streetAddress: biz.address,
        addressLocality: 'Quetta',
        addressRegion: 'Balochistan',
        addressCountry: 'PK',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: biz.latitude,
        longitude: biz.longitude,
      },
    };
  });
}

export function buildPlaceSchemas(locations: ExploreLocation[]): Array<Record<string, unknown>> {
  const baseUrl = getSiteBaseUrl();
  return locations.map((loc) => ({
    '@type': 'TouristAttraction',
    '@id': `${baseUrl}/explore?item=${encodeURIComponent(loc.id)}`,
    name: loc.name,
    description: loc.description,
    image: toAbsoluteUrl(loc.imageUrl),
    url: `${baseUrl}/explore?item=${encodeURIComponent(loc.id)}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: loc.area,
      addressLocality: 'Quetta',
      addressRegion: 'Balochistan',
      addressCountry: 'PK',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: loc.latitude,
      longitude: safeCoord(loc.longitude),
    },
  }));
}

function safeCoord(val: number): number {
  return Number.isFinite(val) ? val : 66.975;
}

export function buildEducationSchemas(
  institutions: EducationInstitution[],
): Array<Record<string, unknown>> {
  const baseUrl = getSiteBaseUrl();
  return institutions.map((inst) => ({
    '@type': 'CollegeOrUniversity',
    '@id': `${baseUrl}/education?item=${encodeURIComponent(inst.id)}`,
    name: inst.name,
    description: inst.description,
    image: toAbsoluteUrl(inst.imageUrl),
    url: inst.websiteUrl || inst.sourceUrl,
    ...(inst.contactInfo ? { telephone: inst.contactInfo } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: inst.address,
      addressLocality: 'Quetta',
      addressRegion: 'Balochistan',
      addressCountry: 'PK',
    },
  }));
}

export function buildEmergencySchemas(
  facilities: EmergencyFacility[],
): Array<Record<string, unknown>> {
  const baseUrl = getSiteBaseUrl();
  return facilities.map((fac) => ({
    '@type': fac.category === 'Hospitals' ? 'Hospital' : 'EmergencyService',
    '@id': `${baseUrl}/emergency#${encodeURIComponent(fac.id)}`,
    name: fac.name,
    description: fac.description,
    telephone: fac.phone,
    url: `${baseUrl}/emergency`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: fac.address,
      addressLocality: 'Quetta',
      addressRegion: 'Balochistan',
      addressCountry: 'PK',
    },
  }));
}

export function buildNewsSchemas(updates: CityUpdate[]): Array<Record<string, unknown>> {
  const baseUrl = getSiteBaseUrl();
  return updates.slice(0, 10).map((item) => ({
    '@type': 'NewsArticle',
    headline: item.title,
    description: item.summary,
    image: toAbsoluteUrl(item.imageUrl),
    url: item.sourceUrl || `${baseUrl}/news?item=${encodeURIComponent(item.id)}`,
    datePublished: item.publishedAt || item.lastCheckedAt,
    dateModified: item.lastCheckedAt,
    publisher: {
      '@type': 'Organization',
      name: item.sourceName || SITE_NAME,
    },
    about: {
      '@type': 'Place',
      name: 'Quetta, Balochistan, Pakistan',
    },
  }));
}
