import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  CloudSun,
  Compass,
  Download,
  Droplets,
  ExternalLink,
  Hospital,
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
} from 'lucide-react';
import { AndroidShowcase } from '../components/AndroidShowcase';
import { ContactWhatsAppSection } from '../components/ContactWhatsAppSection';
import { QuettaPulseSection } from '../components/QuettaPulseSection';
import { VerificationBadge } from '../components/VerificationBadge';
import {
  CITY_QUICK_FACTS,
  FOUNDER_PROFILE,
  PLATFORM_ROADMAP,
} from '../data/sampleCityData';
import { useCityDirectory } from '../hooks/useCityDirectory';
import { usePageMeta } from '../hooks/usePageMeta';
import { searchCityDirectory } from '../services/cityRepository';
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

export function HomePage() {
  usePageMeta(
    'Digital Quetta — Your City. One Digital Platform. | Built by Harsh Sanam',
    'Building a Connected Digital Future for Quetta. Live Quetta Pulse, BPSC & ASF jobs, BUITEMS & UoB admissions, BEEF scholarships, Rescue 1122, local businesses, and landmark photography.',
  );

  const { bundle, loading, reload } = useCityDirectory();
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
  const jobsList = bundle.updates.filter((u) => u.kind === 'job');
  const scholarshipsList = bundle.updates.filter((u) => u.kind === 'scholarship');
  const educationUpdates = bundle.updates.filter((u) => u.kind === 'education');
  const newsUpdates = bundle.updates.filter((u) => u.kind === 'news' || u.kind === 'announcement');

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
      title: 'News & Pulse',
      desc: 'CDWP flyovers, provincial announcements, QESCO & road advisories.',
      image: '/images/quetta-murdar.jpg',
      icon: Newspaper,
      to: '/news',
      badge: `${newsUpdates.length} Active Bulletins`,
    },
    {
      title: 'Jobs & Careers',
      desc: 'BPSC provincial recruitment, ASF portals & verified Balochistan vacancies.',
      image: '/images/explore-heritage.jpg',
      icon: Briefcase,
      to: '/jobs',
      badge: `${jobsList.length} Recruitment Portals`,
    },
    {
      title: 'Universities & Education',
      desc: 'BUITEMS, University of Balochistan, SBKWU, BUMHS & OAS portals.',
      image: '/images/education-civic.jpg',
      icon: School,
      to: '/education',
      badge: `${bundle.institutions.length} Campuses`,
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
      desc: 'Rescue 1122, Sandeman Civil Hospital, BMCH, Trauma Center & Police 15.',
      image: '/images/quetta-hero.jpg',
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
      {/* Hero Section */}
      <section className="hero-banner">
        <img
          src="/images/quetta-murdar.jpg"
          alt="Quetta boulevards nestled beneath Murdar and Chiltan mountain peaks at golden dusk"
          className="hero-bg-img"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="container hero-grid">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }}>
                <MapPin size={14} color="#FDE68A" /> Quetta, Balochistan, Pakistan
              </span>
              <span className="badge" style={{ background: 'rgba(21,128,61,0.38)', color: '#dcfce7' }}>
                {bundle.dataSourceMode}
              </span>
              <span lang="ur" dir="rtl" className="urdu-inline" style={{ fontSize: '0.88rem', color: '#FDE68A', fontWeight: 600 }}>
                خوش آمدید · کوئٹہ
              </span>
            </div>

            <h1 className="hero-title">QUETTA, CONNECTED.</h1>
            <p className="hero-subtitle">One City. One Platform. Endless Possibilities.</p>
            <p className="hero-copy">
              <strong>{FOUNDER_PROFILE.tagline}</strong> Explore verified Quetta news, BPSC &amp; ASF jobs, BUITEMS &amp; UoB admissions, BEEF scholarships, 24/7 Rescue 1122 healthcare, local businesses, and iconic mountain landmarks.
            </p>

            <div className="hero-cta-row">
              <Link to="/get-app" className="btn btn-gold">
                <Download size={17} /> Download Android App
              </Link>
              <a href="#quetta-pulse" className="btn btn-accent">
                Explore Quetta Pulse <ArrowRight size={17} />
              </a>
              <Link to="/explore" className="btn btn-ghost-light">
                Places &amp; Landmarks
              </Link>
            </div>

            <div className="hero-stats-strip">
              <div className="hero-stat-pill">
                <div className="hero-stat-value">{bundle.locations.length}+</div>
                <div className="hero-stat-label">Verified Landmarks</div>
              </div>
              <div className="hero-stat-pill">
                <div className="hero-stat-value">{bundle.institutions.length}</div>
                <div className="hero-stat-label">Major Universities</div>
              </div>
              <div className="hero-stat-pill">
                <div className="hero-stat-value">12</div>
                <div className="hero-stat-label">Quetta Pulse Feeds</div>
              </div>
              <div className="hero-stat-pill">
                <div className="hero-stat-value">24/7</div>
                <div className="hero-stat-label">Rescue 1122 &amp; Police 15</div>
              </div>
            </div>
          </div>

          {/* Interactive Search & City Snapshot Card */}
          <div className="card" style={{ padding: 22, color: 'var(--ink-primary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span className="badge badge-navy">Instant City Search</span>
              <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', fontWeight: 600 }}>Android &amp; Web Sync</span>
            </div>
            <h2 style={{ fontSize: '1.24rem', marginBottom: 6 }}>Search across Quetta</h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginBottom: 14 }}>
              Find BPSC jobs, BUITEMS, BEEF scholarships, Rescue 1122, Hanna Lake, Ziarat, or Liaquat Bazaar.
            </p>
            <div className="search-bar-wrap">
              <Search
                size={18}
                style={{ position: 'absolute', left: 14, color: 'var(--navy-deep)', pointerEvents: 'none' }}
              />
              <input
                type="search"
                className="search-input"
                placeholder="Try BPSC, BUITEMS, Hanna, Ziarat, BEEF…"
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
                      <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--ink-primary)' }}>{res.title}</div>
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

      {/* Live City Conditions: Weather + Emergency + Utilities Strip */}
      <section className="section section-tight section-muted" aria-label="Quetta live weather and emergency conditions">
        <div className="container grid-3">
          {/* Weather Card */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span className="badge badge-navy">
                <CloudSun size={14} /> Quetta Weather
              </span>
              <span className={`badge ${weather.isLive ? 'badge-verified' : 'badge-sample'}`}>
                {weather.isLive ? 'Live Telemetry' : 'Elevation Baseline'}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 12 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--navy-deep)' }}>
                {weather.temperatureC !== null ? `${weather.temperatureC}°C` : '1,680 m'}
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--ink-secondary)' }}>
                {weather.conditionLabel}
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 10, fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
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
            <div style={{ marginTop: 12, fontSize: '0.78rem', color: 'var(--ink-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span>{weather.sourceLabel}</span>
              <a href={weather.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--mountain-blue)', fontWeight: 600 }}>
                PMD Forecast →
              </a>
            </div>
          </div>

          {/* 24/7 Emergency Quick Dispatch Card */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span className="badge badge-urgent">
                <ShieldAlert size={14} /> 24/7 Emergency Helplines
              </span>
              <span className="badge badge-verified">Quetta</span>
            </div>
            <p className="card-text" style={{ marginTop: 10 }}>
              Immediate access to Rescue 1122 ambulance, Balochistan Police (15), Civil Hospital, and BMCH emergency wings.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
              <a href="tel:1122" className="btn btn-crimson" style={{ minHeight: 40, padding: '7px 14px', fontSize: '0.84rem' }}>
                <Phone size={14} /> Call 1122
              </a>
              <a href="tel:15" className="btn btn-primary" style={{ minHeight: 40, padding: '7px 14px', fontSize: '0.84rem' }}>
                <Phone size={14} /> Police 15
              </a>
              <Link to="/emergency" className="btn btn-outline" style={{ minHeight: 40, padding: '7px 14px', fontSize: '0.84rem' }}>
                All Hospitals
              </Link>
            </div>
          </div>

          {/* Utilities, Roads & Community Desk Card */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span className="badge badge-gold">Utilities, Roads &amp; Lost/Found</span>
              <span className="badge badge-navy">Civic Links</span>
            </div>
            <p className="card-text" style={{ marginTop: 10 }}>
              Check QESCO electricity portals, CDWP Quetta flyover routes, WASA notices, or submit Lost &amp; Found reports for verification.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
              <a
                href="https://www.qesco.com.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                style={{ minHeight: 40, padding: '7px 13px', fontSize: '0.84rem' }}
              >
                <ExternalLink size={14} /> QESCO Portal
              </a>
              <Link to="/contact" className="btn btn-accent" style={{ minHeight: 40, padding: '7px 13px', fontSize: '0.84rem' }}>
                Lost &amp; Found / Tips
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Quetta Pulse 12-Channel Feed */}
      <QuettaPulseSection bundle={bundle} loading={loading} onRefresh={() => void reload()} />

      {/* Featured Opportunities: Jobs + Scholarships + Admissions */}
      <section className="section section-muted" aria-labelledby="opportunities-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Careers &amp; Academic Growth</span>
              <h2 id="opportunities-heading" className="section-title">
                Featured Opportunities in Quetta &amp; Balochistan
              </h2>
              <p className="section-desc">
                Verified provincial recruitment portals, university admissions, and merit/need endowment scholarships synced from one shared source.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/jobs" className="btn btn-outline">
                All Jobs ({jobsList.length})
              </Link>
              <Link to="/scholarships" className="btn btn-primary">
                All Scholarships ({scholarshipsList.length})
              </Link>
            </div>
          </div>

          <div className="grid-2">
            {/* Jobs Spotlight Column */}
            <div className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span className="badge badge-navy">
                  <Briefcase size={14} /> Government &amp; Forces Careers
                </span>
                <Link to="/jobs" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--mountain-blue)' }}>
                  View Portal →
                </Link>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {jobsList.slice(0, 3).map((job) => (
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
                    <h3 className="card-title" style={{ fontSize: '1.03rem' }}>{job.title}</h3>
                    <p className="card-text" style={{ marginTop: 4 }}>{job.summary}</p>
                    <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        {job.organization ?? job.sourceName} · Checked {job.lastCheckedAt}
                      </span>
                      <a href={job.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--mountain-blue)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        Official Link <ExternalLink size={13} />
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
                  <Award size={14} /> Scholarships &amp; University Admissions
                </span>
                <Link to="/education" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--mountain-blue)' }}>
                  Universities →
                </Link>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[...scholarshipsList, ...educationUpdates].slice(0, 3).map((item) => (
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
                    <h3 className="card-title" style={{ fontSize: '1.03rem' }}>{item.title}</h3>
                    <p className="card-text" style={{ marginTop: 4 }}>{item.summary}</p>
                    <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        {item.organization ?? item.sourceName} · Checked {item.lastCheckedAt}
                      </span>
                      <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--mountain-blue)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        Apply / Verify <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Places & Quetta Landmarks Gallery Carousel */}
      <section className="section" aria-labelledby="landmarks-gallery-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Landmarks, Valleys &amp; Heritage</span>
              <h2 id="landmarks-gallery-heading" className="section-title">
                Discover Quetta &amp; Surrounding Highlands
              </h2>
              <p className="section-desc">
                From Hanna Lake and Hazarganji-Chiltan National Park to Liaquat Bazaar and Quaid-e-Azam Residency in Ziarat.
              </p>
            </div>
            <Link to="/explore" className="btn btn-primary">
              Full Explore Directory <ArrowRight size={16} />
            </Link>
          </div>

          <div className="gallery-track" role="region" aria-label="Quetta landmarks gallery">
            {bundle.locations.map((loc) => (
              <article key={loc.id} className="card card-interactive gallery-slide">
                <img src={loc.imageUrl} alt={loc.name} className="card-img" loading="lazy" />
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
                      View Details
                    </Link>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${loc.latitude},${loc.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <Navigation size={14} /> Map
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Image-Based Category Directory */}
      <section className="section section-muted" aria-labelledby="city-pillars-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Every Civic Pillar</span>
              <h2 id="city-pillars-heading" className="section-title">
                Explore Digital Quetta by Category
              </h2>
              <p className="section-desc">
                Direct entry points across tourism, public safety, higher education, scholarships, careers, and Quetta commerce.
              </p>
            </div>
          </div>

          <div className="grid-4">
            {categoryCards.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.title} to={item.to} className="card card-interactive">
                  <div style={{ position: 'relative', height: 142 }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(10, 25, 47, 0.85), rgba(10, 25, 47, 0.1))',
                      }}
                    />
                    <span
                      className="badge"
                      style={{
                        position: 'absolute',
                        bottom: 10,
                        left: 12,
                        background: 'rgba(255,255,255,0.92)',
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
                        Open Section <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Local Businesses & Markets */}
      <section className="section" aria-labelledby="businesses-home-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Local Economy &amp; Hospitality</span>
              <h2 id="businesses-home-heading" className="section-title">
                Featured Quetta Businesses &amp; Dining
              </h2>
              <p className="section-desc">
                Trusted hospitality, cuisine, and commercial establishments across Shahrah-e-Zarghoon, Jinnah Road, and Model Town.
              </p>
            </div>
            <Link to="/businesses" className="btn btn-outline">
              All Businesses <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {bundle.businesses.map((biz) => (
              <article key={biz.id} className="card card-interactive">
                <img src={biz.imageUrl} alt={biz.name} className="card-img" loading="lazy" />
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
                      View Profile
                    </Link>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${biz.latitude},${biz.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <Navigation size={14} /> Directions
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Android Feature Showcase */}
      <AndroidShowcase />

      {/* Founder Section */}
      <section className="section section-navy" aria-labelledby="home-founder-heading">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: 'linear-gradient(135deg, #1d5b9b 0%, #d97706 100%)',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.2rem',
                  border: '1px solid rgba(255,255,255,0.28)',
                  flexShrink: 0,
                }}
              >
                HS
              </div>
              <div>
                <span className="badge" style={{ background: 'rgba(217,119,6,0.24)', color: '#FDE68A' }}>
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
              <Link to="/founder" className="btn btn-accent">
                Read Founder Profile <ArrowRight size={16} />
              </Link>
              <a
                href={FOUNDER_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} /> Chat with Founder on WhatsApp
              </a>
              <Link to="/about" className="btn btn-ghost-light">
                About Digital Quetta
              </Link>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: 24,
              padding: 26,
            }}
          >
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fde68a', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Quetta Profile &amp; Platform Facts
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
              <span className="section-eyebrow">Transparent Roadmap</span>
              <h2 className="section-title">Coming Next to Digital Quetta</h2>
              <p className="section-desc">
                Capabilities below are clearly marked as upcoming releases, separate from currently verified live services.
              </p>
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
                      <span className="badge badge-planned">Upcoming Release</span>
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
