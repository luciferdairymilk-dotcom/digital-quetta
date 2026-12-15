import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  CalendarDays,
  Car,
  CloudSun,
  Compass,
  Cpu,
  Download,
  Droplets,
  ExternalLink,
  Flame,
  Hospital,
  Landmark,
  MapPin,
  MessageCircle,
  Navigation,
  Newspaper,
  Phone,
  Radio,
  School,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
  Wind,
  Zap,
} from 'lucide-react';
import { AndroidShowcase } from '../components/AndroidShowcase';
import { BrandMark } from '../components/BrandMark';
import { BreakingNewsTicker } from '../components/BreakingNewsTicker';
import { ContactWhatsAppSection } from '../components/ContactWhatsAppSection';
import { QuettaPulseSection } from '../components/QuettaPulseSection';
import { SponsoredBanner } from '../components/SponsoredBanner';
import { UsefulAppsSection } from '../components/UsefulAppsSection';
import { VerificationBadge } from '../components/VerificationBadge';
import {
  buildNewsSchemas,
  buildPlaceSchemas,
  DEFAULT_OG_IMAGE_ALT,
} from '../config/seo';
import {
  CITY_QUICK_FACTS,
  FOUNDER_PROFILE,
  PLATFORM_ROADMAP,
} from '../data/sampleCityData';
import { useAppRelease } from '../hooks/useAppRelease';
import { useCityDirectory } from '../hooks/useCityDirectory';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSponsoredCampaigns } from '../hooks/useSponsoredCampaigns';
import { searchCityDirectory } from '../services/cityRepository';
import { useLanguage } from '../contexts/LanguageContext';
import {
  BASELINE_WEATHER_FALLBACK,
  fetchQuettaLiveWeather,
  QuettaWeatherSnapshot,
} from '../services/weatherService';

const UPCOMING_FEATURES = [
  {
    title: 'AI-Powered Quetta Citizen Chat',
    desc: 'Conversational helper for city directions, admissions dates, and verified civic workflows.',
    icon: Sparkles,
  },
  {
    title: 'Community & Social Network',
    desc: 'Neighborhood discussions, verified local updates, and mountain photography circles.',
    icon: Users,
  },
  {
    title: 'Local Marketplace',
    desc: 'Direct digital storefronts for Quetta orchards, artisans, dry fruit merchants, and services.',
    icon: Store,
  },
  {
    title: 'Smart City Push Notifications',
    desc: 'Real-time winter road advisories, utility alerts, and deadline reminders.',
    icon: Radio,
  },
];

const QUICK_SHORTCUTS = [
  { label: 'Quetta News', to: '/news', icon: Newspaper },
  { label: 'BPSC & FPSC Jobs', to: '/jobs', icon: Briefcase },
  { label: 'Universities', to: '/education', icon: School },
  { label: 'Scholarships', to: '/scholarships', icon: Award },
  { label: 'Gov Notices', to: '#quetta-pulse', icon: Landmark },
  { label: 'Traffic & Highways', to: '#city-operations', icon: Car },
  { label: 'Weather', to: '#city-operations', icon: CloudSun },
  { label: 'QESCO & Water', to: '#city-operations', icon: Zap },
  { label: 'Emergency 1122', to: '/emergency', icon: ShieldAlert },
  { label: 'Businesses', to: '/businesses', icon: Store },
  { label: 'Technology', to: '#quetta-pulse', icon: Cpu },
  { label: 'Explore Quetta', to: '/explore', icon: Compass },
];

export function HomePage() {
  const { bundle, loading, reload } = useCityDirectory();
  const { campaigns, getByPlacement } = useSponsoredCampaigns();
  const { releaseInfo, isDirectApkDownloadReady } = useAppRelease();
  const { t } = useLanguage();

  usePageMeta(
    'Digital Quetta — Quetta News, Jobs, Education, Businesses & City Guide',
    'Digital Quetta is the official civic platform for Quetta, Balochistan: live Quetta news, Quetta jobs (BPSC, FPSC & ASF), education, BEEF scholarships, local businesses, Rescue 1122 & Quetta city guide.',
    {
      path: '/',
      keywords: [
        'Digital Quetta',
        'Quetta news',
        'Quetta jobs',
        'Quetta education',
        'Quetta businesses',
        'Quetta city guide',
        'Balochistan',
        'Harsh Sanam',
        'Hanna Lake',
        'BUITEMS',
        'BPSC',
      ],
      ogImage: '/images/og-digital-quetta.png',
      ogImageAlt: DEFAULT_OG_IMAGE_ALT,
      jsonLd: [
        ...buildPlaceSchemas(bundle.locations.slice(0, 4)),
        ...buildNewsSchemas(bundle.updates.slice(0, 4)),
      ],
    },
  );

  const [quickQuery, setQuickQuery] = useState('');
  const [weather, setWeather] = useState<QuettaWeatherSnapshot>(BASELINE_WEATHER_FALLBACK);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    void fetchQuettaLiveWeather().then((snap) => {
      if (active) setWeather(snap);
    });
    return () => {
      active = false;
    };
  }, []);

  const quickResults = quickQuery.trim() ? searchCityDirectory(quickQuery, bundle).slice(0, 5) : [];

  const activeUpdates = bundle.updates.filter((u) => u.verificationStatus !== 'expired');
  const trendingUpdates = activeUpdates.filter((u) => u.isTrending).slice(0, 4);
  const jobsList = activeUpdates.filter((u) => u.kind === 'job');
  const scholarshipsList = activeUpdates.filter((u) => u.kind === 'scholarship');
  const educationUpdates = activeUpdates.filter((u) => u.kind === 'education');
  const newsUpdates = activeUpdates.filter((u) => u.kind === 'news' || u.kind === 'announcement');
  const sponsoredBusinessCards = getByPlacement('sponsored_business');

  const categoryCards = [
    {
      title: 'Explore Quetta',
      desc: 'Hanna Lake, Ziarat Residency, Hazarganji Park, Liaquat Bazaar & heritage.',
      image: '/images/explore-hanna.jpg',
      icon: Compass,
      to: '/explore',
      badge: `${bundle.locations.length} Landmarks`,
    },
    {
      title: 'News & Official Wire',
      desc: 'CDWP flyovers, Dawn/Tribune regional wire, QESCO & Balochistan notices.',
      image: '/images/editorial/infra-flyover.jpg',
      icon: Newspaper,
      to: '/news',
      badge: `${newsUpdates.length} Active Bulletins`,
    },
    {
      title: 'Jobs & Careers',
      desc: 'BPSC, FPSC, National Job Portal (NJP), ASF & Balochistan recruitment.',
      image: '/images/editorial/civic-secretariat.jpg',
      icon: Briefcase,
      to: '/jobs',
      badge: `${jobsList.length} Active Portals`,
    },
    {
      title: 'Universities & Education',
      desc: 'BUITEMS, University of Balochistan, SBKWU, BUMHS, BBISE & OAS admissions.',
      image: '/images/education-civic.jpg',
      icon: School,
      to: '/education',
      badge: `${bundle.institutions.length} Campuses & Board`,
    },
    {
      title: 'Scholarships',
      desc: 'Balochistan Education Endowment Fund (BEEF) & HEC grants.',
      image: '/images/education-civic.jpg',
      icon: Award,
      to: '/scholarships',
      badge: `${scholarshipsList.length} Official Funds`,
    },
    {
      title: 'Emergency & Hospitals',
      desc: 'Rescue 1122, MERC 1122, Sandeman Civil Hospital, BMCH & Police 15.',
      image: '/images/categories/emergency.svg',
      icon: Hospital,
      to: '/emergency',
      badge: `${bundle.emergencyFacilities.length} 24/7 Desks`,
    },
    {
      title: 'Local Businesses & Markets',
      desc: 'Quetta Serena Hotel, Lehri Sajji House, Usmania & Liaquat Bazaar.',
      image: '/images/explore-bazaar.jpg',
      icon: Store,
      to: '/businesses',
      badge: `${bundle.businesses.length} Featured`,
    },
    {
      title: 'Quaid-e-Azam Residency & Culture',
      desc: 'Regional heritage around Quetta, Urak Valley orchards & dry-fruit trade.',
      image: '/images/explore-ziarat.jpg',
      icon: MapPin,
      to: '/explore',
      badge: 'Heritage Gallery',
    },
  ];

  return (
    <>
      <BreakingNewsTicker updates={bundle.updates} />

      {/* Hero Section */}
      <section className="hero-banner">
        <img
          src="/images/quetta-murdar.jpg"
          alt="Quetta boulevards nestled beneath Murdar and Chiltan mountain peaks at golden dusk"
          width={1376}
          height={768}
          fetchPriority="high"
          decoding="async"
          className="hero-bg-img"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="container hero-grid">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }}>
                <MapPin size={14} color="#FDE68A" /> {t('heroLocBadge')}
              </span>
              <span className="badge" style={{ background: 'rgba(21,128,61,0.38)', color: '#dcfce7' }}>
                {bundle.dataSourceMode}
              </span>
              <span
                lang="ur"
                dir="rtl"
                className="urdu-inline"
                style={{ fontSize: '0.88rem', color: '#FDE68A', fontWeight: 600 }}
              >
                {t('heroWelcomeUr')}
              </span>
            </div>

            <h1 className="hero-title">{t('heroTitle')}</h1>
            <p className="hero-subtitle">{t('heroSubtitle')}</p>
            <p className="hero-copy">{t('heroCopy')}</p>

            <div className="hero-cta-row">
              {isDirectApkDownloadReady ? (
                <a href={releaseInfo.apkUrl} download="DigitalQuetta.apk" className="btn btn-gold">
                  <Download size={17} /> {t('getAndroidApp')} (APK)
                </a>
              ) : (
                <Link to="/get-app" className="btn btn-gold">
                  <Download size={17} /> {t('getAndroidApp')}
                </Link>
              )}
              <a href="#quetta-pulse" className="btn btn-accent">
                {t('heroCtaExplorePulse')} <ArrowRight size={17} />
              </a>
              <Link to="/explore" className="btn btn-ghost-light">
                {t('heroCtaPlaces')}
              </Link>
            </div>

            <div className="hero-stats-strip">
              <div className="hero-stat-pill">
                <div className="hero-stat-value">{bundle.locations.length}+</div>
                <div className="hero-stat-label">{t('heroStatLandmarks')}</div>
              </div>
              <div className="hero-stat-pill">
                <div className="hero-stat-value">{bundle.institutions.length}</div>
                <div className="hero-stat-label">{t('heroStatUniversities')}</div>
              </div>
              <div className="hero-stat-pill">
                <div className="hero-stat-value">14</div>
                <div className="hero-stat-label">{t('heroStatPulse')}</div>
              </div>
              <div className="hero-stat-pill">
                <div className="hero-stat-value">24/7</div>
                <div className="hero-stat-label">{t('heroStatEmergency')}</div>
              </div>
            </div>
          </div>

          {/* Interactive Search & City Snapshot Card */}
          <div className="card" style={{ padding: 22, color: 'var(--ink-primary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span className="badge badge-navy">{t('heroInstantSearchBadge')}</span>
              <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                {t('heroSyncBadge')}
              </span>
            </div>
            <h2 style={{ fontSize: '1.24rem', marginBottom: 6 }}>{t('heroSearchHeading')}</h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginBottom: 14 }}>
              {t('heroSearchSub')}
            </p>
            <div className="search-bar-wrap">
              <Search
                size={18}
                style={{ position: 'absolute', insetInlineStart: 14, color: 'var(--navy-deep)', pointerEvents: 'none' }}
              />
              <input
                type="search"
                className="search-input"
                placeholder={t('heroSearchPlaceholder')}
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                aria-label="Quick city search"
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
              {['Hanna Lake', 'BPSC', 'BUITEMS', 'BEEF', '1122'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="chip"
                  style={{ minHeight: 32, padding: '3px 10px', fontSize: '0.76rem' }}
                  onClick={() => setQuickQuery(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>

            {quickQuery.trim() !== '' && (
              <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {quickResults.length === 0 ? (
                  <p style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
                    No matches found for &ldquo;{quickQuery}&rdquo;.
                  </p>
                ) : (
                  quickResults.map((res) => (
                    <button
                      key={res.id}
                      type="button"
                      onClick={() => navigate(res.targetRoute)}
                      style={{
                        textAlign: 'left',
                        padding: '9px 12px',
                        borderRadius: 10,
                        border: '1px solid var(--border-subtle)',
                        background: 'var(--warm-slate)',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--mountain-blue)' }}>
                        {res.type}
                      </div>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--ink-primary)' }}>
                        {res.title}
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}

            <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
              {bundle.cityFacts.map((fact) => (
                <div
                  key={fact.id}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: 'var(--mist-surface)',
                  }}
                >
                  <div style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', fontWeight: 700 }}>
                    {fact.title.toUpperCase()}
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy-deep)' }}>
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Civic Access Grid & Shortcut Rail */}
      <section className="section section-tight" aria-label="Quick civic access" style={{ borderBottom: '1px solid var(--border-subtle)', background: 'var(--pure-white)' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
            <h2 style={{ fontSize: '1.08rem', color: 'var(--navy-deep)' }}>{t('quickAccessTitle')}</h2>
            <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{t('quickAccessSub')}</span>
          </div>

          <div className="quick-access-grid">
            {[
              { label: t('qaEmergency'), to: '/emergency', icon: ShieldAlert, color: '#D94841' },
              { label: t('qaHealthcare'), to: '/emergency', icon: Hospital, color: '#2676B8' },
              { label: t('qaGovServices'), to: '/services', icon: Landmark, color: '#101D35' },
              { label: t('qaJobs'), to: '/jobs', icon: Briefcase, color: '#2676B8' },
              { label: t('qaEducation'), to: '/education', icon: School, color: '#C88A22' },
              { label: t('qaBusinesses'), to: '/businesses', icon: Store, color: '#16845B' },
              { label: t('qaTraffic'), href: '#city-operations', icon: Car, color: '#16845B' },
              { label: t('qaWeather'), href: '#city-operations', icon: CloudSun, color: '#C88A22' },
            ].map((item) => {
              const Icon = item.icon;
              if (item.href) {
                return (
                  <a key={item.label} href={item.href} className="quick-access-card">
                    <Icon size={22} color={item.color} />
                    <span>{item.label}</span>
                  </a>
                );
              }
              return (
                <Link key={item.label} to={item.to!} className="quick-access-card">
                  <Icon size={22} color={item.color} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="shortcut-rail">
            {QUICK_SHORTCUTS.map((sc) => {
              const Icon = sc.icon;
              if (sc.to.startsWith('#')) {
                return (
                  <a key={sc.label} href={sc.to} className="shortcut-pill">
                    <Icon size={16} color="var(--mountain-blue)" />
                    <span>{sc.label}</span>
                  </a>
                );
              }
              return (
                <Link key={sc.label} to={sc.to} className="shortcut-pill">
                  <Icon size={16} color="var(--mountain-blue)" />
                  <span>{sc.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trending Announcements Strip */}
      {trendingUpdates.length > 0 && (
        <section className="section section-tight section-muted" aria-label="Trending updates in Quetta">
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-trending">
                  <Flame size={13} /> {t('trendingNowBadge')}
                </span>
                <h2 style={{ fontSize: '1.12rem' }}>{t('importantNoticesTitle')}</h2>
              </div>
              <Link to="/news" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--mountain-blue)' }}>
                {t('fullNewsWireLink')}
              </Link>
            </div>
            <div className="grid-4">
              {trendingUpdates.map((item) => (
                <a
                  key={item.id}
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-interactive"
                  style={{ padding: 16, gap: 8 }}
                >
                  <div className="card-meta-row" style={{ justifyContent: 'space-between' }}>
                    <span className="badge badge-navy">{item.category}</span>
                    <VerificationBadge status={item.verificationStatus} />
                  </div>
                  <h3 style={{ fontSize: '0.96rem', lineHeight: 1.35, color: 'var(--ink-primary)' }}>
                    {item.title}
                  </h3>
                  <div style={{ marginTop: 'auto', fontSize: '0.76rem', color: 'var(--ink-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                    <span>{item.sourceName}</span>
                    <ExternalLink size={13} color="var(--mountain-blue)" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Quetta & Balochistan News Editorial Section */}
      {newsUpdates.length > 0 && (
        <section className="section" aria-labelledby="latest-editorial-news-heading">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-eyebrow">{t('latestNewsEyebrow')}</span>
                <h2 id="latest-editorial-news-heading" className="section-title">
                  {t('latestNewsTitle')}
                </h2>
                <p className="section-desc">{t('latestNewsDesc')}</p>
              </div>
              <Link to="/news" className="btn btn-primary">
                {t('allNewsBtn')} <ArrowRight size={16} />
              </Link>
            </div>

            {(() => {
              const editorialLead = newsUpdates.find((item) => item.isFeatured && item.id !== 'upd_quetta_gas_safety_dec2026') ?? newsUpdates[0];
              const editorialCards = newsUpdates.filter((item) => item.id !== editorialLead.id).slice(0, 4);
              return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <article className="card card-interactive">
                    <div className="grid-2" style={{ gap: 0, alignItems: 'stretch' }}>
                      <img
                        src={editorialLead.imageUrl}
                        alt={`${editorialLead.title} — ${editorialLead.sourceName}`}
                        width={1280}
                        height={720}
                        className="card-img"
                        loading="lazy"
                        decoding="async"
                        style={{ height: '100%', minHeight: 240 }}
                      />
                      <div className="card-body" style={{ padding: 26 }}>
                        <div className="card-meta-row">
                          <span className="badge badge-gold">{t('featuredStoryBadge')}</span>
                          <span className="badge badge-navy">{editorialLead.category}</span>
                          <VerificationBadge status={editorialLead.verificationStatus} />
                        </div>
                        <h3 style={{ fontSize: '1.38rem', lineHeight: 1.3 }}>{editorialLead.title}</h3>
                        <p className="card-text">{editorialLead.summary}</p>
                        <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                          {editorialLead.sourceName} · {editorialLead.publishedAt ?? `Checked ${editorialLead.lastCheckedAt}`}
                        </div>
                        <div className="card-footer">
                          <Link to={`/news?item=${encodeURIComponent(editorialLead.id)}`} className="btn btn-primary">
                            {t('readStoryBtn')} <ArrowRight size={15} />
                          </Link>
                          <a
                            href={editorialLead.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline"
                          >
                            <ExternalLink size={14} /> {t('officialSourceBtn')}
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>

                  {editorialCards.length > 0 && (
                    <div className="grid-4">
                      {editorialCards.map((item) => (
                        <article key={item.id} className="card card-interactive">
                          <img
                            src={item.imageUrl}
                            alt={`${item.title} — ${item.sourceName}`}
                            width={1280}
                            height={720}
                            className="card-img"
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="card-body">
                            <div className="card-meta-row">
                              <span className="badge badge-navy">{item.category}</span>
                              <VerificationBadge status={item.verificationStatus} />
                            </div>
                            <h3 className="card-title" style={{ fontSize: '1rem' }}>{item.title}</h3>
                            <p className="card-text" style={{ fontSize: '0.86rem' }}>{item.summary}</p>
                            <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                              {item.sourceName} · {item.publishedAt ?? item.lastCheckedAt}
                            </div>
                            <div className="card-footer">
                              <Link
                                to={`/news?item=${encodeURIComponent(item.id)}`}
                                className="btn btn-outline"
                                style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }}
                              >
                                {t('readStoryBtn')}
                              </Link>
                              <a
                                href={item.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary"
                                style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }}
                              >
                                <ExternalLink size={13} /> {t('officialSourceBtn')}
                              </a>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* Signature Quetta Pulse 14-Category Feed */}
      <QuettaPulseSection bundle={bundle} loading={loading} onRefresh={() => void reload()} />

      {/* Homepage Promotional / Sponsored Placement */}
      <section className="section section-tight" aria-label="Homepage sponsored placement">
        <div className="container">
          <SponsoredBanner placement="homepage_banner" campaigns={campaigns} />
        </div>
      </section>

      {/* Featured Opportunities: Jobs + Scholarships + Admissions */}
      <section className="section section-muted" aria-labelledby="opportunities-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">{t('opportunitiesEyebrow')}</span>
              <h2 id="opportunities-heading" className="section-title">
                {t('opportunitiesTitle')}
              </h2>
              <p className="section-desc">{t('opportunitiesDesc')}</p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/jobs" className="btn btn-outline">
                {t('allJobsBtn')} ({jobsList.length})
              </Link>
              <Link to="/scholarships" className="btn btn-primary">
                {t('allScholarshipsBtn')} ({scholarshipsList.length})
              </Link>
            </div>
          </div>

          <div className="grid-2">
            {/* Jobs Spotlight Column */}
            <div className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span className="badge badge-navy">
                  <Briefcase size={14} /> {t('govtFederalJobs')}
                </span>
                <Link to="/jobs" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--mountain-blue)' }}>
                  {t('viewPortalLink')}
                </Link>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {jobsList.slice(0, 4).map((job) => (
                  <div
                    key={job.id}
                    style={{
                      padding: 16,
                      borderRadius: 14,
                      background: 'var(--warm-slate)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div className="card-meta-row" style={{ marginBottom: 6 }}>
                      <span className="badge badge-latest">{job.category}</span>
                      <VerificationBadge status={job.verificationStatus} />
                    </div>
                    <h3 className="card-title" style={{ fontSize: '1.02rem' }}>{job.title}</h3>
                    <p className="card-text" style={{ marginTop: 4 }}>{job.summary}</p>
                    <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        {job.organization ?? job.sourceName} · Verified {job.lastCheckedAt}
                      </span>
                      <a
                        href={job.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--mountain-blue)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                      >
                        {t('officialLinkText')} <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Scholarships & Education Spotlight Column */}
            <div className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span className="badge badge-gold">
                  <Award size={14} /> {t('scholarshipsAdmissions')}
                </span>
                <Link to="/education" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--mountain-blue)' }}>
                  {t('universitiesLink')}
                </Link>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[...scholarshipsList, ...educationUpdates].slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    style={{
                      padding: 16,
                      borderRadius: 14,
                      background: 'var(--warm-slate)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div className="card-meta-row" style={{ marginBottom: 6 }}>
                      <span className="badge badge-navy">{item.category}</span>
                      <VerificationBadge status={item.verificationStatus} />
                    </div>
                    <h3 className="card-title" style={{ fontSize: '1.02rem' }}>{item.title}</h3>
                    <p className="card-text" style={{ marginTop: 4 }}>{item.summary}</p>
                    <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        {item.organization ?? item.sourceName} · Verified {item.lastCheckedAt}
                      </span>
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--mountain-blue)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                      >
                        {t('applyVerifyText')} <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 28 }}>
            <SponsoredBanner placement="news_jobs_banner" campaigns={campaigns} />
          </div>
        </div>
      </section>

      {/* City Operations Hub: Weather, Traffic, QESCO Electricity, Water, Tech & Events */}
      <section id="city-operations" className="section" aria-labelledby="city-ops-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">{t('opsEyebrow')}</span>
              <h2 id="city-ops-heading" className="section-title">
                {t('opsTitle')}
              </h2>
              <p className="section-desc">{t('opsDesc')}</p>
            </div>
          </div>

          <div className="grid-3">
            {/* Weather Card */}
            <article className="ops-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-navy">
                  <CloudSun size={14} /> Quetta Weather
                </span>
                <span className={`badge ${weather.isLive ? 'badge-verified' : 'badge-sample'}`}>
                  {weather.isLive ? 'Live Telemetry' : 'Elevation Baseline'}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--navy-deep)' }}>
                  {weather.temperatureC !== null ? `${weather.temperatureC}°C` : '1,680 m'}
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--ink-secondary)' }}>
                  {weather.conditionLabel}
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                {weather.minC !== null && weather.maxC !== null && (
                  <span>Today: {weather.minC}°C – {weather.maxC}°C</span>
                )}
                {weather.humidityPct !== null && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Droplets size={13} /> {weather.humidityPct}%
                  </span>
                )}
                {weather.windKmh !== null && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Wind size={13} /> {weather.windKmh} km/h
                  </span>
                )}
              </div>
              <div style={{ marginTop: 'auto', fontSize: '0.78rem', color: 'var(--ink-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span>{weather.sourceLabel}</span>
                <a href={weather.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--mountain-blue)', fontWeight: 600 }}>
                  PMD Forecast →
                </a>
              </div>
            </article>

            {/* Traffic & Highways Card */}
            <article className="ops-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-navy">
                  <Car size={14} /> Traffic &amp; Highways
                </span>
                <span className="badge badge-verified">Official Portals</span>
              </div>
              <h3 className="card-title">Quetta Flyovers &amp; N-25 Advisories</h3>
              <p className="card-text">
                Track Sariab Road (Custom Chowk), Aalmo Chowk infrastructure works, and N-25 / Bolan / Lakpass winter highway travel advisories via NHMP and Balochistan Police.
              </p>
              <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <a href="https://nhmp.gov.pk/" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }}>
                  <ExternalLink size={13} /> NHMP Advisories
                </a>
                <a href="https://pdma.gob.pk/" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }}>
                  <ExternalLink size={13} /> PDMA Alerts
                </a>
              </div>
            </article>

            {/* Electricity & Water Card */}
            <article className="ops-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-gold">
                  <Zap size={14} /> Electricity &amp; Water
                </span>
                <span className="badge badge-navy">QESCO · WASA</span>
              </div>
              <h3 className="card-title">QESCO Feeders &amp; WASA Supply</h3>
              <p className="card-text">
                Access Quetta Electric Supply Company (QESCO) feeder maintenance schedules, online billing, and provincial WASA / Irrigation water conservation notices.
              </p>
              <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <a href="https://www.qesco.com.pk/" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }}>
                  <ExternalLink size={13} /> QESCO Portal
                </a>
                <a href="https://balochistan.gov.pk/" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }}>
                  <ExternalLink size={13} /> Gov Notices
                </a>
              </div>
            </article>

            {/* 24/7 Emergency Quick Dispatch Card */}
            <article className="ops-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-urgent">
                  <ShieldAlert size={14} /> 24/7 Emergency Services
                </span>
                <span className="badge badge-verified">Quetta</span>
              </div>
              <h3 className="card-title">Rescue 1122, Police 15 &amp; Trauma Hospitals</h3>
              <p className="card-text">
                Instant access to Rescue 1122 ambulance, MERC 1122 highway units, Police 15, Sandeman Civil Hospital, BMCH, and Quetta Trauma Center.
              </p>
              <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <a href="tel:1122" className="btn btn-crimson" style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }}>
                  <Phone size={13} /> Call 1122
                </a>
                <a href="tel:15" className="btn btn-primary" style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }}>
                  <Phone size={13} /> Police 15
                </a>
                <Link to="/emergency" className="btn btn-outline" style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }}>
                  Hospital Map
                </Link>
              </div>
            </article>

            {/* Technology & Innovation Card */}
            <article className="ops-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-navy">
                  <Cpu size={14} /> Technology &amp; Startups
                </span>
                <span className="badge badge-verified">Quetta Ecosystem</span>
              </div>
              <h3 className="card-title">BUITEMS ORIC &amp; National Incubation Center</h3>
              <p className="card-text">
                Connect with BUITEMS ORIC research programs, NIC Quetta startup cohorts, and ProPakistani Pakistan technology coverage.
              </p>
              <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <a href="https://www.buitms.edu.pk/" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }}>
                  <ExternalLink size={13} /> BUITEMS Portal
                </a>
                <a href="https://propakistani.pk/category/tech-and-telecom/" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }}>
                  <ExternalLink size={13} /> Tech Wire
                </a>
              </div>
            </article>

            {/* Community Events & Lost/Found Desk Card */}
            <article className="ops-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-gold">
                  <CalendarDays size={14} /> Events &amp; Citizen Desk
                </span>
                <span className="badge badge-navy">Verified Tips</span>
              </div>
              <h3 className="card-title">Community Events, Tips &amp; Lost/Found</h3>
              <p className="card-text">
                Submit Quetta seminars, book fairs, Lost &amp; Found reports, or local breaking updates directly to our team for verification before publishing.
              </p>
              <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <Link to="/contact" className="btn btn-accent" style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }}>
                  Submit Community Tip
                </Link>
                <a
                  href={FOUNDER_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }}
                >
                  <MessageCircle size={13} /> WhatsApp Desk
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Popular Places & Quetta Landmarks Gallery Carousel */}
      <section className="section section-muted" aria-labelledby="landmarks-gallery-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">{t('landmarksEyebrow')}</span>
              <h2 id="landmarks-gallery-heading" className="section-title">
                {t('landmarksTitle')}
              </h2>
              <p className="section-desc">{t('landmarksDesc')}</p>
            </div>
            <Link to="/explore" className="btn btn-primary">
              {t('fullExploreBtn')} <ArrowRight size={16} />
            </Link>
          </div>

          <div className="gallery-track" role="region" aria-label="Quetta landmarks gallery">
            {bundle.locations.map((loc) => (
              <article key={loc.id} className="card card-interactive gallery-slide">
                <img
                  src={loc.imageUrl}
                  alt={`${loc.name} in ${loc.area}, Quetta — ${loc.category}`}
                  width={1200}
                  height={896}
                  className="card-img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="card-body">
                  <div className="card-meta-row">
                    <span className="badge badge-navy">{loc.category}</span>
                    <VerificationBadge status={loc.verificationStatus} />
                  </div>
                  <h3 className="card-title">{loc.name}</h3>
                  <p className="card-text">{loc.description}</p>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: 5 }}>
                    <MapPin size={13} /> {loc.area}
                  </div>
                  <div className="card-footer">
                    <Link to={`/explore?item=${loc.id}`} className="btn btn-outline">
                      {t('viewDetailsBtn')}
                    </Link>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${loc.latitude},${loc.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <Navigation size={14} /> {t('mapBtn')}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Image-Based Category Directory */}
      <section className="section" aria-labelledby="city-pillars-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">{t('pillarsEyebrow')}</span>
              <h2 id="city-pillars-heading" className="section-title">
                {t('pillarsTitle')}
              </h2>
              <p className="section-desc">{t('pillarsDesc')}</p>
            </div>
          </div>

          <div className="grid-4">
            {categoryCards.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.title} to={item.to} className="card card-interactive">
                  <div style={{ position: 'relative', aspectRatio: '16 / 9' }}>
                    <img
                      src={item.image}
                      alt={`${item.title} — Digital Quetta ${item.badge}`}
                      width={1200}
                      height={675}
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(10, 25, 47, 0.82), rgba(10, 25, 47, 0.08))',
                      }}
                    />
                    <span
                      className="badge"
                      style={{
                        position: 'absolute',
                        bottom: 10,
                        insetInlineStart: 12,
                        background: 'rgba(255,255,255,0.95)',
                        color: 'var(--navy-deep)',
                      }}
                    >
                      <Icon size={13} color="var(--mountain-blue)" /> {item.badge}
                    </span>
                  </div>
                  <div className="card-body" style={{ padding: '16px 18px' }}>
                    <h3 className="card-title" style={{ fontSize: '1.05rem' }}>{item.title}</h3>
                    <p className="card-text" style={{ fontSize: '0.86rem' }}>{item.desc}</p>
                    <div className="card-footer">
                      <span style={{ fontWeight: 600, fontSize: '0.84rem', color: 'var(--mountain-blue)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        {t('openSectionBtn')} <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Local Businesses, Markets & Sponsored Partners */}
      <section className="section section-muted" aria-labelledby="businesses-home-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">{t('bizEyebrow')}</span>
              <h2 id="businesses-home-heading" className="section-title">
                {t('bizTitle')}
              </h2>
              <p className="section-desc">{t('bizDesc')}</p>
            </div>
            <Link to="/businesses" className="btn btn-outline">
              {t('allBizBtn')} <ArrowRight size={16} />
            </Link>
          </div>

          {sponsoredBusinessCards.length > 0 && (
            <div style={{ marginBottom: 22 }}>
              <SponsoredBanner placement="sponsored_business" campaigns={campaigns} />
            </div>
          )}

          <div className="grid-3">
            {bundle.businesses.map((biz) => (
              <article key={biz.id} className="card card-interactive">
                <img
                  src={biz.imageUrl}
                  alt={`${biz.name} — ${biz.category} in ${biz.address}, Quetta`}
                  width={1200}
                  height={896}
                  className="card-img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="card-body">
                  <div className="card-meta-row">
                    <span className="badge badge-navy">{biz.category}</span>
                    <VerificationBadge status={biz.verificationStatus} />
                  </div>
                  <h3 className="card-title">{biz.name}</h3>
                  <p className="card-text">{biz.description}</p>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                    {biz.address} · {biz.openingHours}
                  </div>
                  <div className="card-footer">
                    <Link to={`/businesses?item=${biz.id}`} className="btn btn-outline">
                      {t('viewProfileBtn')}
                    </Link>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${biz.latitude},${biz.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <Navigation size={14} /> {t('directionsBtn')}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Useful Government Apps & Official Portals */}
      <UsefulAppsSection compactHeader />

      {/* Android Feature Showcase */}
      <AndroidShowcase />

      {/* Founder Section */}
      <section className="section section-navy" aria-labelledby="home-founder-heading">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
              <BrandMark size={56} />
              <div>
                <span className="badge" style={{ background: 'rgba(213,168,75,0.22)', color: '#FDE68A' }}>
                  {FOUNDER_PROFILE.title}
                </span>
                <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.74)', marginTop: 4 }}>
                  {FOUNDER_PROFILE.location}
                </div>
              </div>
            </div>
            <h2 id="home-founder-heading" className="section-title" style={{ color: '#fff', fontSize: 'clamp(1.8rem, 3.6vw, 2.55rem)' }}>
              {FOUNDER_PROFILE.name}
            </h2>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.16rem', color: '#93C5FD', marginTop: 10 }}>
              &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
            </p>
            <p style={{ marginTop: 10, fontWeight: 600, color: '#fde68a', fontSize: '0.96rem' }}>
              {FOUNDER_PROFILE.tagline}
            </p>
            <p style={{ marginTop: 12, color: 'rgba(255,255,255,0.88)', maxWidth: 560 }}>
              {FOUNDER_PROFILE.bio}
            </p>
            <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link to="/founder/harsh-sanam/" className="btn btn-accent">
                {t('readFounderProfile')} <ArrowRight size={16} />
              </Link>
              <a
                href={FOUNDER_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} /> {t('chatWhatsApp')}
              </a>
              <Link to="/about" className="btn btn-ghost-light">
                {t('aboutDigitalQuetta')}
              </Link>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: 'var(--radius-xl)',
              padding: 26,
            }}
          >
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fde68a', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {t('quettaFactsHeading')}
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
              {CITY_QUICK_FACTS.map((fact) => (
                <li key={fact.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 10 }}>
                  <span style={{ color: 'rgba(255,255,255,0.78)' }}>{fact.title}</span>
                  <strong style={{ color: '#fff', textAlign: 'right' }}>{fact.value}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact & WhatsApp Community Desk */}
      <ContactWhatsAppSection />

      {/* Coming Soon Roadmap */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">{t('roadmapEyebrow')}</span>
              <h2 className="section-title">{t('roadmapTitle')}</h2>
              <p className="section-desc">{t('roadmapDesc')}</p>
            </div>
          </div>

          <div className="grid-cards">
            {UPCOMING_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <article key={feat.title} className="card">
                  <div className="card-body">
                    <div className="card-meta-row" style={{ justifyContent: 'space-between' }}>
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 12,
                          background: 'var(--mist-surface)',
                          color: 'var(--navy-primary)',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        <Icon size={20} />
                      </div>
                      <span className="badge badge-planned">{t('upcomingReleaseBadge')}</span>
                    </div>
                    <h3 className="card-title" style={{ marginTop: 4 }}>{feat.title}</h3>
                    <p className="card-text">{feat.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="banner banner-info" style={{ marginTop: 26 }}>
            <ShieldCheck size={20} style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: '0.88rem' }}>
              <strong>Shared Backend &amp; AI Automation ({PLATFORM_ROADMAP.length} platform milestones):</strong> Android and Web synchronize against one Supabase PostgreSQL database, Row Level Security policies, Edge Function (<code>ai-collector</code>), <code>pg_cron</code> schedule, and Admin console.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
