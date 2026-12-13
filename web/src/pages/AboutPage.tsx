import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Download,
  Layers,
  MessageCircle,
  Mountain,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import { ContactWhatsAppSection } from '../components/ContactWhatsAppSection';
import { FOUNDER_PROFILE } from '../data/sampleCityData';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta(
    'About Digital Quetta — Founded by Harsh Sanam | Civic Mission & Architecture',
    'Building a Connected Digital Future for Quetta. Learn how Digital Quetta, founded by Harsh Sanam, unites Android and web experiences for Quetta, Balochistan.',
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">About the Platform</span>
          <h1 className="section-title">About Digital Quetta</h1>
          <p className="section-desc">
            {FOUNDER_PROFILE.tagline} A long-term civic technology initiative founded by{' '}
            <strong>{FOUNDER_PROFILE.name}</strong> ({FOUNDER_PROFILE.title}) for the people, institutions, and local enterprises of Quetta, Balochistan.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <img
              src="/images/explore-heritage.jpg"
              alt="Historic stone civic architecture and boulevard in Quetta"
              style={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: 22 }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 className="section-title">Why Digital Quetta Exists</h2>
              <p style={{ color: 'var(--ink-secondary)' }}>
                Information across Quetta—from healthcare desks, Rescue 1122, and university admissions to scholarships, job boards, and local businesses—has historically been fragmented across word-of-mouth and disconnected social feeds.
              </p>
              <p style={{ color: 'var(--ink-secondary)' }}>
                Digital Quetta brings these essential pillars into one calm, fast, and verifiable city platform designed first for everyday Android phones and extended seamlessly to the open web.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
                <Link to="/get-app" className="btn btn-primary">
                  <Download size={16} /> Get Digital Quetta App
                </Link>
                <Link to="/founder" className="btn btn-outline">
                  Founder Profile <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>

          {/* Founder Spotlight inside About Page */}
          <div
            className="card"
            style={{
              padding: 28,
              background: 'linear-gradient(135deg, #f3f6fa 0%, #eaf2fb 100%)',
              borderColor: 'rgba(11, 31, 58, 0.14)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
              <div style={{ maxWidth: 680, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span className="badge badge-navy" style={{ alignSelf: 'flex-start' }}>
                  <UserCheck size={14} /> Leadership &amp; Creation
                </span>
                <h2 style={{ fontSize: '1.5rem' }}>
                  {FOUNDER_PROFILE.name} — {FOUNDER_PROFILE.title}
                </h2>
                <p style={{ color: 'var(--navy-primary)', fontWeight: 600 }}>
                  &ldquo;{FOUNDER_PROFILE.tagline}&rdquo; · &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
                </p>
                <p style={{ color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>
                  {FOUNDER_PROFILE.bio}
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <Link to="/founder" className="btn btn-primary">
                  View Founder Profile <ArrowRight size={16} />
                </Link>
                <a
                  href={FOUNDER_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={16} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="grid-cards">
            {[
              {
                icon: Smartphone,
                title: 'Android-First Quality',
                desc: 'Native Kotlin & Jetpack Compose Android app engineered for smooth scrolling, accessibility, and offline resilience.',
              },
              {
                icon: Layers,
                title: 'Shared Supabase Architecture',
                desc: 'Unified PostgreSQL + Row Level Security + Realtime backend shared seamlessly between Android and React Web.',
              },
              {
                icon: ShieldCheck,
                title: 'Source Verification & Integrity',
                desc: 'Every entry links to its official source portal with verification status and explicit unconfirmed-date flags when dates are omitted.',
              },
              {
                icon: Mountain,
                title: 'Rooted in Quetta',
                desc: 'Visual identity inspired by Koh-i-Chiltan, Zarghoon, Hanna Lake, and Quetta’s orchard & artisan heritage.',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="card">
                  <div className="card-body">
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 12,
                        background: 'var(--ice-blue)',
                        color: 'var(--navy-deep)',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <h3 className="card-title">{card.title}</h3>
                    <p className="card-text">{card.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ContactWhatsAppSection />
    </>
  );
}
