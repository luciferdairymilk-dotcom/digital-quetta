import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  Briefcase,
  Calendar,
  Car,
  CloudSun,
  Cpu,
  Droplets,
  ExternalLink,
  Landmark,
  MapPin,
  Megaphone,
  Newspaper,
  Radio,
  RefreshCw,
  School,
  Store,
  Users,
  Zap,
} from 'lucide-react';
import { DetailModal } from './DetailModal';
import { VerificationBadge } from './VerificationBadge';
import { QUETTA_PULSE_CATEGORIES } from '../data/sampleCityData';
import { buildQuettaPulseFeed, CityDirectoryBundle } from '../services/cityRepository';
import { QuettaPulseCategory, QuettaPulseItem } from '../types/city';

interface QuettaPulseSectionProps {
  bundle: CityDirectoryBundle;
  loading: boolean;
  onRefresh: () => void;
}

export function getPulseCategoryIcon(category: QuettaPulseCategory) {
  switch (category) {
    case 'News':
      return Newspaper;
    case 'Government Notices':
      return Landmark;
    case 'Jobs':
      return Briefcase;
    case 'Education':
      return School;
    case 'Scholarships':
      return Award;
    case 'Traffic':
      return Car;
    case 'Weather':
      return CloudSun;
    case 'Electricity':
      return Zap;
    case 'Water':
      return Droplets;
    case 'Business':
      return Store;
    case 'Technology':
      return Cpu;
    case 'Events':
      return Calendar;
    case 'Emergency Alerts':
      return AlertTriangle;
    case 'Community Reports':
      return Users;
    default:
      return Radio;
  }
}

export function QuettaPulseSection({ bundle, loading, onRefresh }: QuettaPulseSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<QuettaPulseCategory>('All');
  const [activeItem, setActiveItem] = useState<QuettaPulseItem | null>(null);

  const pulseItems = useMemo(() => buildQuettaPulseFeed(bundle), [bundle]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return pulseItems.slice(0, 9);
    return pulseItems.filter((item) => item.pulseCategory === selectedCategory);
  }, [pulseItems, selectedCategory]);

  return (
    <section className="section" id="quetta-pulse" aria-labelledby="quetta-pulse-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Signature Civic Wire</span>
            <h2 id="quetta-pulse-heading" className="section-title">
              Quetta Pulse — Multi-Source City Intelligence
            </h2>
            <p className="section-desc">
              Verified bulletins across News, Jobs, Education, Scholarships, Government Notices, Traffic, Weather, Electricity, Water, Business, Technology, Events, and Emergency Alerts.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={onRefresh}
              disabled={loading}
            >
              <RefreshCw size={15} /> {loading ? 'Syncing…' : 'Refresh Feed'}
            </button>
            <Link to="/news" className="btn btn-primary">
              All Sources &amp; Wire
            </Link>
          </div>
        </div>

        {/* 14 Category Filter Pills */}
        <div className="chips-scroll-mobile" role="tablist" aria-label="Quetta Pulse categories">
          {QUETTA_PULSE_CATEGORIES.map((category) => {
            const Icon = getPulseCategoryIcon(category);
            const count =
              category === 'All'
                ? pulseItems.length
                : pulseItems.filter((item) => item.pulseCategory === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`chip ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                <Icon size={14} />
                <span>{category}</span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    opacity: selectedCategory === category ? 0.9 : 0.65,
                    fontWeight: 700,
                  }}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Loading Skeletons */}
        {loading && pulseItems.length === 0 ? (
          <div className="grid-cards" style={{ marginTop: 22 }}>
            {[1, 2, 3].map((n) => (
              <div key={n} className="card" style={{ padding: 20, gap: 12 }}>
                <div className="skeleton-line" style={{ width: '42%' }} />
                <div className="skeleton-line" style={{ width: '90%', height: 20 }} />
                <div className="skeleton-line" style={{ width: '78%' }} />
                <div className="skeleton-line" style={{ width: '60%' }} />
              </div>
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="card" style={{ padding: 32, textAlign: 'center', marginTop: 22 }}>
            <Megaphone size={28} color="var(--mountain-blue)" style={{ marginInline: 'auto', marginBottom: 10 }} />
            <h3 className="card-title">No active updates under {selectedCategory} right now</h3>
            <p className="card-text" style={{ marginTop: 6, maxWidth: 480, marginInline: 'auto' }}>
              Digital Quetta never fabricates announcements. Check back once the AI Collector checks sources or submit a verified update.
            </p>
            <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={() => setSelectedCategory('All')}>
                View All Channels
              </button>
              <Link to="/contact" className="btn btn-outline">
                Submit Tip
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid-cards" style={{ marginTop: 22 }}>
            {filteredItems.map((item) => {
              const Icon = getPulseCategoryIcon(item.pulseCategory);
              return (
                <article key={item.id} className="card card-interactive">
                  <div style={{ position: 'relative' }}>
                    <img
                      src={item.imageUrl}
                      alt={`${item.title} — ${item.pulseCategory} in ${item.location}`}
                      width={1200}
                      height={896}
                      className="card-img"
                      loading="lazy"
                      decoding="async"
                      style={{ height: 164 }}
                    />
                    <span
                      className="badge"
                      style={{
                        position: 'absolute',
                        top: 12,
                        left: 12,
                        background: 'rgba(10, 25, 47, 0.88)',
                        color: '#ffffff',
                        backdropFilter: 'blur(6px)',
                      }}
                    >
                      <Icon size={13} color="#FDE68A" /> {item.pulseCategory}
                    </span>
                  </div>
                  <div className="card-body">
                    <div className="card-meta-row">
                      <span
                        className={`badge ${
                          item.originType === 'Live Supabase / AI'
                            ? 'badge-latest'
                            : item.originType === 'Community Desk'
                              ? 'badge-gold'
                              : 'badge-navy'
                        }`}
                      >
                        {item.originType}
                      </span>
                      <VerificationBadge status={item.verificationStatus} />
                      {item.isTrending && <span className="badge badge-trending">Trending</span>}
                    </div>

                    <h3 className="card-title">{item.title}</h3>
                    <p className="card-text">{item.summary}</p>

                    <div
                      style={{
                        fontSize: '0.79rem',
                        color: 'var(--ink-muted)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 4,
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <MapPin size={13} /> {item.location}
                      </span>
                      <span>
                        Source: <strong>{item.sourceName}</strong>
                      </span>
                      <span>
                        {item.publishedAt ? `Published ${item.publishedAt} · ` : ''}
                        Last verified: {item.lastCheckedAt}
                      </span>
                    </div>

                    <div className="card-footer">
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => setActiveItem(item)}
                      >
                        Read Brief
                      </button>
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        <ExternalLink size={14} /> Official Source
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <DetailModal
        isOpen={activeItem !== null}
        title={activeItem?.pulseCategory ?? 'Quetta Pulse'}
        onClose={() => setActiveItem(null)}
      >
        {activeItem && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <img
              src={activeItem.imageUrl}
              alt={`${activeItem.title} — ${activeItem.pulseCategory} update for ${activeItem.location}`}
              width={1200}
              height={896}
              decoding="async"
              style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 16 }}
            />
            <div className="card-meta-row">
              <span className="badge badge-navy">{activeItem.originType}</span>
              <VerificationBadge status={activeItem.verificationStatus} />
              <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                {activeItem.publishedAt ? `Published ${activeItem.publishedAt} · ` : ''}
                Last verified {activeItem.lastCheckedAt}
              </span>
            </div>
            <h2 style={{ fontSize: '1.42rem' }}>{activeItem.title}</h2>
            <p style={{ fontWeight: 600, color: 'var(--navy-primary)' }}>{activeItem.summary}</p>
            <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.7 }}>{activeItem.body}</p>
            <div style={{ padding: 14, borderRadius: 14, background: 'var(--mist-surface)', fontSize: '0.86rem' }}>
              <div><strong>Source:</strong> {activeItem.sourceName}</div>
              <div><strong>Location:</strong> {activeItem.location}</div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                href={activeItem.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <ExternalLink size={16} /> Open Original Source
              </a>
              <Link
                to={activeItem.targetRoute}
                className="btn btn-outline"
                onClick={() => setActiveItem(null)}
              >
                Explore Full Section
              </Link>
            </div>
          </div>
        )}
      </DetailModal>
    </section>
  );
}
