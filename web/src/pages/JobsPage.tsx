import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Archive, Bookmark, Calendar, ExternalLink, Info, MapPin, Search } from 'lucide-react';
import { DetailModal } from '../components/DetailModal';
import { PageHero } from '../components/PageHero';
import { ShareActionButton } from '../components/ShareActionButton';
import { VerificationBadge } from '../components/VerificationBadge';
import { JOB_CATEGORIES } from '../data/sampleCityData';
import { useBookmarks } from '../hooks/useBookmarks';
import { useCityDirectory } from '../hooks/useCityDirectory';
import { usePageMeta } from '../hooks/usePageMeta';
import { toAbsoluteUrl } from '../config/seo';
import { useLanguage } from '../contexts/LanguageContext';
import { CityUpdate } from '../types/city';

export function JobsPage() {
  const { bundle } = useCityDirectory();
  const { t } = useLanguage();

  const jobs = useMemo(
    () => bundle.updates.filter((u) => u.kind === 'job'),
    [bundle.updates],
  );

  usePageMeta(
    'Quetta Jobs & Balochistan Careers — BPSC, FPSC, NJP & ASF | Digital Quetta',
    'Verified Quetta jobs, Balochistan Public Service Commission (BPSC), FPSC, National Job Portal (NJP), Airports Security Force (ASF), and provincial career notices.',
    {
      path: '/jobs',
      keywords: [
        'Quetta jobs',
        'Balochistan jobs',
        'BPSC jobs Quetta',
        'ASF recruitment Quetta',
        'Quetta careers',
        'Digital Quetta jobs',
      ],
      ogImage: '/images/explore-heritage.jpg',
      ogImageAlt: 'Quetta civic heritage building — Digital Quetta Jobs and Careers portal',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Quetta Jobs', path: '/jobs' },
      ],
      jsonLd: [
        {
          '@type': 'CollectionPage',
          name: 'Quetta Jobs & Balochistan Recruitment Portals',
          description: 'Official recruitment portals and career opportunities for Quetta and Balochistan.',
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: jobs.slice(0, 10).map((job, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: job.title,
              url: job.sourceUrl || toAbsoluteUrl(`/jobs?item=${encodeURIComponent(job.id)}`),
            })),
          },
        },
      ],
    },
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [showExpired, setShowExpired] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);
  const [activeJob, setActiveJob] = useState<CityUpdate | null>(null);
  const { savedIds, toggleSaved } = useBookmarks('dq_saved_jobs');

  const categories = useMemo(
    () => Array.from(new Set([...JOB_CATEGORIES, ...jobs.map((j) => j.category)])),
    [jobs],
  );

  useEffect(() => {
    const id = searchParams.get('item');
    if (id) {
      const match = jobs.find((j) => j.id === id);
      if (match) setActiveJob(match);
    }
  }, [searchParams, jobs]);

  const expiredCount = useMemo(
    () => jobs.filter((j) => j.verificationStatus === 'expired').length,
    [jobs],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      const archiveMatch = showExpired
        ? job.verificationStatus === 'expired'
        : job.verificationStatus !== 'expired';
      const catMatch = selectedCategory === 'All' || job.category === selectedCategory;
      const qMatch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        (job.organization ?? '').toLowerCase().includes(q) ||
        (job.qualification ?? '').toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q);
      return archiveMatch && catMatch && qMatch;
    });
  }, [jobs, selectedCategory, query, showExpired]);

  return (
    <>
      <PageHero
        eyebrow={t('jobsHeroEyebrow')}
        title={t('jobsHeroTitle')}
        description={t('jobsHeroDesc')}
        badgeText={bundle.dataSourceMode}
        imageUrl="/images/explore-heritage.jpg"
      >
        <div style={{ marginTop: 18, maxWidth: 520 }}>
          <div className="search-bar-wrap">
            <Search size={18} style={{ position: 'absolute', insetInlineStart: 14, color: 'var(--navy-deep)' }} />
            <input
              type="search"
              className="search-input"
              placeholder="Search title, BPSC, FPSC, NJP, ASF, degree…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="chips-scroll-mobile">
          {categories.map((cat) => (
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
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="banner banner-info" style={{ flex: '1 1 360px' }}>
              <Info size={20} style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: '0.88rem' }}>
                <strong>Official Source Verification:</strong> Expired vacancies are automatically separated from live feeds. Always confirm advertisement numbers and deadlines directly on the linked portal.
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`chip ${!showExpired ? 'active' : ''}`}
                onClick={() => setShowExpired(false)}
              >
                Active Opportunities
              </button>
              <button
                type="button"
                className={`chip ${showExpired ? 'active' : ''}`}
                onClick={() => setShowExpired(true)}
              >
                <Archive size={14} /> Expired Archive ({expiredCount})
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="card" style={{ padding: 32, textAlign: 'center' }}>
              <h3>No career listings matched your filter</h3>
              <p className="card-text" style={{ marginTop: 6 }}>
                Try resetting your search or selecting All categories.
              </p>
              <div style={{ marginTop: 14 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setQuery('');
                    setSelectedCategory('All');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid-cards">
                {filtered.slice(0, visibleCount).map((job) => {
                  const isSaved = savedIds.includes(job.id);
                  return (
                    <article key={job.id} className="card card-interactive">
                      <img
                        src={job.imageUrl}
                        alt={`${job.title} — ${job.organization ?? job.sourceName} recruitment in Quetta`}
                        width={1200}
                        height={896}
                        className="card-img"
                        loading="lazy"
                        decoding="async"
                        style={{ height: 156 }}
                      />
                      <div className="card-body">
                        <div className="card-meta-row" style={{ justifyContent: 'space-between' }}>
                          <div className="card-meta-row">
                            <span className="badge badge-navy">{job.category}</span>
                            {job.isTrending && <span className="badge badge-trending">Trending</span>}
                            <VerificationBadge status={job.verificationStatus} />
                          </div>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <ShareActionButton
                              compact
                              title={job.title}
                              text={job.summary}
                              relativePath={`/jobs?item=${encodeURIComponent(job.id)}`}
                            />
                            <button
                              type="button"
                              className="icon-btn"
                              style={{ minWidth: 36, minHeight: 36 }}
                              onClick={() => toggleSaved(job.id)}
                              aria-label={isSaved ? `Remove ${job.title} from bookmarks` : `Bookmark ${job.title}`}
                            >
                              <Bookmark size={16} fill={isSaved ? 'var(--navy-deep)' : 'none'} />
                            </button>
                          </div>
                        </div>
                      <h2 className="card-title">{job.title}</h2>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--navy-primary)' }}>
                        {job.organization ?? job.sourceName}
                      </div>
                      <p className="card-text">{job.summary}</p>
                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <MapPin size={14} /> {job.location}
                        </span>
                        {job.ageLimit && (
                          <span>
                            <strong>Age Limit:</strong> {job.ageLimit}
                          </span>
                        )}
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: job.verificationStatus === 'expired' ? 'var(--crimson)' : 'var(--navy-primary)' }}>
                          <Calendar size={14} /> Deadline: {job.deadline ?? 'Verify on official portal'}
                        </span>
                        <span>Checked: {job.lastCheckedAt} · {job.sourceName}</span>
                      </div>
                      <div className="card-footer">
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => {
                            setActiveJob(job);
                            setSearchParams({ item: job.id });
                          }}
                        >
                          Details
                        </button>
                        <a href={job.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                          <ExternalLink size={15} /> Official Portal
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
              </div>
              {filtered.length > visibleCount && (
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setVisibleCount((c) => c + 9)}
                  >
                    {t('loadMore')} ({filtered.length - visibleCount})
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <DetailModal
        isOpen={activeJob !== null}
        title={activeJob?.title ?? 'Job Details'}
        onClose={() => {
          setActiveJob(null);
          setSearchParams({});
        }}
      >
        {activeJob && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card-meta-row">
              <span className="badge badge-navy">{activeJob.category}</span>
              <VerificationBadge status={activeJob.verificationStatus} />
              {activeJob.isTrending && <span className="badge badge-trending">Trending</span>}
            </div>
            <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--navy-primary)' }}>
              {activeJob.organization ?? activeJob.sourceName}
            </div>
            <div style={{ display: 'grid', gap: 8, padding: 14, background: 'var(--mist-surface)', borderRadius: 14 }}>
              <div><strong>Location:</strong> {activeJob.location}</div>
              <div><strong>Qualification:</strong> {activeJob.qualification ?? 'Verify in advertisement'}</div>
              {activeJob.eligibility && <div><strong>Eligibility:</strong> {activeJob.eligibility}</div>}
              {activeJob.ageLimit && <div><strong>Age Limit:</strong> {activeJob.ageLimit}</div>}
              {activeJob.applicationProcedure && (
                <div><strong>Application Procedure:</strong> {activeJob.applicationProcedure}</div>
              )}
              <div><strong>Deadline:</strong> {activeJob.deadline ?? 'Check active advertisement on portal'}</div>
              <div><strong>Last Checked:</strong> {activeJob.lastCheckedAt}</div>
            </div>
            <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.65 }}>{activeJob.body}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a href={activeJob.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                <ExternalLink size={16} /> Open {activeJob.sourceName}
              </a>
              <ShareActionButton
                title={activeJob.title}
                text={activeJob.summary}
                relativePath={`/jobs?item=${encodeURIComponent(activeJob.id)}`}
              />
            </div>
          </div>
        )}
      </DetailModal>
    </>
  );
}
