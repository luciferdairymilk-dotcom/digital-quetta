import { Link } from 'react-router-dom';
import { ExternalLink, Megaphone, Sparkles } from 'lucide-react';
import { AD_PLACEMENT_LABELS } from '../services/adCampaignService';
import { AdPlacement, SponsoredCampaign } from '../types/city';

interface SponsoredBannerProps {
  placement: AdPlacement;
  campaigns: SponsoredCampaign[];
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Renders active Admin-configured campaigns for the requested placement,
 * clearly labeled "Sponsored" or "Advertisement".
 * When no paid campaign is active, shows an honest, non-intrusive partner/AdSense-ready
 * slot rather than displaying fake ads or claiming AdSense approval.
 */
export function SponsoredBanner({
  placement,
  campaigns,
  variant = 'light',
  compact = false,
}: SponsoredBannerProps) {
  const active = campaigns.find((c) => c.placement === placement) ?? null;

  if (active) {
    const isExternal = /^https?:\/\//i.test(active.destinationUrl);
    return (
      <aside
        className={`ad-banner ${variant === 'dark' ? 'ad-banner-dark' : ''}`}
        aria-label={`${active.badgeLabel}: ${active.title}`}
        style={compact ? { padding: '14px 16px' } : undefined}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: '1 1 300px', minWidth: 0 }}>
          {active.imageUrl && (
            <img
              src={active.imageUrl}
              alt={`${active.sponsorName} — ${active.title}`}
              width={176}
              height={136}
              loading="lazy"
              decoding="async"
              className="ad-banner-media"
            />
          )}
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
              <span className="ad-badge-sponsored">{active.badgeLabel}</span>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: variant === 'dark' ? 'rgba(255,255,255,0.78)' : 'var(--ink-muted)',
                }}
              >
                {active.sponsorName}
              </span>
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: compact ? '0.98rem' : '1.08rem',
                color: variant === 'dark' ? '#ffffff' : 'var(--navy-deep)',
              }}
            >
              {active.title}
            </div>
            <p
              style={{
                fontSize: '0.86rem',
                marginTop: 2,
                color: variant === 'dark' ? 'rgba(255,255,255,0.82)' : 'var(--ink-secondary)',
              }}
            >
              {active.summary}
            </p>
          </div>
        </div>

        <div style={{ flexShrink: 0 }}>
          {isExternal ? (
            <a
              href={active.destinationUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className={`btn ${variant === 'dark' ? 'btn-accent' : 'btn-primary'}`}
            >
              <ExternalLink size={15} /> {active.ctaLabel}
            </a>
          ) : (
            <Link
              to={active.destinationUrl || '/businesses'}
              className={`btn ${variant === 'dark' ? 'btn-accent' : 'btn-primary'}`}
            >
              {active.ctaLabel}
            </Link>
          )}
        </div>
      </aside>
    );
  }

  return (
    <aside
      className={`ad-banner ${variant === 'dark' ? 'ad-slot-ready-dark' : 'ad-slot-ready'}`}
      aria-label={`Partner & AdSense-ready placement: ${AD_PLACEMENT_LABELS[placement]}`}
      style={compact ? { padding: '14px 16px' } : undefined}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: '1 1 280px', minWidth: 0 }}>
        <div
          style={{
            width: compact ? 38 : 44,
            height: compact ? 38 : 44,
            borderRadius: 12,
            background: variant === 'dark' ? 'rgba(255,255,255,0.12)' : 'var(--ice-blue)',
            display: 'grid',
            placeItems: 'center',
            flexShrink: 0,
          }}
        >
          <Megaphone size={18} color={variant === 'dark' ? '#FDE68A' : 'var(--mountain-blue)'} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 2 }}>
            <span className="ad-badge-sponsored">
              <Sparkles size={11} /> Sponsored Slot Ready
            </span>
            <span
              style={{
                fontSize: '0.75rem',
                color: variant === 'dark' ? 'rgba(255,255,255,0.72)' : 'var(--ink-muted)',
              }}
            >
              {AD_PLACEMENT_LABELS[placement]} · AdSense &amp; Local Partner Ready
            </span>
          </div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: compact ? '0.92rem' : '1rem',
              color: variant === 'dark' ? '#ffffff' : 'var(--navy-deep)',
            }}
          >
            Feature Your Quetta Business, Institution, or Campaign Here
          </div>
          {!compact && (
            <p
              style={{
                fontSize: '0.84rem',
                color: variant === 'dark' ? 'rgba(255,255,255,0.78)' : 'var(--ink-secondary)',
              }}
            >
              Managed cleanly via the Digital Quetta Admin Console with start/end dates and clear Sponsored labels—never cluttering citizen feeds.
            </p>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flexShrink: 0 }}>
        <Link
          to="/contact"
          className={`btn ${variant === 'dark' ? 'btn-ghost-light' : 'btn-outline'}`}
          style={{ padding: compact ? '7px 12px' : '9px 14px', fontSize: '0.84rem' }}
        >
          Advertise With Us
        </Link>
      </div>
    </aside>
  );
}
