import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { DetailModal } from '../components/DetailModal';
import { VerificationBadge } from '../components/VerificationBadge';
import { EDUCATION_CATEGORIES } from '../data/sampleCityData';
import { useCityDirectory } from '../hooks/useCityDirectory';
import { usePageMeta } from '../hooks/usePageMeta';
import { EducationCategory, EducationInstitution } from '../types/city';

export function EducationPage() {
  usePageMeta(
    'Education Directory — BUITEMS, UoB, SBKWU & BUMHS | Digital Quetta',
    'Verified universities, medical & women campuses, and admissions notices across Quetta, Balochistan.',
  );

  const { bundle } = useCityDirectory();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<EducationCategory>('All');
  const [activeInst, setActiveInst] = useState<EducationInstitution | null>(null);

  const educationUpdates = useMemo(
    () => bundle.updates.filter((u) => u.kind === 'education'),
    [bundle.updates],
  );

  useEffect(() => {
    const id = searchParams.get('item');
    if (id) {
      const match = bundle.institutions.find((e) => e.id === id);
      if (match) setActiveInst(match);
    }
  }, [searchParams, bundle.institutions]);

  const filtered = useMemo(
    () =>
      bundle.institutions.filter(
        (i) => selectedCategory === 'All' || i.category === selectedCategory,
      ),
    [bundle.institutions, selectedCategory],
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 6 }}>
            <span className="section-eyebrow" style={{ marginBottom: 0 }}>Academic Hub</span>
            <span className="badge badge-navy">{bundle.dataSourceMode}</span>
          </div>
          <h1 className="section-title">Education Directory</h1>
          <p className="section-desc">
            BUITEMS, University of Balochistan (UoB), Sardar Bahadur Khan Women&apos;s University (SBKWU), Bolan University of Medical &amp; Health Sciences (BUMHS), and admissions notices.
          </p>

          <div className="chips-row">
            {EDUCATION_CATEGORIES.map((cat) => (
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
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          {educationUpdates.length > 0 && (
            <div>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Latest Admissions &amp; Campus Bulletins</h2>
              <div className="grid-cards">
                {educationUpdates.map((upd) => (
                  <article key={upd.id} className="card">
                    <div className="card-body">
                      <div className="card-meta-row">
                        <span className="badge badge-latest">Education Update</span>
                        <VerificationBadge status={upd.verificationStatus} />
                      </div>
                      <h3 className="card-title">{upd.title}</h3>
                      <p className="card-text">{upd.summary}</p>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                        Checked {upd.lastCheckedAt} · {upd.sourceName}
                      </div>
                      <div className="card-footer">
                        <a href={upd.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                          <ExternalLink size={15} /> Official Admissions Portal
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Institutions Directory</h2>
            {filtered.length === 0 ? (
              <div className="card" style={{ padding: 28, textAlign: 'center' }}>
                <p className="card-text">No institutions listed under {selectedCategory} yet.</p>
              </div>
            ) : (
              <div className="grid-cards">
                {filtered.map((inst) => (
                  <article key={inst.id} className="card card-interactive">
                    <img src={inst.imageUrl} alt={inst.name} className="card-img" loading="lazy" />
                    <div className="card-body">
                      <div className="card-meta-row">
                        <span className="badge badge-navy">{inst.category}</span>
                        <VerificationBadge status={inst.verificationStatus} />
                      </div>
                      <h3 className="card-title">{inst.name}</h3>
                      <p className="card-text">{inst.admissionsAnnouncement}</p>
                      <div style={{ fontSize: '0.83rem', color: 'var(--ink-muted)', display: 'flex', gap: 6, alignItems: 'center' }}>
                        <MapPin size={14} /> {inst.address}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                        Checked: {inst.lastCheckedAt}
                      </div>
                      <div className="card-footer">
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => {
                            setActiveInst(inst);
                            setSearchParams({ item: inst.id });
                          }}
                        >
                          Admissions &amp; Info
                        </button>
                        <a href={inst.websiteUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                          <ExternalLink size={15} /> Portal
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <DetailModal
        isOpen={activeInst !== null}
        title={activeInst?.name ?? 'Institution'}
        onClose={() => {
          setActiveInst(null);
          setSearchParams({});
        }}
      >
        {activeInst && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <img
              src={activeInst.imageUrl}
              alt={activeInst.name}
              style={{ width: '100%', height: 210, objectFit: 'cover', borderRadius: 16 }}
            />
            <div className="card-meta-row">
              <span className="badge badge-navy">{activeInst.category}</span>
              <span className="badge badge-verified">{activeInst.admissionsStatus}</span>
              <VerificationBadge status={activeInst.verificationStatus} />
            </div>
            <p style={{ color: 'var(--ink-secondary)' }}>{activeInst.description}</p>
            <div className="banner banner-info">
              <div>
                <strong>Admissions Notice:</strong> {activeInst.admissionsAnnouncement}
              </div>
            </div>
            <div style={{ display: 'grid', gap: 8, padding: 14, background: 'var(--mist-surface)', borderRadius: 14 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <MapPin size={16} /> <span>{activeInst.address}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Phone size={16} /> <span>{activeInst.contactInfo}</span>
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                Source: {activeInst.sourceName} · Last checked {activeInst.lastCheckedAt}
              </div>
            </div>
            <a href={activeInst.websiteUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              <ExternalLink size={16} /> Visit Official Website
            </a>
          </div>
        )}
      </DetailModal>
    </>
  );
}
