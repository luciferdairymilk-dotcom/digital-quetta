import { useMemo, useState } from 'react';
import { AlertTriangle, ExternalLink, MapPin, Phone } from 'lucide-react';
import { VerificationBadge } from '../components/VerificationBadge';
import { EMERGENCY_CATEGORIES } from '../data/sampleCityData';
import { useCityDirectory } from '../hooks/useCityDirectory';
import { usePageMeta } from '../hooks/usePageMeta';
import { EmergencyCategory } from '../types/city';

export function EmergencyPage() {
  usePageMeta(
    'Emergency & Healthcare — Hospitals, Rescue 1122 & Police | Digital Quetta',
    'Verified public hospitals, MERC/Rescue 1122, trauma care, and Balochistan Police citizen helplines in Quetta.',
  );

  const { bundle } = useCityDirectory();
  const [selectedCategory, setSelectedCategory] = useState<EmergencyCategory>('All');

  const filtered = useMemo(() => {
    return bundle.emergencyFacilities.filter(
      (f) => selectedCategory === 'All' || f.category === selectedCategory,
    );
  }, [bundle.emergencyFacilities, selectedCategory]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 6 }}>
            <span className="section-eyebrow" style={{ marginBottom: 0 }}>Public Safety &amp; Care</span>
            <span className="badge badge-navy">{bundle.dataSourceMode}</span>
          </div>
          <h1 className="section-title">Emergency &amp; Healthcare</h1>
          <p className="section-desc">
            Rescue 1122, Sandeman Civil Hospital, Bolan Medical Complex (BMCH), Trauma Center, and Balochistan Police citizen helplines.
          </p>

          <div className="chips-row">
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
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="banner banner-urgent" role="alert">
            <AlertTriangle size={22} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Official Emergency Helplines</strong>
              <p style={{ fontSize: '0.88rem', marginTop: 2 }}>
                For life-threatening medical emergencies dial <strong>1122</strong> (Rescue / MERC 1122), or dial <strong>15</strong> for Police. Extension numbers and portal links below include their verification timestamp.
              </p>
            </div>
          </div>

          <div className="grid-cards">
            {filtered.map((facility) => (
              <article key={facility.id} className="card">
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
                      <Phone size={15} /> {facility.phone}
                    </a>
                    <a href={facility.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                      <ExternalLink size={15} /> Official Info
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
