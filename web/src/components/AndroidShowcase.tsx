import { CheckCircle2, Clock, ExternalLink, Briefcase, Compass, Hospital, Newspaper, School, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PLATFORM_ROADMAP } from '../data/sampleCityData';

export function AndroidShowcase() {
  const available = PLATFORM_ROADMAP.filter((f) => f.status === 'Available in v1.0');
  const planned = PLATFORM_ROADMAP.filter((f) => f.status === 'Upcoming Planned');

  return (
    <section className="section section-muted" aria-labelledby="showcase-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Native Android &amp; Web Ecosystem</span>
            <h2 id="showcase-heading" className="section-title">
              Built for Android. Connected Everywhere.
            </h2>
            <p className="section-desc">
              Digital Quetta pairs a native Kotlin &amp; Jetpack Compose Android application with this responsive platform—both synchronized with the same Supabase database.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link to="/get-app" className="btn btn-primary">
              Download Android App
            </Link>
            <Link to="/services" className="btn btn-outline">
              Platform Architecture <ExternalLink size={15} />
            </Link>
          </div>
        </div>

        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div className="phone-frame" aria-label="Digital Quetta Android App Preview">
            <div className="phone-screen">
              <div
                style={{
                  background: '#ffffff',
                  padding: '10px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid #e2e8f0',
                }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem', color: '#0A192F' }}>
                    Digital Quetta
                  </div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>Quetta · Balochistan</div>
                </div>
                <span className="badge badge-navy">Android v1.0</span>
              </div>

              <div className="phone-hero-card">
                <img
                  src="/images/quetta-murdar.jpg"
                  alt="Digital Quetta Android app preview overlooking Quetta boulevards and Murdar mountains"
                  width={1376}
                  height={768}
                  loading="lazy"
                  decoding="async"
                />
                <div className="phone-hero-overlay">
                  <div style={{ fontSize: '0.66rem', color: '#FDE68A', fontWeight: 600 }}>Quetta, Balochistan</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.96rem' }}>
                    Your City. One Platform.
                  </div>
                </div>
              </div>

              <div style={{ padding: 12, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                {[
                  { label: 'Explore', icon: <Compass size={15} />, to: '/explore' },
                  { label: 'Emergency', icon: <Hospital size={15} />, to: '/emergency' },
                  { label: 'Education', icon: <School size={15} />, to: '/education' },
                  { label: 'Jobs', icon: <Briefcase size={15} />, to: '/jobs' },
                  { label: 'Business', icon: <Store size={15} />, to: '/businesses' },
                  { label: 'News', icon: <Newspaper size={15} />, to: '/news' },
                ].map((tile) => (
                  <Link
                    key={tile.label}
                    to={tile.to}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: 10,
                      padding: '8px 6px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      color: '#0A192F',
                    }}
                  >
                    {tile.icon}
                    <span>{tile.label}</span>
                  </Link>
                ))}
              </div>

              <div
                style={{
                  background: '#ffffff',
                  borderTop: '1px solid #e2e8f0',
                  padding: '8px 10px',
                  display: 'flex',
                  justifyContent: 'space-around',
                  fontSize: '0.66rem',
                  fontWeight: 600,
                  color: '#475569',
                }}
              >
                <span style={{ color: '#0A192F' }}>Home</span>
                <span>Explore</span>
                <span>News</span>
                <span>Services</span>
                <span>Profile</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card" style={{ padding: 22 }}>
              <div className="card-meta-row" style={{ marginBottom: 10 }}>
                <span className="badge badge-verified">
                  <CheckCircle2 size={14} /> Available in v1.0
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {available.map((item) => (
                  <div key={item.id}>
                    <div style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>{item.title}</div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{item.description}</div>
                  </div>
                ))}
                <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  <strong>Direct Native Actions:</strong> Google Maps routing, instant Rescue 1122 / Police 15 dialing, article sharing, and persistent offline bookmarks.
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: 22 }}>
              <div className="card-meta-row" style={{ marginBottom: 10 }}>
                <span className="badge badge-planned">
                  <Clock size={14} /> Planned Future Releases
                </span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBottom: 12 }}>
                Transparently separated from live v1.0 modules:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {planned.map((item) => (
                  <span key={item.id} className="badge badge-sample">
                    {item.title} · Upcoming
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
