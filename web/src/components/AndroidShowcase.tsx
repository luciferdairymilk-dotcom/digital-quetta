import { CheckCircle2, Clock, Download, ExternalLink, Briefcase, Compass, Hospital, Newspaper, School, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandMark } from './BrandMark';
import { useLanguage } from '../contexts/LanguageContext';
import { PLATFORM_ROADMAP } from '../data/sampleCityData';
import { useAppRelease } from '../hooks/useAppRelease';

export function AndroidShowcase() {
  const { releaseInfo, isDirectApkDownloadReady } = useAppRelease();
  const { t } = useLanguage();
  const available = PLATFORM_ROADMAP.filter((f) => f.status === 'Available in v1.0');
  const planned = PLATFORM_ROADMAP.filter((f) => f.status === 'Upcoming Planned');

  return (
    <section className="section section-muted" aria-labelledby="showcase-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">{t('androidEyebrow')}</span>
            <h2 id="showcase-heading" className="section-title">
              {t('androidTitle')}
            </h2>
            <p className="section-desc">
              {t('androidDesc')}
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {isDirectApkDownloadReady ? (
              <a href={releaseInfo.apkUrl} download="DigitalQuetta.apk" className="btn btn-primary">
                <Download size={15} /> {t('getAndroidApp')} ({releaseInfo.fileSize})
              </a>
            ) : (
              <Link to="/get-app" className="btn btn-primary">
                {t('getAndroidApp')}
              </Link>
            )}
            <Link to="/services" className="btn btn-outline">
              {t('platformArchBtn')} <ExternalLink size={15} />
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
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <BrandMark size={28} />
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.86rem', color: '#101D35' }}>
                      {t('brandName')}
                    </div>
                    <div style={{ fontSize: '0.68rem', color: '#667085' }}>Quetta · Balochistan</div>
                  </div>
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
                    {t('brandTagline')}
                  </div>
                </div>
              </div>

              <div style={{ padding: 12, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                {[
                  { label: t('navExplore'), icon: <Compass size={15} />, to: '/explore' },
                  { label: t('navEmergency'), icon: <Hospital size={15} />, to: '/emergency' },
                  { label: t('navEducation'), icon: <School size={15} />, to: '/education' },
                  { label: t('navJobs'), icon: <Briefcase size={15} />, to: '/jobs' },
                  { label: t('navBusinesses'), icon: <Store size={15} />, to: '/businesses' },
                  { label: t('navNews'), icon: <Newspaper size={15} />, to: '/news' },
                ].map((tile) => (
                  <Link
                    key={tile.to}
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
                      color: '#101D35',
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
                <span style={{ color: '#101D35' }}>{t('navHome')}</span>
                <span>{t('navExplore')}</span>
                <span>{t('navNews')}</span>
                <span>{t('navServices')}</span>
                <span>{t('navAbout')}</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card" style={{ padding: 22 }}>
              <div className="card-meta-row" style={{ marginBottom: 10 }}>
                <span className="badge badge-verified">
                  <CheckCircle2 size={14} /> {t('availableInV1')}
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
                  <Clock size={14} /> {t('plannedFuture')}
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
