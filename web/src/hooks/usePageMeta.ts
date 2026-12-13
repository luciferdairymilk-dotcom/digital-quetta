import { useEffect } from 'react';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  getSiteBaseUrl,
  PageSeoOptions,
  SITE_NAME,
  toAbsoluteUrl,
} from '../config/seo';

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(href: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLdScript(payload: Record<string, unknown>) {
  const scriptId = 'dq-page-jsonld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export function usePageMeta(title: string, description: string, options?: PageSeoOptions) {
  const serializedOptions = JSON.stringify(options ?? {});

  useEffect(() => {
    const parsed: PageSeoOptions = JSON.parse(serializedOptions) as PageSeoOptions;
    const baseUrl = getSiteBaseUrl();
    const rawPath = parsed.path ?? window.location.pathname;
    const normalizedPath = rawPath === '/' ? '/' : `/${rawPath.replace(/^\/+|\/+$/g, '')}`;
    const canonicalUrl = `${baseUrl}${normalizedPath}`;
    const ogImageUrl = toAbsoluteUrl(parsed.ogImage || DEFAULT_OG_IMAGE);
    const ogImageAlt = parsed.ogImageAlt || DEFAULT_OG_IMAGE_ALT;
    const ogType = parsed.ogType || 'website';
    const robotsDirective = parsed.noIndex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    document.title = title;

    upsertMetaTag('name', 'description', description);
    upsertMetaTag('name', 'robots', robotsDirective);
    if (parsed.keywords && parsed.keywords.length > 0) {
      upsertMetaTag('name', 'keywords', parsed.keywords.join(', '));
    }

    upsertCanonicalLink(canonicalUrl);

    upsertMetaTag('property', 'og:site_name', SITE_NAME);
    upsertMetaTag('property', 'og:locale', 'en_PK');
    upsertMetaTag('property', 'og:type', ogType);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', ogImageUrl);
    upsertMetaTag('property', 'og:image:alt', ogImageAlt);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', ogImageUrl);
    upsertMetaTag('name', 'twitter:image:alt', ogImageAlt);

    const graph: Array<Record<string, unknown>> = [
      buildOrganizationSchema(),
      buildWebsiteSchema(),
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: { '@id': `${baseUrl}/#website` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: ogImageUrl,
        },
      },
    ];

    if (parsed.breadcrumbs && parsed.breadcrumbs.length > 0) {
      graph.push(buildBreadcrumbSchema(parsed.breadcrumbs));
    }
    if (parsed.jsonLd && parsed.jsonLd.length > 0) {
      graph.push(...parsed.jsonLd);
    }

    upsertJsonLdScript({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, serializedOptions]);
}
