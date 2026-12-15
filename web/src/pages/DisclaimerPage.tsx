import { Link } from 'react-router-dom';
import { AlertTriangle, ExternalLink, FileCheck2, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { FOUNDER_PROFILE } from '../data/sampleCityData';
import { usePageMeta } from '../hooks/usePageMeta';

export function DisclaimerPage() {
  usePageMeta(
    'Public Information Disclaimer — Digital Quetta',
    'Editorial verification standards, official government source attribution, and public information disclaimer for Digital Quetta.',
    {
      path: '/disclaimer',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Disclaimer', path: '/disclaimer' },
      ],
    },
  );

  return (
    <>
      <PageHero
        eyebrow="Transparency & Verification"
        title="Public Information Disclaimer"
        description="Digital Quetta aggregates and links official public notices, verified news wires, universities, and helplines for citizen convenience."
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 860, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="banner banner-info">
            <ShieldCheck size={20} style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: '0.92rem' }}>
              <strong>Independent Civic Technology Platform:</strong> Digital Quetta (founded by{' '}
              <strong>{FOUNDER_PROFILE.name}</strong>) is an independent civic information portal and is{' '}
              <em>not</em> an official government department of Balochistan or Pakistan unless explicitly attributed via direct source links.
            </div>
          </div>

          <article className="card" style={{ padding: 26, gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FileCheck2 size={20} color="var(--mountain-blue)" />
              <h2 style={{ fontSize: '1.22rem' }}>1. Source Attribution &amp; Timestamps</h2>
            </div>
            <p className="card-text">
              Every job notice, scholarship grant, university admission bulletin, utility advisory, and news headline displayed on Digital Quetta carries its source organization name, verification badge (Verified, Unverified, or Expired), and last-checked timestamp.
            </p>
            <p className="card-text">
              Before submitting applications, fee challans, or personal documents, users must always verify final instructions and deadlines on the linked official government or institutional portal.
            </p>
          </article>

          <article className="card" style={{ padding: 26, gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlertTriangle size={20} color="var(--saffron)" />
              <h2 style={{ fontSize: '1.22rem' }}>2. Emergency, Weather &amp; Civic Feeds</h2>
            </div>
            <p className="card-text">
              Live weather conditions are fetched from Open-Meteo for Quetta&apos;s coordinates (30.1798°N, 66.9750°E) with seasonal fallback clearly labeled when offline. Emergency dial actions trigger your phone&apos;s standard carrier dialer directly for Rescue 1122, Police 15, and local hospitals.
            </p>
          </article>

          <article className="card" style={{ padding: 26, gap: 12 }}>
            <h2 style={{ fontSize: '1.22rem' }}>3. Corrections &amp; Takedowns</h2>
            <p className="card-text">
              Notice an expired notice, broken link, or factual correction needed for a Quetta listing? Reach our editorial desk directly so we can inspect and update the shared database promptly.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
              <Link to="/contact" className="btn btn-primary">
                Report Correction
              </Link>
              <a
                href={FOUNDER_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <ExternalLink size={15} /> WhatsApp Editorial Desk
              </a>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
