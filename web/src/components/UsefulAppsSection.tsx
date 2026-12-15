import { useMemo, useState } from 'react';
import { ExternalLink, Globe, Smartphone } from 'lucide-react';
import { USEFUL_APPS_AND_SERVICES } from '../data/sampleCityData';
import { UsefulAppService } from '../types/city';

type ChannelFilter = 'all' | 'android_app' | 'official_website';
type ServiceCategoryFilter = 'All' | UsefulAppService['category'];

const SERVICE_CATEGORIES: ServiceCategoryFilter[] = [
  'All',
  'Citizen Services',
  'Jobs & Careers',
  'Education & Boards',
  'Utilities & Safety',
  'Travel & Identity',
];

interface UsefulAppsSectionProps {
  compactHeader?: boolean;
}

export function UsefulAppsSection({ compactHeader = false }: UsefulAppsSectionProps) {
  const [channel, setChannel] = useState<ChannelFilter>('all');
  const [category, setCategory] = useState<ServiceCategoryFilter>('All');

  const filtered = useMemo(() => {
    return USEFUL_APPS_AND_SERVICES.filter((svc) => {
      const channelOk = channel === 'all' || svc.type === channel;
      const categoryOk = category === 'All' || svc.category === category;
      return channelOk && categoryOk;
    });
  }, [channel, category]);

  const androidCount = useMemo(
    () => USEFUL_APPS_AND_SERVICES.filter((s) => s.type === 'android_app').length,
    [],
  );
  const websiteCount = useMemo(
    () => USEFUL_APPS_AND_SERVICES.filter((s) => s.type === 'official_website').length,
    [],
  );

  return (
    <section className={compactHeader ? 'section' : ''} aria-labelledby="useful-apps-heading">
      <div className={compactHeader ? 'container' : ''}>
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Verified Digital Tools for Quetta</span>
            <h2 id="useful-apps-heading" className="section-title">
              Useful Government Apps &amp; Official Websites
            </h2>
            <p className="section-desc">
              Verified Google Play Android applications alongside official provincial and federal citizen portals. Official Websites are clearly distinguished from Android Apps.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button
              type="button"
              className={`chip ${channel === 'all' ? 'active' : ''}`}
              onClick={() => setChannel('all')}
            >
              All ({USEFUL_APPS_AND_SERVICES.length})
            </button>
            <button
              type="button"
              className={`chip ${channel === 'android_app' ? 'active' : ''}`}
              onClick={() => setChannel('android_app')}
            >
              <Smartphone size={14} /> Android Apps ({androidCount})
            </button>
            <button
              type="button"
              className={`chip ${channel === 'official_website' ? 'active' : ''}`}
              onClick={() => setChannel('official_website')}
            >
              <Globe size={14} /> Official Websites ({websiteCount})
            </button>
          </div>
        </div>

        <div className="chips-scroll-mobile" style={{ marginBottom: 20 }}>
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid-cards">
          {filtered.map((svc) => {
            const isPlay = svc.type === 'android_app';
            return (
              <article key={svc.id} className="useful-service-card">
                <div className="card-meta-row" style={{ justifyContent: 'space-between' }}>
                  <span className={isPlay ? 'badge badge-playstore' : 'badge badge-website'}>
                    {isPlay ? <Smartphone size={12} /> : <Globe size={12} />}
                    {svc.badgeLabel}
                  </span>
                  <span className="badge badge-navy">{svc.category}</span>
                </div>

                <div>
                  <h3 className="card-title" style={{ fontSize: '1.05rem' }}>{svc.name}</h3>
                  <div style={{ fontSize: '0.79rem', color: 'var(--ink-muted)', marginTop: 2 }}>
                    {svc.provider}
                  </div>
                </div>

                <p className="card-text" style={{ fontSize: '0.88rem' }}>{svc.description}</p>

                <div style={{ marginTop: 'auto', paddingTop: 6 }}>
                  <a
                    href={svc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${isPlay ? 'btn-primary' : 'btn-outline'}`}
                    style={{ width: '100%' }}
                  >
                    <ExternalLink size={15} />
                    {isPlay ? 'Open on Google Play' : 'Visit Official Website'}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
