import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Pause, Play, Radio } from 'lucide-react';
import { DetailModal } from './DetailModal';
import { ShareActionButton } from './ShareActionButton';
import { VerificationBadge } from './VerificationBadge';
import { useLanguage } from '../contexts/LanguageContext';
import { CityUpdate } from '../types/city';

interface BreakingNewsTickerProps {
  updates: CityUpdate[];
}

function getSectionRouteForUpdate(item: CityUpdate): string {
  switch (item.kind) {
    case 'job':
      return `/jobs?item=${encodeURIComponent(item.id)}`;
    case 'scholarship':
      return `/scholarships?item=${encodeURIComponent(item.id)}`;
    case 'education':
      return '/education';
    case 'news':
    case 'announcement':
    default:
      return `/news?item=${encodeURIComponent(item.id)}`;
  }
}

export function BreakingNewsTicker({ updates }: BreakingNewsTickerProps) {
  const { t } = useLanguage();
  const [activeItem, setActiveItem] = useState<CityUpdate | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const breakingItems = useMemo(() => {
    const active = updates.filter((u) => u.verificationStatus !== 'expired');
    const prioritized = active.filter((u) => u.isBreaking || u.isTrending);
    return (prioritized.length > 0 ? prioritized : active).slice(0, 8);
  }, [updates]);

  if (breakingItems.length === 0) return null;

  return (
    <>
      <section className="breaking-ticker-bar" aria-label="Live Breaking News Ticker">
        <div className="container breaking-ticker-inner">
          <div className="breaking-badge">
            <span className="breaking-pulse-dot" aria-hidden="true" />
            <Radio size={13} aria-hidden="true" />
            <span>{t('breakingBadge')}</span>
          </div>

          <div className="breaking-marquee-viewport">
            <div className={`breaking-marquee-track ${isPaused ? 'is-paused' : ''}`}>
              {breakingItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="breaking-marquee-item"
                  onClick={() => setActiveItem(item)}
                >
                  <span className="breaking-item-cat">{item.category}</span>
                  <span>{item.title}</span>
                  <span className="breaking-item-source">({item.sourceName})</span>
                </button>
              ))}
              {breakingItems.map((item) => (
                <button
                  key={`${item.id}-loop`}
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="breaking-marquee-item"
                  onClick={() => setActiveItem(item)}
                >
                  <span className="breaking-item-cat">{item.category}</span>
                  <span>{item.title}</span>
                  <span className="breaking-item-source">({item.sourceName})</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="ticker-pause-btn"
            onClick={() => setIsPaused((p) => !p)}
            aria-pressed={isPaused}
            aria-label={isPaused ? t('tickerPlay') : t('tickerPause')}
            title={isPaused ? t('tickerPlay') : t('tickerPause')}
          >
            {isPaused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
      </section>

      <DetailModal
        isOpen={activeItem !== null}
        title={activeItem?.category ?? 'Breaking News'}
        onClose={() => setActiveItem(null)}
      >
        {activeItem && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <img
              src={activeItem.imageUrl}
              alt={`${activeItem.title} — ${activeItem.category} in ${activeItem.location}`}
              width={1200}
              height={896}
              decoding="async"
              style={{ width: '100%', height: 210, objectFit: 'cover', borderRadius: 16 }}
            />
            <div className="card-meta-row">
              <span className="badge badge-urgent">Breaking Bulletin</span>
              <VerificationBadge status={activeItem.verificationStatus} />
              <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                {activeItem.publishedAt ? `Published ${activeItem.publishedAt}` : 'Date Unconfirmed'} · Checked{' '}
                {activeItem.lastCheckedAt}
              </span>
            </div>
            <h2 style={{ fontSize: '1.38rem' }}>{activeItem.title}</h2>
            <p style={{ fontWeight: 600, color: 'var(--navy-primary)' }}>{activeItem.summary}</p>
            <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.7 }}>{activeItem.body}</p>
            <div style={{ padding: 14, borderRadius: 14, background: 'var(--mist-surface)', fontSize: '0.86rem' }}>
              <div><strong>Source:</strong> {activeItem.sourceName}</div>
              <div><strong>Location:</strong> {activeItem.location}</div>
              {activeItem.deadline && <div><strong>Deadline:</strong> {activeItem.deadline}</div>}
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
              <ShareActionButton
                title={activeItem.title}
                text={activeItem.summary}
                relativePath={getSectionRouteForUpdate(activeItem)}
              />
              <Link
                to={getSectionRouteForUpdate(activeItem)}
                className="btn btn-outline"
                onClick={() => setActiveItem(null)}
              >
                Go to Full Section
              </Link>
            </div>
          </div>
        )}
      </DetailModal>
    </>
  );
}
