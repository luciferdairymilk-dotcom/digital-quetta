import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react';
import { FOUNDER_PROFILE } from '../data/sampleCityData';

interface ContactWhatsAppSectionProps {
  compact?: boolean;
}

export function ContactWhatsAppSection({ compact = false }: ContactWhatsAppSectionProps) {
  return (
    <section
      className={compact ? '' : 'section section-muted'}
      aria-labelledby="contact-whatsapp-heading"
    >
      <div className={compact ? '' : 'container'}>
        <div
          className="whatsapp-contact-panel"
          style={{
            background: 'linear-gradient(135deg, #0b1f3a 0%, #132d54 62%, #1b3b6b 100%)',
            color: '#ffffff',
            borderRadius: 26,
            padding: compact ? '28px 24px' : '42px 36px',
            boxShadow: 'var(--shadow-lg)',
            display: 'grid',
            gap: 24,
            alignItems: 'center',
          }}
        >
          <div>
            <span
              className="badge"
              style={{
                background: 'rgba(37, 211, 102, 0.18)',
                color: '#86efac',
                border: '1px solid rgba(134, 239, 172, 0.35)',
                marginBottom: 12,
              }}
            >
              <MessageCircle size={14} /> Direct Community Desk · {FOUNDER_PROFILE.whatsappNumber}
            </span>
            <h2
              id="contact-whatsapp-heading"
              className="section-title"
              style={{ color: '#ffffff', fontSize: compact ? '1.5rem' : 'clamp(1.7rem, 3vw, 2.25rem)' }}
            >
              Have News, Ideas or Suggestions?
            </h2>
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.86)',
                marginTop: 12,
                maxWidth: 660,
                fontSize: '0.98rem',
                lineHeight: 1.65,
              }}
            >
              Have something important to share about Quetta? Help us keep our city connected. Send us breaking news, job announcements, education updates, business information, suggestions or partnership inquiries.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 22 }}>
              <a
                href={FOUNDER_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} /> Chat with Founder on WhatsApp
              </a>
              <Link to="/contact" className="btn btn-ghost-light">
                Open Full Contact Page <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderRadius: 18,
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#93c5fd' }}>
              Direct Founder Line
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem', color: '#ffffff' }}>
              {FOUNDER_PROFILE.name}
            </div>
            <div style={{ fontSize: '0.86rem', color: 'rgba(255, 255, 255, 0.82)' }}>
              {FOUNDER_PROFILE.title}
            </div>
            <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#86efac' }}>
              WhatsApp: {FOUNDER_PROFILE.whatsappNumber}
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginTop: 4, fontSize: '0.8rem', color: 'rgba(255,255,255,0.75)' }}>
              <ShieldCheck size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>Submitted updates are verified against official sources before publishing to Android &amp; Web.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
