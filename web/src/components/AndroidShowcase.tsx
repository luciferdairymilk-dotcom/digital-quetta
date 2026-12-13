import { CheckCircle2, Clock, Compass, Hospital, Newspaper, School, Store, Briefcase } from 'lucide-react';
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
            <span className="section-eyebrow">Android-First Platform</span>
            <h2 id="showcase-heading" className="section-title">
              Built for Android. Unified on the Web.
            </h2>
            <p className="section-desc">
              Digital Quetta launches with a native Kotlin &amp; Jetpack Compose Android application and a shared web platform backed by a unified Supabase schema.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link to="/get-app" className="btn btn-primary">
              Get Android App
            </Link>
            <Link to="/services" className="btn btn-outline">
              Compare Available vs Planned
            </Link>
          </div>
        </div>

        <div className="grid-2" style={{ alignItems: 'center' }}>
          {/* Interactive visual mockup matching the real Android Home screen */}
          <div className="phone-frame" aria-label="Digital Quetta Android App Visual Preview">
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
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem', color: '#0B1F3A' }}>
                    Digital Quetta
                  </div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>Quetta · Balochistan</div>
                </div>
                <span className="badge badge-navy">Android v1.0</span>
              </div>

              <div className="phone-hero-card">
                <img src="/images/quetta-hero.jpg" alt="Quetta mountain valley preview" />
                <div className="phone-hero-overlay">
                  <div style={{ fontSize: '0.68rem', opacity: 0.9 }}>Quetta, Balochistan</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem' }}>
                    Welcome to Digital Quetta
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
                      color: '#0B1F3A',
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
                <span style={{ color: '#0B1F3A' }}>Home</span>
                <span>Explore</span>
                <span>News</span>
                <span>Services</span>
                <span>Profile</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card" style={{ padding: 20 }}>
              <div className="card-meta-row" style={{ marginBottom: 10 }}>
                <span className="badge badge-verified">
                  <CheckCircle2 size={14} /> Available Now (v1.0)
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {available.map((item) => (
                  <div key={item.id}>
                    <div style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>{item.title}</div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{item.description}</div>
                  </div>
                ))}
                <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  <strong>Direct Device Actions:</strong> Map directions, one-tap telephone dialer, article sharing, and local bookmark persistence across sessions.
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <div className="card-meta-row" style={{ marginBottom: 10 }}>
                <span className="badge badge-planned">
                  <Clock size={14} /> Planned Upcoming Releases
                </span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBottom: 12 }}>
                Clearly separated from v1.0 so citizens and partners know exactly what is live today versus under active development:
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
