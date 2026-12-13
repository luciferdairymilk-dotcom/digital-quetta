import { useMemo, useState } from 'react';
import { AlertTriangle, ExternalLink, MapPin, Phone } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { VerificationBadge } from '../components/VerificationBadge';
import { buildEmergencySchemas } from '../config/seo';
import { EMERGENCY_CATEGORIES } from '../data/sampleCityData';
import { useCityDirectory } from '../hooks/useCityDirectory';
import { usePageMeta } from '../hooks/usePageMeta';
import { EmergencyCategory } from '../types/city';

export function EmergencyPage() {
  const { bundle } = useCityDirectory();

  usePageMeta(
    'Quetta Emergency Numbers & Hospitals — Rescue 1122, BMCH & Police 15 | Digital Quetta',
    '24/7 emergency contacts in Quetta: Rescue 1122, Sandeman Provincial Civil Hospital, Bolan Medical Complex (BMCH), Trauma Center, and Balochistan Police 15.',
    {
      path: '/emergency',
      keywords: [
        'Quetta emergency numbers',
        'Rescue 1122 Quetta',
        'Quetta hospitals',
        'Sandeman Hospital Quetta',
        'BMCH Quetta',
        'Police 15 Quetta',
        'Digital Quetta',
      ],
      ogImage: '/images/quetta-hero.jpg',
      ogImageAlt: 'Quetta valley view — 24/7 Emergency and Healthcare Directory',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Emergency & Healthcare', path: '/emergency' },
      ],
      jsonLd: [
        {
          '@type': 'WebPage',
          name: 'Quetta Emergency & Healthcare Helplines',
          description: 'Verified emergency services and public hospitals in Quetta, Balochistan.',
        },
        ...buildEmergencySchemas(bundle.emergencyFacilities),
      ],
    },
  );
  const [selectedCategory, setSelectedCategory] = useState<EmergencyCategory>('All');

  const filtered = useMemo(() => {
    return bundle.emergencyFacilities.filter(
      (f) => selectedCategory === 'All' || f.category === selectedCategory,
    );
  }, [bundle.emergencyFacilities, selectedCategory]);

  return (
    <>
      <PageHero
        eyebrow="Public Safety & Care"
        title="Emergency & Healthcare"
        description="Rescue 1122, Sandeman Provincial Civil Hospital, Bolan Medical Complex (BMCH), Trauma Center, and Balochistan Police citizen helplines."
        badgeText={bundle.dataSourceMode}
        imageUrl="/images/quetta-hero.jpg"
      >
        <div className="chips-scroll-mobile">
          {EMERGENCY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="banner banner-urgent" role="alert">
            <AlertTriangle size={22} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Official 24/7 Emergency Dispatch</strong>
              <p style={{ fontSize: '0.88rem', marginTop: 2 }}>
                For urgent medical trauma or road emergencies dial <strong>1122</strong> (Rescue / MERC 1122), or dial <strong>15</strong> for Balochistan Police.
              </p>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="card" style={{ padding: 32, textAlign: 'center' }}>
              <h3>No facilities listed under {selectedCategory}</h3>
              <p className="card-text" style={{ marginTop: 6 }}>
                Switch back to All categories to view all verified hospitals and emergency lines.
              </p>
              <div style={{ marginTop: 14 }}>
                <button type="button" className="btn btn-primary" onClick={() => setSelectedCategory('All')}>
                  Show All Emergency Desks
                </button>
              </div>
            </div>
          ) : (
            <div className="grid-cards">
              {filtered.map((facility) => (
                <article key={facility.id} className="card card-interactive">
                  <div className="card-body">
                    <div className="card-meta-row">
                      <span className="badge badge-urgent">{facility.category}</span>
                      {facility.is24Hours && <span className="badge badge-verified">24/7</span>}
                      <VerificationBadge status={facility.verificationStatus} />
                    </div>
                    <h2 className="card-title">{facility.name}</h2>
                    <p className="card-text">{facility.description}</p>
                    <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', display: 'flex', gap: 6, alignItems: 'center' }}>
                      <MapPin size={15} /> {facility.address}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                      Source: {facility.sourceName} · Checked {facility.lastCheckedAt}
                    </div>
                    <div className="card-footer">
                      <a
                        href={`tel:${facility.phone.replace(/[^0-9+]/g, '')}`}
                        className="btn btn-crimson"
                      >
                        <Phone size={15} /> Call {facility.phone}
                      </a>
                      <a href={facility.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                        <ExternalLink size={15} /> Official Info
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
