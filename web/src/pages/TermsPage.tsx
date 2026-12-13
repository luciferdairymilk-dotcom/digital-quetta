import { Link } from 'react-router-dom';
import { FileText, ShieldCheck, ExternalLink } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { FOUNDER_PROFILE } from '../data/sampleCityData';
import { usePageMeta } from '../hooks/usePageMeta';

export function TermsPage() {
  usePageMeta(
    'Terms of Use — Digital Quetta | Verification & Platform Guidelines',
    'Terms of Use for Digital Quetta governing civic directory usage, official portal verification, automated source aggregation, and sponsored local listings.',
    {
      path: '/terms',
      keywords: ['Digital Quetta terms', 'Quetta platform terms of use'],
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Terms of Use', path: '/terms' },
      ],
    },
  );

  return (
    <>
      <PageHero
        eyebrow="Platform Governance"
        title="Terms of Use"
        description="Guidelines for using Digital Quetta’s city directory, verifying public notices directly with official institutions, and submitting community updates."
        imageUrl="/images/explore-heritage.jpg"
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 880, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <article className="card" style={{ padding: 26 }}>
            <div className="card-meta-row" style={{ marginBottom: 10 }}>
              <span className="badge badge-navy">
                <FileText size={13} /> Civic Information Platform
              </span>
              <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                Updated: December 13, 2026
              </span>
            </div>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 10 }}>1. Independent City Information Hub</h2>
            <p className="card-text">
              Digital Quetta—founded by <strong>{FOUNDER_PROFILE.name}</strong>—is an independent civic information and discovery platform for Quetta, Balochistan. Unless explicitly stated otherwise, Digital Quetta is not a government ministry and links directly to official sources for authoritative submissions and forms.
            </p>
          </article>

          <article className="card" style={{ padding: 26 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <ShieldCheck size={18} color="var(--emerald)" />
              <h2 style={{ fontSize: '1.25rem' }}>2. Verification &amp; Official Portal Confirmation</h2>
            </div>
            <p className="card-text">
              Every update displays its verification status (<em>Verified</em>, <em>Pending Verification</em>, <em>Unconfirmed Date</em>, or <em>Expired</em>), publication date (when confirmed), last-verified date, and original source link. Users applying for jobs, scholarships, university admissions, or public services must always confirm final deadlines and fee schedules directly on the linked official portal.
            </p>
          </article>

          <article className="card" style={{ padding: 26 }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: 10 }}>3. Emergency Helplines</h2>
            <p className="card-text">
              In life-threatening medical, fire, or security emergencies, immediately call <strong>1122</strong> (Rescue 1122 / MERC 1122) or <strong>15</strong> (Balochistan Police) directly rather than relying solely on web pages.
            </p>
          </article>

          <article className="card" style={{ padding: 26 }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: 10 }}>4. Sponsored Promotions &amp; Submissions</h2>
            <p className="card-text" style={{ marginBottom: 14 }}>
              Paid business promotions are distinctly marked <strong>Sponsored</strong> or <strong>Advertisement</strong>. Community submissions sent via WhatsApp or Contact forms must be truthful, lawful, and free of defamation or unverified rumors.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link to="/privacy" className="btn btn-primary">
                Privacy Policy
              </Link>
              <Link to="/contact" className="btn btn-outline">
                <ExternalLink size={15} /> Contact &amp; Tips
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
