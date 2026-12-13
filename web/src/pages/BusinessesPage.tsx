import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, Clock, ExternalLink, MapPin, Navigation, Phone, Search } from 'lucide-react';
import { DetailModal } from '../components/DetailModal';
import { PageHero } from '../components/PageHero';
import { VerificationBadge } from '../components/VerificationBadge';
import { BUSINESS_CATEGORIES } from '../data/sampleCityData';
import { useBookmarks } from '../hooks/useBookmarks';
import { useCityDirectory } from '../hooks/useCityDirectory';
import { usePageMeta } from '../hooks/usePageMeta';
import { BusinessCategory, LocalBusiness } from '../types/city';

export function BusinessesPage() {
  usePageMeta(
    'Local Businesses — Quetta Hospitality, Dining & Commerce | Digital Quetta',
    'Verified Quetta hospitality and dining establishments including Quetta Serena Hotel, Lehri Sajji House, and Usmania Restaurant.',
  );

  const { bundle } = useCityDirectory();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<BusinessCategory>('All');
  const [query, setQuery] = useState('');
  const [activeBiz, setActiveBiz] = useState<LocalBusiness | null>(null);
  const { savedIds, toggleSaved } = useBookmarks('dq_saved_businesses');

  useEffect(() => {
    const id = searchParams.get('item');
    if (id) {
      const found = bundle.businesses.find((b) => b.id === id);
      if (found) setActiveBiz(found);
    }
  }, [searchParams, bundle.businesses]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bundle.businesses.filter((biz) => {
      const catMatch = selectedCategory === 'All' || biz.category === selectedCategory;
      const qMatch =
        !q ||
        biz.name.toLowerCase().includes(q) ||
        biz.address.toLowerCase().includes(q) ||
        biz.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [bundle.businesses, selectedCategory, query]);

  return (
    <>
      <PageHero
        eyebrow="Local Economy & Markets"
        title="Local Businesses"
        description="Verified Quetta hospitality, traditional Balochi cuisine, and established commercial destinations synced with the shared directory."
        badgeText={bundle.dataSourceMode}
        imageUrl="/images/explore-bazaar.jpg"
      >
        <div style={{ marginTop: 18, maxWidth: 520 }}>
          <div className="search-bar-wrap">
            <Search size={18} style={{ position: 'absolute', left: 14, color: 'var(--navy-deep)' }} />
            <input
              type="search"
              className="search-input"
              placeholder="Search local businesses by name or category…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="chips-scroll-mobile">
          {BUSINESS_CATEGORIES.map((cat) => (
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
        <div className="container">
          {filtered.length === 0 ? (
            <div className="card" style={{ padding: 32, textAlign: 'center' }}>
              <h3>No businesses matched your current filter</h3>
              <p className="card-text" style={{ marginTop: 6 }}>
                Reset filters to view verified Quetta hospitality and dining listings.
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
              {filtered.map((biz) => {
                const isSaved = savedIds.includes(biz.id);
                return (
                  <article key={biz.id} className="card card-interactive">
                    <img src={biz.imageUrl} alt={biz.name} className="card-img" loading="lazy" />
                    <div className="card-body">
                      <div className="card-meta-row" style={{ justifyContent: 'space-between' }}>
                        <div className="card-meta-row">
                          <span className="badge badge-navy">{biz.category}</span>
                          <VerificationBadge status={biz.verificationStatus} />
                        </div>
                        <button
                          type="button"
                          className="icon-btn"
                          style={{ minWidth: 36, minHeight: 36 }}
                          onClick={() => toggleSaved(biz.id)}
                          aria-label={isSaved ? `Remove ${biz.name} from favorites` : `Save ${biz.name}`}
                        >
                          <Bookmark size={16} fill={isSaved ? 'var(--navy-deep)' : 'none'} />
                        </button>
                      </div>
                      <h2 className="card-title">{biz.name}</h2>
                      <p className="card-text">{biz.description}</p>
                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', display: 'flex', gap: 6, alignItems: 'center' }}>
                        <Clock size={14} /> {biz.openingHours}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        Source: {biz.sourceName} · Checked {biz.lastCheckedAt}
                      </div>
                      <div className="card-footer">
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => {
                            setActiveBiz(biz);
                            setSearchParams({ item: biz.id });
                          }}
                        >
                          Business Profile
                        </button>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${biz.latitude},${biz.longitude}`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-outline"
                        >
                          <Navigation size={15} /> Map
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
        isOpen={activeBiz !== null}
        title={activeBiz?.name ?? 'Business Profile'}
        onClose={() => {
          setActiveBiz(null);
          setSearchParams({});
        }}
      >
        {activeBiz && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <img
              src={activeBiz.imageUrl}
              alt={activeBiz.name}
              style={{ width: '100%', height: 210, objectFit: 'cover', borderRadius: 16 }}
            />
            <div className="card-meta-row">
              <span className="badge badge-navy">{activeBiz.category}</span>
              <VerificationBadge status={activeBiz.verificationStatus} />
            </div>
            <p style={{ color: 'var(--ink-secondary)' }}>{activeBiz.description}</p>
            <div style={{ display: 'grid', gap: 8, padding: 14, background: 'var(--mist-surface)', borderRadius: 14 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <MapPin size={16} /> <span>{activeBiz.address}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Clock size={16} /> <span>{activeBiz.openingHours}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Phone size={16} /> <span>{activeBiz.contactNumber}</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                Source: {activeBiz.sourceName} · Checked {activeBiz.lastCheckedAt}
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${activeBiz.latitude},${activeBiz.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <Navigation size={16} /> Directions
              </a>
              <a href={activeBiz.websiteOrSocial} target="_blank" rel="noreferrer" className="btn btn-outline">
                <ExternalLink size={16} /> Website / Listing
              </a>
            </div>
          </div>
        )}
      </DetailModal>
    </>
  );
}
