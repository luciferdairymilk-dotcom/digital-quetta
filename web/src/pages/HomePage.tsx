import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  Compass,
  Download,
  ExternalLink,
  Hospital,
  MapPin,
  MessageCircle,
  Newspaper,
  Radio,
  RefreshCw,
  School,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
} from 'lucide-react';
import { AndroidShowcase } from '../components/AndroidShowcase';
import { ContactWhatsAppSection } from '../components/ContactWhatsAppSection';
import { VerificationBadge } from '../components/VerificationBadge';
import {
  CITY_QUICK_FACTS,
  FOUNDER_PROFILE,
  PLATFORM_ROADMAP,
} from '../data/sampleCityData';
import { useCityDirectory } from '../hooks/useCityDirectory';
import { usePageMeta } from '../hooks/usePageMeta';
import { searchCityDirectory } from '../services/cityRepository';

const UPCOMING_FEATURES = [
  {
    title: 'AI-Powered Quetta Citizen Chat',
    desc: 'Conversational helper for city directions, admissions dates, and verified municipal workflows.',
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
    'Digital Quetta — Quetta, Connected. | Built by Harsh Sanam',
    'Building a Connected Digital Future for Quetta. Digital Quetta connects citizens, businesses, healthcare, education, scholarships, jobs, and news across Quetta, Balochistan.',
  );

  const { bundle, loading, reload } = useCityDirectory();
  const [quickQuery, setQuickQuery] = useState('');
  const navigate = useNavigate();

  const quickResults = quickQuery.trim() ? searchCityDirectory(quickQuery, bundle).slice(0, 5) : [];
  const latestUpdates = bundle.updates.slice(0, 6);
  const scholarshipsCount = bundle.updates.filter((u) => u.kind === 'scholarship').length;
  const jobsCount = bundle.updates.filter((u) => u.kind === 'job').length;
  const newsCount = bundle.updates.filter((u) => u.kind === 'news' || u.kind === 'announcement').length;

  return (
    <>
      {/* Hero Section */}
      <section className="hero-banner">
        <img
          src="/images/quetta-hero.jpg"
          alt="Quetta mountain valley surrounded by Koh-i-Chiltan and Zarghoon peaks"
          className="hero-bg-img"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="container hero-grid">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <span className="badge badge-navy" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }}>
                <MapPin size={14} /> Quetta, Balochistan, Pakistan
              </span>
              <span className="badge badge-verified" style={{ background: 'rgba(21,128,61,0.35)', color: '#dcfce7' }}>
                {bundle.dataSourceMode}
              </span>
            </div>
            <h1 className="hero-title">QUETTA, CONNECTED.</h1>
            <p className="hero-subtitle">One City. One Platform. Endless Possibilities.</p>
            <p className="hero-copy">
              <strong>{FOUNDER_PROFILE.tagline}</strong> Digital Quetta connects citizens, trusted businesses, healthcare helplines, universities, scholarships, careers, and automated city updates across Android and Web. Founded by <strong>{FOUNDER_PROFILE.name}</strong> ({FOUNDER_PROFILE.title}).
            </p>

            <div className="hero-cta-row">
              <Link to="/get-app" className="btn btn-accent">
                <Download size={17} /> Get App
              </Link>
              <Link to="/jobs" className="btn btn-ghost-light">
                Jobs &amp; Opportunities <ArrowRight size={17} />
              </Link>
              <Link to="/scholarships" className="btn btn-ghost-light">
                Scholarships &amp; Education
              </Link>
            </div>
          </div>

          {/* Interactive Global Search Card */}
          <div className="card" style={{ padding: 22, color: 'var(--ink-primary)' }}>
            <span className="badge badge-navy" style={{ alignSelf: 'flex-start', marginBottom: 10 }}>
              Instant City Search
            </span>
            <h2 style={{ fontSize: '1.25rem', marginBottom: 6 }}>Find anything across Quetta</h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginBottom: 14 }}>
              Search BPSC, BUITEMS, BEEF scholarships, hospitals, landmarks, and local businesses.
            </p>
            <div className="search-bar-wrap">
              <Search
                size={18}
                style={{ position: 'absolute', left: 14, color: 'var(--navy-deep)', pointerEvents: 'none' }}
              />
              <input
                type="search"
                className="search-input"
                placeholder="Try BPSC, BUITEMS, Hanna, BEEF, 1122…"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                aria-label="Quick city search"
              />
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
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--sky-blue)' }}>
                        {res.type}
                      </div>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{res.title}</div>
                    </button>
                  ))
                )}
              </div>
            )}

            <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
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

      {/* Latest Updates Across Quetta */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Live &amp; Verified Feed</span>
              <h2 className="section-title">Latest Quetta &amp; Balochistan Updates</h2>
              <p className="section-desc">
                Synchronized news, BPSC/ASF recruitment portals, university admissions, and BEEF/HEC scholarships with source links and verification status.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => void reload()}
                disabled={loading}
              >
                <RefreshCw size={15} /> {loading ? 'Refreshing…' : 'Refresh Feed'}
              </button>
              <Link to="/news" className="btn btn-primary">
                All Bulletins
              </Link>
            </div>
          </div>

          <div className="grid-cards">
            {latestUpdates.map((upd) => {
              const targetRoute =
                upd.kind === 'job'
                  ? `/jobs?item=${upd.id}`
                  : upd.kind === 'scholarship'
                    ? `/scholarships?item=${upd.id}`
                    : upd.kind === 'education'
                      ? '/education'
                      : `/news?item=${upd.id}`;

              return (
                <article key={upd.id} className="card card-interactive">
                  <div className="card-body">
                    <div className="card-meta-row">
                      <span className="badge badge-latest">Latest · {upd.kind.toUpperCase()}</span>
                      {upd.isTrending && <span className="badge badge-trending">Trending</span>}
                      <VerificationBadge status={upd.verificationStatus} />
                    </div>
                    <h3 className="card-title">{upd.title}</h3>
                    <p className="card-text">{upd.summary}</p>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                      Source: <strong>{upd.sourceName}</strong> · Checked {upd.lastCheckedAt}
                    </div>
                    <div className="card-footer">
                      <Link to={targetRoute} className="btn btn-outline">
                        Read Details
                      </Link>
                      <a href={upd.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                        <ExternalLink size={14} /> Official Source
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core City Directory Shortcuts */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">One City Platform</span>
              <h2 className="section-title">Explore Every City Pillar</h2>
              <p className="section-desc">
                Real Quetta institutions, portals, healthcare helplines, landmarks, and local enterprises.
              </p>
            </div>
          </div>

          <div className="grid-cards">
            {[
              {
                title: 'Explore Quetta',
                desc: 'Hanna Lake, Hazarganji-Chiltan National Park, Urak Valley, Geological Museum & Liaquat Bazaar.',
                icon: Compass,
                to: '/explore',
                badge: `${bundle.locations.length} Verified Places`,
              },
              {
                title: 'Emergency & Healthcare',
                desc: 'Rescue 1122, Sandeman Civil Hospital, Bolan Medical Complex, Trauma Center & Police 15.',
                icon: Hospital,
                to: '/emergency',
                badge: `${bundle.emergencyFacilities.length} Verified Helplines`,
              },
              {
                title: 'News & Announcements',
                desc: 'CDWP Quetta flyovers, Balochistan skills programs, QESCO utilities & civic announcements.',
                icon: Newspaper,
                to: '/news',
                badge: `${newsCount} Active Updates`,
              },
              {
                title: 'Education Directory',
                desc: 'BUITEMS, University of Balochistan, SBKWU, BUMHS & admissions announcements.',
                icon: School,
                to: '/education',
                badge: `${bundle.institutions.length} Campuses`,
              },
              {
                title: 'Scholarships',
                desc: 'Balochistan Education Endowment Fund (BEEF) & HEC merit/need scholarship portals.',
                icon: Award,
                to: '/scholarships',
                badge: `${scholarshipsCount} Official Portals`,
              },
              {
                title: 'Jobs & Careers',
                desc: 'Balochistan Public Service Commission (BPSC) & Airports Security Force (ASF) portals.',
                icon: Briefcase,
                to: '/jobs',
                badge: `${jobsCount} Tracked Portals`,
              },
              {
                title: 'Local Businesses',
                desc: 'Quetta Serena Hotel, Lehri Sajji House, Usmania Restaurant & local enterprises.',
                icon: Store,
                to: '/businesses',
                badge: `${bundle.businesses.length} Verified Profiles`,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} className="card card-interactive">
                  <div className="card-body">
                    <div className="card-meta-row" style={{ justifyContent: 'space-between' }}>
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 12,
                          background: 'var(--ice-blue)',
                          color: 'var(--navy-deep)',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        <Icon size={22} />
                      </div>
                      <span className="badge badge-verified">{item.badge}</span>
                    </div>
                    <h3 className="card-title" style={{ marginTop: 4 }}>{item.title}</h3>
                    <p className="card-text">{item.desc}</p>
                    <div className="card-footer">
                      <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--navy-deep)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        Open Section <ArrowRight size={15} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Android Feature Showcase */}
      <AndroidShowcase />

      {/* Premium Founder Section */}
      <section className="section section-navy" aria-labelledby="home-founder-heading">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: 'linear-gradient(135deg, #2563eb 0%, #3b82c4 100%)',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.25rem',
                  border: '1px solid rgba(255,255,255,0.28)',
                  flexShrink: 0,
                }}
              >
                HS
              </div>
              <div>
                <span className="badge" style={{ background: 'rgba(217,119,6,0.22)', color: '#FDE68A' }}>
                  {FOUNDER_PROFILE.title}
                </span>
                <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.72)', marginTop: 4 }}>
                  {FOUNDER_PROFILE.location}
                </div>
              </div>
            </div>
            <h2 id="home-founder-heading" className="section-title" style={{ color: '#fff', fontSize: 'clamp(1.9rem, 3.6vw, 2.65rem)' }}>
              {FOUNDER_PROFILE.name}
            </h2>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#93C5FD', marginTop: 10 }}>
              &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
            </p>
            <p style={{ marginTop: 10, fontWeight: 600, color: '#fde68a', fontSize: '0.95rem' }}>
              {FOUNDER_PROFILE.tagline}
            </p>
            <p style={{ marginTop: 12, color: 'rgba(255,255,255,0.85)', maxWidth: 560 }}>
              {FOUNDER_PROFILE.bio}
            </p>
            <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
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
              padding: 28,
            }}
          >
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#93C5FD', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Quetta Profile &amp; Architecture
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
              {CITY_QUICK_FACTS.map((fact) => (
                <li key={fact.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 10 }}>
                  <span style={{ color: 'rgba(255,255,255,0.75)' }}>{fact.title}</span>
                  <strong style={{ color: '#fff' }}>{fact.value}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact & WhatsApp Direct Community Section */}
      <ContactWhatsAppSection />

      {/* Coming Soon Roadmap */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Transparent Roadmap</span>
              <h2 className="section-title">Coming Next to Digital Quetta</h2>
              <p className="section-desc">
                Capabilities below are clearly flagged as future releases rather than currently active features.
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
                      <span className="badge badge-planned">Upcoming · Not Yet Active</span>
                    </div>
                    <h3 className="card-title" style={{ marginTop: 4 }}>{feat.title}</h3>
                    <p className="card-text">{feat.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="banner banner-info" style={{ marginTop: 28 }}>
            <ShieldCheck size={20} style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: '0.88rem' }}>
              <strong>Shared Backend &amp; AI Automation ({PLATFORM_ROADMAP.length} roadmap milestones):</strong> Android and Web share one Supabase database, Row Level Security rules, Edge Function (<code>ai-collector</code>), <code>pg_cron</code> scheduler, and Admin moderation console.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
