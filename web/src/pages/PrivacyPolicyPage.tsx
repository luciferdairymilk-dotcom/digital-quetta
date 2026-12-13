import { Link } from 'react-router-dom';
import { Lock, ShieldCheck, MessageCircle } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { FOUNDER_PROFILE } from '../data/sampleCityData';
import { usePageMeta } from '../hooks/usePageMeta';

export function PrivacyPolicyPage() {
  usePageMeta(
    'Privacy Policy — Digital Quetta | Citizen Data & Transparency',
    'Read Digital Quetta’s Privacy Policy covering browser bookmarks, live weather requests, Supabase authentication for admins, advertising transparency, and external links.',
    {
      path: '/privacy',
      keywords: ['Digital Quetta privacy policy', 'Quetta platform privacy'],
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy' },
      ],
    },
  );

  return (
    <>
      <PageHero
        eyebrow="Platform Governance"
        title="Privacy Policy"
        description="Transparent overview of how Digital Quetta handles visitor privacy, local browser preferences, source links, and administrator security."
        imageUrl="/images/quetta-murdar.jpg"
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 880, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <article className="card" style={{ padding: 26 }}>
            <div className="card-meta-row" style={{ marginBottom: 10 }}>
              <span className="badge badge-verified">
                <ShieldCheck size={13} /> Citizen-First Privacy
              </span>
              <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                Effective Date: December 13, 2026
              </span>
            </div>
            <h2 style={{ fontSize: '1.35rem', marginBottom: 10 }}>1. Public Browsing Without Mandatory Accounts</h2>
            <p className="card-text">
              Visitors can browse Quetta news, jobs, universities, scholarships, emergency contacts, local businesses, and landmark guides without creating an account. Bookmarks and saved items are stored locally in your own browser storage (`localStorage`) and are not sold or shared with third-party data brokers.
            </p>
          </article>

          <article className="card" style={{ padding: 26 }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: 10 }}>2. Live Weather, Supabase Sync &amp; Server Logs</h2>
            <p className="card-text" style={{ marginBottom: 10 }}>
              When loading live Quetta weather telemetry, your browser sends a standard read request to Open-Meteo using Quetta’s fixed public coordinates (`30.18°N, 66.97°E`)—never your device’s GPS location.
            </p>
            <p className="card-text">
              When connected to Supabase, public reads are restricted strictly by Row Level Security (RLS) to published items. Only authenticated administrators sign in to access editorial, trusted-source, and campaign controls.
            </p>
          </article>

          <article className="card" style={{ padding: 26 }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: 10 }}>3. External Official Portals &amp; Sponsored Placements</h2>
            <p className="card-text" style={{ marginBottom: 10 }}>
              Digital Quetta links directly to official government, university, scholarship, emergency, and business websites (such as BPSC, BUITEMS, UoB, BEEF, HEC, QESCO, PMD). Those external websites maintain their own independent privacy policies.
            </p>
            <p className="card-text">
              Any paid promotion or local sponsorship is clearly labeled <strong>Sponsored</strong> or <strong>Advertisement</strong>. Future Google AdSense integration, if enabled after official AdSense approval, will comply with applicable cookie and consent disclosures.
            </p>
          </article>

          <article className="card" style={{ padding: 26 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <Lock size={18} color="var(--mountain-blue)" />
              <h2 style={{ fontSize: '1.25rem' }}>4. Questions &amp; Contact</h2>
            </div>
            <p className="card-text" style={{ marginBottom: 14 }}>
              For privacy questions, corrections, or removal requests, contact <strong>{FOUNDER_PROFILE.name}</strong> ({FOUNDER_PROFILE.title}) directly.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                href={FOUNDER_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} /> Contact via WhatsApp
              </a>
              <Link to="/terms" className="btn btn-outline">
                Read Terms of Use
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
