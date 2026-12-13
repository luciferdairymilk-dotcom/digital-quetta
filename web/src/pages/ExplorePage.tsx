import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, Clock, ExternalLink, MapPin, Navigation, Phone, Search } from 'lucide-react';
import { DetailModal } from '../components/DetailModal';
import { VerificationBadge } from '../components/VerificationBadge';
import { EXPLORE_CATEGORIES } from '../data/sampleCityData';
import { useBookmarks } from '../hooks/useBookmarks';
import { useCityDirectory } from '../hooks/useCityDirectory';
import { usePageMeta } from '../hooks/usePageMeta';
import { ExploreCategory, ExploreLocation } from '../types/city';

export function ExplorePage() {
  usePageMeta(
    'Explore Quetta — Landmarks, Parks, Markets & Dining | Digital Quetta',
    'Browse Hanna Lake, Hazarganji-Chiltan National Park, Urak Valley, Quetta Geological Museum, Liaquat Bazaar, and verified local landmarks.',
  );

  const { bundle } = useCityDirectory();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<ExploreCategory>('All');
  const [query, setQuery] = useState('');
  const [activeLocation, setActiveLocation] = useState<ExploreLocation | null>(null);
  const { savedIds, toggleSaved } = useBookmarks('dq_saved_locations');

  useEffect(() => {
    const itemId = searchParams.get('item');
    if (itemId) {
      const match = bundle.locations.find((l) => l.id === itemId);
      if (match) setActiveLocation(match);
    }
  }, [searchParams, bundle.locations]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bundle.locations.filter((loc) => {
      const catMatch = selectedCategory === 'All' || loc.category === selectedCategory;
      const qMatch =
        !q ||
        loc.name.toLowerCase().includes(q) ||
        loc.area.toLowerCase().includes(q) ||
        loc.category.toLowerCase().includes(q) ||
        loc.description.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [bundle.locations, selectedCategory, query]);

  const openModal = (loc: ExploreLocation) => {
    setActiveLocation(loc);
    setSearchParams({ item: loc.id });
  };

  const closeModal = () => {
    setActiveLocation(null);
    setSearchParams({});
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 6 }}>
            <span className="section-eyebrow" style={{ marginBottom: 0 }}>Locations Directory</span>
            <span className="badge badge-navy">{bundle.dataSourceMode}</span>
          </div>
          <h1 className="section-title">Explore Quetta</h1>
          <p className="section-desc">
            Tourist attractions, wildlife parks, bazaars, dining, hospitality, and heritage landmarks across Quetta valley.
          </p>

          <div style={{ marginTop: 18, maxWidth: 520 }}>
            <div className="search-bar-wrap">
              <Search size={18} style={{ position: 'absolute', left: 14, color: 'var(--navy-deep)' }} />
              <input
                type="search"
                className="search-input"
                placeholder="Filter places by name, area, or category…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="chips-row">
            {EXPLORE_CATEGORIES.map((cat) => (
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
        <div className="container">
          {filtered.length === 0 ? (
            <div className="card" style={{ padding: 32, textAlign: 'center' }}>
              <h3>No matching places found</h3>
              <p className="card-text" style={{ marginTop: 6 }}>
                Try another category or clear your search filter.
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
              {filtered.map((loc) => {
                const isSaved = savedIds.includes(loc.id);
                return (
                  <article key={loc.id} className="card card-interactive">
                    <img src={loc.imageUrl} alt={loc.name} className="card-img" loading="lazy" />
                    <div className="card-body">
                      <div className="card-meta-row" style={{ justifyContent: 'space-between' }}>
                        <div className="card-meta-row">
                          <span className="badge badge-navy">{loc.category}</span>
                          <VerificationBadge status={loc.verificationStatus} />
                        </div>
                        <button
                          type="button"
                          className="icon-btn"
                          style={{ minWidth: 36, minHeight: 36 }}
                          onClick={() => toggleSaved(loc.id)}
                          aria-label={isSaved ? `Remove ${loc.name} from saved` : `Save ${loc.name}`}
                        >
                          <Bookmark size={16} fill={isSaved ? 'var(--navy-deep)' : 'none'} />
                        </button>
                      </div>

                      <h2 className="card-title">{loc.name}</h2>
                      <p className="card-text">{loc.description}</p>

                      <div style={{ fontSize: '0.83rem', color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <MapPin size={14} /> {loc.address}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        Source: {loc.sourceName} · Checked {loc.lastCheckedAt}
                      </div>

                      <div className="card-footer">
                        <button type="button" className="btn btn-primary" onClick={() => openModal(loc)}>
                          View Details
                        </button>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${loc.latitude},${loc.longitude}`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-outline"
                        >
                          <Navigation size={15} /> Directions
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
        isOpen={activeLocation !== null}
        title={activeLocation?.name ?? 'Location Details'}
        onClose={closeModal}
      >
        {activeLocation && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <img
              src={activeLocation.imageUrl}
              alt={activeLocation.name}
              style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 16 }}
            />
            <div className="card-meta-row">
              <span className="badge badge-navy">{activeLocation.category}</span>
              <VerificationBadge status={activeLocation.verificationStatus} />
            </div>
            <p style={{ color: 'var(--ink-secondary)' }}>{activeLocation.description}</p>
            <div style={{ display: 'grid', gap: 10, padding: 14, background: 'var(--mist-surface)', borderRadius: 14 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <MapPin size={16} color="var(--navy-deep)" />
                <span><strong>Address:</strong> {activeLocation.address}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Clock size={16} color="var(--navy-deep)" />
                <span><strong>Hours:</strong> {activeLocation.openingHours}</span>
              </div>
              {activeLocation.contactNumber && (
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Phone size={16} color="var(--navy-deep)" />
                  <span><strong>Contact:</strong> {activeLocation.contactNumber}</span>
                </div>
              )}
              <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                Coordinates: {activeLocation.latitude}&deg; N, {activeLocation.longitude}&deg; E · Checked {activeLocation.lastCheckedAt}
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${activeLocation.latitude},${activeLocation.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <Navigation size={16} /> Open Google Maps Directions
              </a>
              <a
                href={activeLocation.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <ExternalLink size={16} /> Source ({activeLocation.sourceName})
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => toggleSaved(activeLocation.id)}
              >
                <Bookmark size={16} fill={savedIds.includes(activeLocation.id) ? 'var(--navy-deep)' : 'none'} />
                {savedIds.includes(activeLocation.id) ? 'Saved' : 'Save Place'}
              </button>
            </div>
          </div>
        )}
      </DetailModal>
    </>
  );
}
