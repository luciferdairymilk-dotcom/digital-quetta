import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Archive, ExternalLink, MapPin, Phone } from 'lucide-react';
import { DetailModal } from '../components/DetailModal';
import { PageHero } from '../components/PageHero';
import { VerificationBadge } from '../components/VerificationBadge';
import { buildEducationSchemas } from '../config/seo';
import { EDUCATION_CATEGORIES } from '../data/sampleCityData';
import { useCityDirectory } from '../hooks/useCityDirectory';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../contexts/LanguageContext';
import { CityUpdate, EducationCategory, EducationInstitution } from '../types/city';

export function EducationPage() {
  const { bundle } = useCityDirectory();
  const { t } = useLanguage();

  usePageMeta(
    'Quetta Education & Universities — BUITEMS, UoB, SBKWU & BUMHS | Digital Quetta',
    'Explore Quetta education portals, admissions announcements, BUITEMS, University of Balochistan, SBKWU, and BUMHS campuses across Quetta.',
    {
      path: '/education',
      keywords: [
        'Quetta education',
        'Quetta universities',
        'BUITEMS admissions',
        'University of Balochistan',
        'SBKWU Quetta',
        'BUMHS Quetta',
        'Digital Quetta',
      ],
      ogImage: '/images/education-civic.jpg',
      ogImageAlt: 'Quetta university campus surrounded by mountains and greenery',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Quetta Education', path: '/education' },
      ],
      jsonLd: [
        {
          '@type': 'CollectionPage',
          name: 'Quetta Higher Education & Universities Directory',
          description: 'Verified universities, medical colleges, and admissions bulletins in Quetta.',
        },
        ...buildEducationSchemas(bundle.institutions),
      ],
    },
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<EducationCategory>('All');
  const [showArchivedUpdates, setShowArchivedUpdates] = useState(false);
  const [activeInst, setActiveInst] = useState<EducationInstitution | null>(null);
  const [activeUpdate, setActiveUpdate] = useState<CityUpdate | null>(null);

  const educationUpdates = useMemo(
    () => bundle.updates.filter((u) => u.kind === 'education'),
    [bundle.updates],
  );
  const expiredEduCount = useMemo(
    () => educationUpdates.filter((u) => u.verificationStatus === 'expired').length,
    [educationUpdates],
  );
  const visibleEduUpdates = useMemo(
    () =>
      educationUpdates.filter((u) =>
        showArchivedUpdates ? u.verificationStatus === 'expired' : u.verificationStatus !== 'expired',
      ),
    [educationUpdates, showArchivedUpdates],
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
      <PageHero
        eyebrow={t('eduHeroEyebrow')}
        title={t('eduHeroTitle')}
        description={t('eduHeroDesc')}
        badgeText={bundle.dataSourceMode}
        imageUrl="/images/education-civic.jpg"
      >
        <div className="chips-scroll-mobile">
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
      </PageHero>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          {educationUpdates.length > 0 && (
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <h2 style={{ fontSize: '1.35rem' }}>Admissions, BBISE Quetta &amp; Campus Bulletins</h2>
                {expiredEduCount > 0 && (
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`chip ${!showArchivedUpdates ? 'active' : ''}`}
                      onClick={() => setShowArchivedUpdates(false)}
                    >
                      Active Bulletins
                    </button>
                    <button
                      type="button"
                      className={`chip ${showArchivedUpdates ? 'active' : ''}`}
                      onClick={() => setShowArchivedUpdates(true)}
                    >
                      <Archive size={14} /> Expired Archive ({expiredEduCount})
                    </button>
                  </div>
                )}
              </div>
              <div className="grid-cards">
                {visibleEduUpdates.map((upd) => (
                  <article key={upd.id} className="card card-interactive">
                    <img
                      src={upd.imageUrl}
                      alt={`${upd.title} — ${upd.organization ?? upd.sourceName}`}
                      width={1200}
                      height={896}
                      className="card-img"
                      loading="lazy"
                      decoding="async"
                      style={{ height: 150 }}
                    />
                    <div className="card-body">
                      <div className="card-meta-row">
                        <span className="badge badge-latest">{upd.category}</span>
                        <VerificationBadge status={upd.verificationStatus} />
                      </div>
                      <h3 className="card-title">{upd.title}</h3>
                      <p className="card-text">{upd.summary}</p>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                        Checked {upd.lastCheckedAt} · {upd.sourceName}
                      </div>
                      <div className="card-footer">
                        <button
                          type="button"
                          className="btn btn-outline"
                          onClick={() => setActiveUpdate(upd)}
                        >
                          Details
                        </button>
                        <a href={upd.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                          <ExternalLink size={15} /> Official Portal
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
                <div style={{ marginTop: 12 }}>
                  <button type="button" className="btn btn-primary" onClick={() => setSelectedCategory('All')}>
                    Show All Institutions
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid-cards">
                {filtered.map((inst) => (
                  <article key={inst.id} className="card card-interactive">
                    <img
                      src={inst.imageUrl}
                      alt={`${inst.name} campus in ${inst.address}, Quetta`}
                      width={1200}
                      height={896}
                      className="card-img"
                      loading="lazy"
                      decoding="async"
                    />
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

      <DetailModal
        isOpen={activeUpdate !== null}
        title={activeUpdate?.title ?? 'Education Bulletin'}
        onClose={() => setActiveUpdate(null)}
      >
        {activeUpdate && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <img
              src={activeUpdate.imageUrl}
              alt={activeUpdate.title}
              style={{ width: '100%', height: 190, objectFit: 'cover', borderRadius: 16 }}
            />
            <div className="card-meta-row">
              <span className="badge badge-latest">{activeUpdate.category}</span>
              <VerificationBadge status={activeUpdate.verificationStatus} />
            </div>
            <div style={{ display: 'grid', gap: 8, padding: 14, background: 'var(--mist-surface)', borderRadius: 14 }}>
              <div><strong>Organization:</strong> {activeUpdate.organization ?? activeUpdate.sourceName}</div>
              {activeUpdate.qualification && <div><strong>Level / Programs:</strong> {activeUpdate.qualification}</div>}
              {activeUpdate.eligibility && <div><strong>Eligibility:</strong> {activeUpdate.eligibility}</div>}
              {activeUpdate.applicationProcedure && (
                <div><strong>Procedure:</strong> {activeUpdate.applicationProcedure}</div>
              )}
              <div><strong>Deadline / Window:</strong> {activeUpdate.deadline ?? 'Check official portal'}</div>
              <div><strong>Last Checked:</strong> {activeUpdate.lastCheckedAt}</div>
            </div>
            <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.68 }}>{activeUpdate.body}</p>
            <a href={activeUpdate.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              <ExternalLink size={16} /> Open {activeUpdate.sourceName}
            </a>
          </div>
        )}
      </DetailModal>
    </>
  );
}
