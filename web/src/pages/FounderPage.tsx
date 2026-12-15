import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Download, Layers, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { ContactWhatsAppSection } from '../components/ContactWhatsAppSection';
import { FOUNDER_PROFILE } from '../data/sampleCityData';
import { useLanguage } from '../contexts/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function FounderPage() {
  const { t, isUrdu } = useLanguage();

  usePageMeta(
    'Harsh Sanam – Founder of Digital Quetta',
    'Official profile of Harsh Sanam, Founder & Creator of Digital Quetta — building a connected digital future for Quetta, Balochistan across Android and Web.',
    {
      path: '/founder/harsh-sanam/',
      ogType: 'profile',
      keywords: [
        'Harsh Sanam',
        'Harsh Sanam Digital Quetta',
        'Founder of Digital Quetta',
        'Digital Quetta creator',
        'Quetta tech initiative',
      ],
      ogImage: '/images/og-digital-quetta.png',
      ogImageAlt: 'Digital Quetta — Harsh Sanam, Founder & Creator of Digital Quetta',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Founder — Harsh Sanam', path: '/founder/harsh-sanam/' },
      ],
      jsonLd: [
        {
          '@type': 'ProfilePage',
          '@id': 'https://digital-quetta.pages.dev/founder/harsh-sanam/#profile',
          url: 'https://digital-quetta.pages.dev/founder/harsh-sanam/',
          mainEntity: {
            '@type': 'Person',
            '@id': 'https://digital-quetta.pages.dev/founder/harsh-sanam/#person',
            name: FOUNDER_PROFILE.name,
            jobTitle: FOUNDER_PROFILE.title,
            description: FOUNDER_PROFILE.bio,
            url: 'https://digital-quetta.pages.dev/founder/harsh-sanam/',
            homeLocation: {
              '@type': 'Place',
              name: 'Quetta, Balochistan, Pakistan',
            },
            worksFor: {
              '@type': 'Organization',
              name: 'Digital Quetta',
              url: 'https://digital-quetta.pages.dev/',
            },
            sameAs: [FOUNDER_PROFILE.whatsappUrl],
          },
        },
      ],
    },
  );

  return (
    <>
      <section className="hero-banner" style={{ padding: '52px 0' }}>
        <img
          src="/images/quetta-murdar.jpg"
          alt="Quetta mountain skyline and Murdar peaks at dusk"
          width={1376}
          height={768}
          fetchPriority="high"
          decoding="async"
          className="hero-bg-img"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14, flexWrap: 'wrap' }}>
            <BrandMark size={52} />
            <span className="badge" style={{ background: 'rgba(213, 168, 75, 0.22)', color: '#FDE68A' }}>
              {isUrdu ? 'ڈیجیٹل کوئٹہ کے بانی و خالق' : FOUNDER_PROFILE.title}
            </span>
          </div>
          <h1 className="hero-title" style={{ marginTop: 0 }}>
            {isUrdu ? 'ہرش صنم — بانی ڈیجیٹل کوئٹہ' : FOUNDER_PROFILE.name}
          </h1>
          <p className="hero-subtitle">&ldquo;{FOUNDER_PROFILE.quote}&rdquo;</p>
          <p className="hero-copy">{FOUNDER_PROFILE.tagline}</p>

          <div className="hero-cta-row">
            <a
              href={FOUNDER_PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={17} /> {t('chatWhatsApp')}
            </a>
            <Link to="/get-app" className="btn btn-ghost-light">
              <Download size={17} /> {t('getAndroidApp')}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div className="grid-2">
            <article className="card" style={{ padding: 26 }}>
              <span className="section-eyebrow">
                {isUrdu ? 'بانی کا تعارف' : 'Founder Profile'}
              </span>
              <h2 style={{ fontSize: '1.5rem', marginBottom: 12 }}>
                {FOUNDER_PROFILE.name} — {FOUNDER_PROFILE.title}
              </h2>
              <p style={{ color: 'var(--ink-secondary)', marginBottom: 12 }}>
                {FOUNDER_PROFILE.bio}
              </p>
              <p style={{ color: 'var(--ink-secondary)' }}>
                {isUrdu
                  ? 'ڈیجیٹل کوئٹہ کو پہلے دن سے حقیقی اینڈرائیڈ ایپ آرکیٹیکچر، مشترکہ ویب پلیٹ فارم، خودکار سرور سائیڈ کلکٹر، سخت پرائیویسی حدود اور تصدیق شدہ شہری معیار کے ساتھ تیار کیا گیا ہے۔'
                  : 'Rather than shipping a disposable prototype, Digital Quetta is engineered from day one with production-grade native Android architecture, a shared React web platform, automated server-side AI collection, strict privacy boundaries, and transparent verification standards.'}
              </p>
              <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--navy-deep)', fontWeight: 600 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <MapPin size={17} /> {FOUNDER_PROFILE.location}
                </span>
                <a
                  href={FOUNDER_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#16845B' }}
                >
                  <MessageCircle size={17} /> WhatsApp: {FOUNDER_PROFILE.whatsappNumber}
                </a>
              </div>
            </article>

            <article className="card" style={{ padding: 26, background: 'var(--mist-surface)' }}>
              <span className="section-eyebrow">
                {isUrdu ? 'طویل مدتی وژن' : 'Long-Term Vision'}
              </span>
              <h2 style={{ fontSize: '1.5rem', marginBottom: 14 }}>
                {isUrdu ? 'ترقی کے تین بنیادی ستون' : 'Three Pillars of Growth'}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', gap: 12 }}>
                  <Compass size={20} color="var(--navy-deep)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>1. Verified Civic Directories</strong>
                    <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                      Reliable directories for Explore Quetta, Rescue 1122 &amp; Healthcare, Education, Scholarships, Jobs, News, and Local Businesses.
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <Layers size={20} color="var(--navy-deep)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>2. Unified Cloud &amp; AI Automation</strong>
                    <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                      Android and Web connected to one Supabase database with Row Level Security, admin moderation, and automated source discovery.
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <ShieldCheck size={20} color="var(--navy-deep)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>3. Community &amp; Smart City Services</strong>
                    <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                      Expand into citizen accounts, local marketplace storefronts, events, and smart civic notifications for Quetta.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link to="/contact" className="btn btn-primary">
              Collaborate or Partner <ArrowRight size={16} />
            </Link>
            <Link to="/services" className="btn btn-outline">
              Explore Platform Services
            </Link>
          </div>
        </div>
      </section>

      <ContactWhatsAppSection />
    </>
  );
}
