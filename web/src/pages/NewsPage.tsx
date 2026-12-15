import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Archive, Bookmark, Calendar, ChevronDown, ChevronUp, ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { DetailModal } from '../components/DetailModal';
import { PageHero } from '../components/PageHero';
import { ShareActionButton } from '../components/ShareActionButton';
import { VerificationBadge } from '../components/VerificationBadge';
import { buildNewsSchemas } from '../config/seo';
import { NEWS_CATEGORIES, TRUSTED_SOURCE_DIRECTORY } from '../data/sampleCityData';
import { useBookmarks } from '../hooks/useBookmarks';
import { useCityDirectory } from '../hooks/useCityDirectory';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../contexts/LanguageContext';
import { CityUpdate } from '../types/city';

export function NewsPage() {
  const { bundle } = useCityDirectory();
  const { t } = useLanguage();

  const articles = useMemo(
    () => bundle.updates.filter((u) => u.kind === 'news' || u.kind === 'announcement'),
    [bundle.updates],
  );

  usePageMeta(
    'Quetta News & Official Announcements — Latest City Wire | Digital Quetta',
    'Verified Quetta news, Balochistan government notices, CDWP infrastructure updates, QESCO electricity alerts, and civic bulletins on Digital Quetta.',
    {
      path: '/news',
      keywords: [
        'Quetta news',
        'Quetta latest news',
        'Balochistan announcements',
        'QESCO Quetta',
        'Digital Quetta news',
      ],
      ogImage: '/images/quetta-murdar.jpg',
      ogImageAlt: 'Quetta city skyline at dusk — Digital Quetta civic news wire',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Quetta News', path: '/news' },
      ],
      jsonLd: [
        {
          '@type': 'CollectionPage',
          name: 'Quetta News & Official Announcements',
          description: 'Verified civic news, utility portals, and Balochistan announcements.',
        },
        ...buildNewsSchemas(articles),
      ],
    },
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [showExpired, setShowExpired] = useState(false);
  const [showSources, setShowSources] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);
  const [activeArticle, setActiveArticle] = useState<CityUpdate | null>(null);
  const { savedIds, toggleSaved } = useBookmarks('dq_saved_news');

  const categories = useMemo(
    () => Array.from(new Set([...NEWS_CATEGORIES, ...articles.map((a) => a.category)])),
    [articles],
  );

  useEffect(() => {
    const itemId = searchParams.get('item');
    if (itemId) {
      const found = articles.find((a) => a.id === itemId);
      if (found) setActiveArticle(found);
    }
  }, [searchParams, articles]);

  const expiredCount = useMemo(
    () => articles.filter((a) => a.verificationStatus === 'expired').length,
    [articles],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const archiveMatch = showExpired
        ? article.verificationStatus === 'expired'
        : article.verificationStatus !== 'expired';
      const catMatch = selectedCategory === 'All' || article.category === selectedCategory;
      const qMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.sourceName.toLowerCase().includes(q);
      return archiveMatch && catMatch && qMatch;
    });
  }, [articles, selectedCategory, query, showExpired]);

  const featured = filtered.find((a) => a.isFeatured) ?? null;
  const rest = featured ? filtered.filter((a) => a.id !== featured.id) : filtered;
  const visibleRest = rest.slice(0, visibleCount);
  const hasMore = rest.length > visibleRest.length;

  return (
    <>
      <PageHero
        eyebrow={t('newsHeroEyebrow')}
        title={t('newsHeroTitle')}
        description={t('newsHeroDesc')}
        badgeText={bundle.dataSourceMode}
        imageUrl="/images/quetta-murdar.jpg"
      >
        <div style={{ marginTop: 18, maxWidth: 520 }}>
          <div className="search-bar-wrap">
            <Search size={18} style={{ position: 'absolute', insetInlineStart: 14, color: 'var(--navy-deep)' }} />
            <input
              type="search"
              className="search-input"
              placeholder="Search Quetta news, CDWP, QESCO, announcements…"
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
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Trusted Sources & Archive Controls Bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between', alignItems: 'center' }}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setShowSources((v) => !v)}
            >
              <ShieldCheck size={16} /> Trusted Official &amp; News Sources ({TRUSTED_SOURCE_DIRECTORY.length})
              {showSources ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`chip ${!showExpired ? 'active' : ''}`}
                onClick={() => setShowExpired(false)}
              >
                Active Feed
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

          {showSources && (
            <div className="card" style={{ padding: 22, background: 'var(--mist-surface)' }}>
              <h2 style={{ fontSize: '1.12rem', marginBottom: 6 }}>Configured Trusted Official &amp; Journalism Sources</h2>
              <p className="card-text" style={{ marginBottom: 14 }}>
                Every report links directly to its original source with verification status and check timestamps.
              </p>
              <div className="grid-3">
                {TRUSTED_SOURCE_DIRECTORY.map((src) => (
                  <a
                    key={src.id}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card card-interactive"
                    style={{ padding: 14, gap: 4 }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span className="badge badge-navy">{src.category}</span>
                      <ExternalLink size={13} color="var(--mountain-blue)" />
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--navy-deep)', marginTop: 4 }}>
                      {src.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{src.coverage}</div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="card" style={{ padding: 32, textAlign: 'center' }}>
              <h3>No stories matched your filter</h3>
              <p className="card-text" style={{ marginTop: 6 }}>
                Switch categories or reset your search query to view verified bulletins.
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
              {featured && (
                <article
                  className="card card-interactive"
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    setActiveArticle(featured);
                    setSearchParams({ item: featured.id });
                  }}
                >
                  <div className="grid-2" style={{ gap: 0 }}>
                    <img
                      src={featured.imageUrl}
                      alt={`${featured.title} — ${featured.sourceName} news report for Quetta`}
                      width={1200}
                      height={896}
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', minHeight: 240, objectFit: 'cover' }}
                    />
                    <div className="card-body" style={{ padding: 28 }}>
                      <div className="card-meta-row">
                        <span className="badge badge-latest">Featured</span>
                        {featured.isTrending && <span className="badge badge-trending">Trending</span>}
                        <span className="badge badge-navy">{featured.category}</span>
                        <VerificationBadge status={featured.verificationStatus} />
                      </div>
                      <h2 style={{ fontSize: '1.55rem' }}>{featured.title}</h2>
                      <p className="card-text">{featured.summary}</p>
                      <div className="card-footer">
                        <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <Calendar size={15} /> {featured.publishedAt ?? `Checked ${featured.lastCheckedAt}`} · {featured.sourceName}
                        </span>
                        <span className="btn btn-primary">Read Story</span>
                      </div>
                    </div>
                  </div>
                </article>
              )}

              <div className="grid-cards">
                {visibleRest.map((article) => {
                  const isSaved = savedIds.includes(article.id);
                  return (
                    <article key={article.id} className="card card-interactive">
                      <img
                        src={article.imageUrl}
                        alt={`${article.title} — ${article.category} update in Quetta`}
                        width={1200}
                        height={896}
                        className="card-img"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="card-body">
                        <div className="card-meta-row" style={{ justifyContent: 'space-between' }}>
                          <div className="card-meta-row">
                            <span className="badge badge-navy">{article.category}</span>
                            {article.isTrending && <span className="badge badge-trending">Trending</span>}
                            <VerificationBadge status={article.verificationStatus} />
                          </div>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <ShareActionButton
                              compact
                              title={article.title}
                              text={article.summary}
                              relativePath={`/news?item=${encodeURIComponent(article.id)}`}
                            />
                            <button
                              type="button"
                              className="icon-btn"
                              style={{ minWidth: 36, minHeight: 36 }}
                              onClick={() => toggleSaved(article.id)}
                              aria-label={isSaved ? `Remove ${article.title} from bookmarks` : `Bookmark ${article.title}`}
                            >
                              <Bookmark size={16} fill={isSaved ? 'var(--navy-deep)' : 'none'} />
                            </button>
                          </div>
                        </div>
                        <h3 className="card-title">{article.title}</h3>
                        <p className="card-text">{article.summary}</p>
                        <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                          Source: {article.sourceName} · Checked {article.lastCheckedAt}
                        </div>
                        <div className="card-footer">
                          <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => {
                              setActiveArticle(article);
                              setSearchParams({ item: article.id });
                            }}
                          >
                            Read Full
                          </button>
                          <a href={article.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                            <ExternalLink size={15} /> Source
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {hasMore && (
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setVisibleCount((c) => c + 9)}
                  >
                    {t('loadMore')} ({rest.length - visibleRest.length})
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <DetailModal
        isOpen={activeArticle !== null}
        title={activeArticle?.category ?? 'News Story'}
        onClose={() => {
          setActiveArticle(null);
          setSearchParams({});
        }}
      >
        {activeArticle && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <img
              src={activeArticle.imageUrl}
              alt={activeArticle.title}
              style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 16 }}
            />
            <div className="card-meta-row">
              <span className="badge badge-navy">{activeArticle.category}</span>
              <VerificationBadge status={activeArticle.verificationStatus} />
              <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                {activeArticle.publishedAt ? `Published ${activeArticle.publishedAt}` : `Last checked ${activeArticle.lastCheckedAt}`}
              </span>
            </div>
            <h2 style={{ fontSize: '1.5rem' }}>{activeArticle.title}</h2>
            <p style={{ fontWeight: 600, color: 'var(--navy-primary)' }}>{activeArticle.summary}</p>
            <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.7 }}>{activeArticle.body}</p>
            <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
              Source: {activeArticle.sourceName} · Last verified check: {activeArticle.lastCheckedAt}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a href={activeArticle.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                <ExternalLink size={16} /> Open Original Source ({activeArticle.sourceName})
              </a>
              <ShareActionButton
                title={activeArticle.title}
                text={activeArticle.summary}
                relativePath={`/news?item=${encodeURIComponent(activeArticle.id)}`}
              />
            </div>
          </div>
        )}
      </DetailModal>
    </>
  );
}
