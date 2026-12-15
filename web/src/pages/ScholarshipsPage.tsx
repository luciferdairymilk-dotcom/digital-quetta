import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Archive, Award, Bookmark, Calendar, ExternalLink, MapPin, Search } from 'lucide-react';
import { DetailModal } from '../components/DetailModal';
import { PageHero } from '../components/PageHero';
import { ShareActionButton } from '../components/ShareActionButton';
import { VerificationBadge } from '../components/VerificationBadge';
import { toAbsoluteUrl } from '../config/seo';
import { useBookmarks } from '../hooks/useBookmarks';
import { useCityDirectory } from '../hooks/useCityDirectory';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../contexts/LanguageContext';
import { CityUpdate } from '../types/city';

export function ScholarshipsPage() {
  const { bundle } = useCityDirectory();
  const { t } = useLanguage();

  const scholarships = useMemo(
    () => bundle.updates.filter((u) => u.kind === 'scholarship'),
    [bundle.updates],
  );

  usePageMeta(
    'Quetta & Balochistan Scholarships — BEEF & HEC Grants | Digital Quetta',
    'Verified Balochistan Education Endowment Fund (BEEF), HEC grants, and university scholarships for students in Quetta and Balochistan.',
    {
      path: '/scholarships',
      keywords: [
        'Quetta scholarships',
        'Balochistan scholarships',
        'BEEF scholarship Balochistan',
        'HEC scholarship Quetta',
        'Digital Quetta scholarships',
      ],
      ogImage: '/images/education-civic.jpg',
      ogImageAlt: 'Quetta university campus — Digital Quetta Scholarships portal',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Scholarships', path: '/scholarships' },
      ],
      jsonLd: [
        {
          '@type': 'CollectionPage',
          name: 'Quetta & Balochistan Student Scholarships',
          description: 'Verified merit and need-based scholarships including BEEF and HEC portals.',
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: scholarships.slice(0, 10).map((item, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: item.title,
              url: item.sourceUrl || toAbsoluteUrl(`/scholarships?item=${encodeURIComponent(item.id)}`),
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
  const [activeItem, setActiveItem] = useState<CityUpdate | null>(null);
  const { savedIds, toggleSaved } = useBookmarks('dq_saved_scholarships');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(scholarships.map((s) => s.category)))],
    [scholarships],
  );

  useEffect(() => {
    const id = searchParams.get('item');
    if (id) {
      const match = scholarships.find((s) => s.id === id);
      if (match) setActiveItem(match);
    }
  }, [searchParams, scholarships]);

  const expiredCount = useMemo(
    () => scholarships.filter((s) => s.verificationStatus === 'expired').length,
    [scholarships],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return scholarships.filter((item) => {
      const archiveMatch = showExpired
        ? item.verificationStatus === 'expired'
        : item.verificationStatus !== 'expired';
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const qMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        (item.organization ?? '').toLowerCase().includes(q) ||
        (item.eligibility ?? '').toLowerCase().includes(q);
      return archiveMatch && catMatch && qMatch;
    });
  }, [scholarships, selectedCategory, query, showExpired]);

  return (
    <>
      <PageHero
        eyebrow={t('schHeroEyebrow')}
        title={t('schHeroTitle')}
        description={t('schHeroDesc')}
        badgeText={bundle.dataSourceMode}
        imageUrl="/images/education-civic.jpg"
      >
        <div style={{ marginTop: 18, maxWidth: 520 }}>
          <div className="search-bar-wrap">
            <Search size={18} style={{ position: 'absolute', insetInlineStart: 14, color: 'var(--navy-deep)' }} />
            <input
              type="search"
              className="search-input"
              placeholder="Search BEEF, HEC, district toppers, PhD grants…"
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
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className={`chip ${!showExpired ? 'active' : ''}`}
              onClick={() => setShowExpired(false)}
            >
              Active Grants
            </button>
            <button
              type="button"
              className={`chip ${showExpired ? 'active' : ''}`}
              onClick={() => setShowExpired(true)}
            >
              <Archive size={14} /> Expired Archive ({expiredCount})
            </button>
          </div>
          {filtered.length === 0 ? (
            <div className="card" style={{ padding: 32, textAlign: 'center' }}>
              <h3>No scholarships matched your filter</h3>
              <p className="card-text" style={{ marginTop: 6 }}>
                Try another category or reset your search query.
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
              {filtered.map((item) => {
                const isSaved = savedIds.includes(item.id);
                return (
                  <article key={item.id} className="card card-interactive">
                    <img
                      src={item.imageUrl}
                      alt={`${item.title} — ${item.organization ?? item.sourceName} student scholarship`}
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
                          <span className="badge badge-navy">{item.category}</span>
                          {item.isTrending && <span className="badge badge-trending">Trending</span>}
                          <VerificationBadge status={item.verificationStatus} />
                        </div>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <ShareActionButton
                            compact
                            title={item.title}
                            text={item.summary}
                            relativePath={`/scholarships?item=${encodeURIComponent(item.id)}`}
                          />
                          <button
                            type="button"
                            className="icon-btn"
                            style={{ minWidth: 36, minHeight: 36 }}
                            onClick={() => toggleSaved(item.id)}
                            aria-label={isSaved ? `Remove ${item.title} from bookmarks` : `Bookmark ${item.title}`}
                          >
                            <Bookmark size={16} fill={isSaved ? 'var(--navy-deep)' : 'none'} />
                          </button>
                        </div>
                      </div>

                      <h2 className="card-title">{item.title}</h2>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--navy-primary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Award size={15} /> {item.organization ?? item.sourceName}
                      </div>
                      <p className="card-text">{item.summary}</p>

                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <MapPin size={14} /> {item.location}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--navy-primary)' }}>
                          <Calendar size={14} /> Window: {item.deadline ?? 'Verify on official portal'}
                        </span>
                        <span>Last checked: {item.lastCheckedAt}</span>
                      </div>

                      <div className="card-footer">
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => {
                            setActiveItem(item);
                            setSearchParams({ item: item.id });
                          }}
                        >
                          Eligibility &amp; Source
                        </button>
                        <a href={item.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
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
        isOpen={activeItem !== null}
        title={activeItem?.title ?? 'Scholarship Details'}
        onClose={() => {
          setActiveItem(null);
          setSearchParams({});
        }}
      >
        {activeItem && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card-meta-row">
              <span className="badge badge-navy">{activeItem.category}</span>
              <VerificationBadge status={activeItem.verificationStatus} />
              {activeItem.isTrending && <span className="badge badge-trending">Trending</span>}
            </div>
            <div style={{ fontWeight: 700, fontSize: '1.08rem', color: 'var(--navy-primary)' }}>
              {activeItem.organization ?? activeItem.sourceName}
            </div>
            <div style={{ display: 'grid', gap: 8, padding: 14, background: 'var(--mist-surface)', borderRadius: 14 }}>
              <div><strong>Coverage:</strong> {activeItem.location}</div>
              <div><strong>Qualification:</strong> {activeItem.qualification ?? 'Check official notice'}</div>
              <div><strong>Eligibility:</strong> {activeItem.eligibility ?? 'Check official notice'}</div>
              {activeItem.applicationProcedure && (
                <div><strong>How to Apply:</strong> {activeItem.applicationProcedure}</div>
              )}
              <div><strong>Application Window:</strong> {activeItem.deadline ?? 'Verify on official portal'}</div>
              <div><strong>Last Checked:</strong> {activeItem.lastCheckedAt}</div>
            </div>
            <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.65 }}>{activeItem.body}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a href={activeItem.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                <ExternalLink size={16} /> Open {activeItem.sourceName}
              </a>
              <ShareActionButton
                title={activeItem.title}
                text={activeItem.summary}
                relativePath={`/scholarships?item=${encodeURIComponent(activeItem.id)}`}
              />
            </div>
          </div>
        )}
      </DetailModal>
    </>
  );
}
