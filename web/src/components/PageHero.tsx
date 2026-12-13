import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  badgeText?: string;
  imageUrl?: string;
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  badgeText,
  imageUrl,
  children,
}: PageHeroProps) {
  const hasPhoto = Boolean(imageUrl);

  return (
    <section className={`page-hero ${hasPhoto ? 'page-hero-photo' : ''}`}>
      {hasPhoto && (
        <>
          <img
            src={imageUrl}
            alt=""
            aria-hidden="true"
            width={1376}
            height={768}
            fetchPriority="high"
            decoding="async"
            className="hero-bg-img"
            style={{ opacity: 0.28 }}
          />
          <div
            className="hero-scrim"
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(120deg, rgba(10, 25, 47, 0.96) 0%, rgba(16, 42, 76, 0.88) 65%, rgba(10, 25, 47, 0.84) 100%)',
            }}
          />
        </>
      )}
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 8,
            marginBottom: 10,
            fontSize: '0.78rem',
            color: hasPhoto ? 'rgba(255,255,255,0.75)' : 'var(--ink-muted)',
          }}
        >
          <Link to="/" style={{ fontWeight: 600 }}>
            Home
          </Link>
          <ChevronRight size={14} />
          <span>{eyebrow}</span>
          {badgeText && (
            <span
              className="badge badge-navy"
              style={
                hasPhoto
                  ? { background: 'rgba(255,255,255,0.16)', color: '#ffffff', marginLeft: 4 }
                  : { marginLeft: 4 }
              }
            >
              {badgeText}
            </span>
          )}
        </div>

        <span className="section-eyebrow">{eyebrow}</span>
        <h1 className="section-title">{title}</h1>
        <p className="section-desc">{description}</p>

        {children}
      </div>
    </section>
  );
}
