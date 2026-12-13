import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, Calendar, ExternalLink, Info, MapPin, Search } from 'lucide-react';
import { DetailModal } from '../components/DetailModal';
import { PageHero } from '../components/PageHero';
import { VerificationBadge } from '../components/VerificationBadge';
import { JOB_CATEGORIES } from '../data/sampleCityData';
import { useBookmarks } from '../hooks/useBookmarks';
import { useCityDirectory } from '../hooks/useCityDirectory';
import { usePageMeta } from '../hooks/usePageMeta';
import { CityUpdate } from '../types/city';

export function JobsPage() {
  usePageMeta(
    'Jobs & Careers — Quetta & Balochistan Recruitment | Digital Quetta',
    'Official recruitment portals and career notices for BPSC, ASF, government departments, and Quetta vacancies.',
  );

  const { bundle } = useCityDirectory();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [activeJob, setActiveJob] = useState<CityUpdate | null>(null);
  const { savedIds, toggleSaved } = useBookmarks('dq_saved_jobs');

  const jobs = useMemo(
    () => bundle.updates.filter((u) => u.kind === 'job'),
    [bundle.updates],
  );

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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      const catMatch = selectedCategory === 'All' || job.category === selectedCategory;
      const qMatch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        (job.organization ?? '').toLowerCase().includes(q) ||
        (job.qualification ?? '').toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [jobs, selectedCategory, query]);

  return (
    <>
      <PageHero
        eyebrow="Careers Portal"
        title="Jobs & Careers"
        description="Balochistan Public Service Commission (BPSC), federal recruitment portals (ASF), and verified career notices synced from the shared backend."
        badgeText={bundle.dataSourceMode}
        imageUrl="/images/explore-heritage.jpg"
      >
        <div style={{ marginTop: 18, maxWidth: 520 }}>
          <div className="search-bar-wrap">
            <Search size={18} style={{ position: 'absolute', left: 14, color: 'var(--navy-deep)' }} />
            <input
              type="search"
              className="search-input"
              placeholder="Search title, BPSC, ASF, degree…"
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
          <div className="banner banner-info">
            <Info size={20} style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: '0.88rem' }}>
              <strong>Official Source Verification:</strong> Always verify active advertisement numbers and closing dates directly on the official recruitment portal linked below.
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
            <div className="grid-cards">
              {filtered.map((job) => {
                const isSaved = savedIds.includes(job.id);
                return (
                  <article key={job.id} className="card card-interactive">
                    <img src={job.imageUrl} alt={job.title} className="card-img" loading="lazy" style={{ height: 156 }} />
                    <div className="card-body">
                      <div className="card-meta-row" style={{ justifyContent: 'space-between' }}>
                        <div className="card-meta-row">
                          <span className="badge badge-navy">{job.category}</span>
                          {job.isTrending && <span className="badge badge-trending">Trending</span>}
                          <VerificationBadge status={job.verificationStatus} />
                        </div>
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
                      <h2 className="card-title">{job.title}</h2>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--navy-primary)' }}>
                        {job.organization ?? job.sourceName}
                      </div>
                      <p className="card-text">{job.summary}</p>
                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <MapPin size={14} /> {job.location}
                        </span>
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
              <div><strong>Deadline:</strong> {activeJob.deadline ?? 'Check active advertisement on portal'}</div>
              <div><strong>Last Checked:</strong> {activeJob.lastCheckedAt}</div>
            </div>
            <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.65 }}>{activeJob.body}</p>
            <a href={activeJob.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              <ExternalLink size={16} /> Open {activeJob.sourceName}
            </a>
          </div>
        )}
      </DetailModal>
    </>
  );
}
