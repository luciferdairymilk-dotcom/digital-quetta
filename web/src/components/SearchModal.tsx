import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { useCityDirectory } from '../hooks/useCityDirectory';
import { searchCityDirectory } from '../services/cityRepository';
import { SearchResultType } from '../types/city';

interface SearchModalProps {
  isOpen: boolean;
  initialQuery?: string;
  onClose: () => void;
}

const FILTER_TYPES: Array<'All' | SearchResultType> = [
  'All',
  'Explore Quetta',
  'Healthcare & Emergency',
  'Local Business',
  'City News',
  'Jobs & Careers',
  'Education',
  'Scholarships',
];

export function SearchModal({ isOpen, initialQuery = '', onClose }: SearchModalProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedType, setSelectedType] = useState<'All' | SearchResultType>('All');
  const navigate = useNavigate();
  const { bundle } = useCityDirectory();

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const allMatches = searchCityDirectory(query, bundle);
  const filtered =
    selectedType === 'All'
      ? allMatches
      : allMatches.filter((item) => item.type === selectedType);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Global Search"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ padding: '20px 22px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <h2 style={{ fontSize: '1.2rem' }}>Search Digital Quetta</h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                Places, hospitals, businesses, news, jobs, education &amp; scholarships
              </p>
            </div>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
              <X size={18} />
            </button>
          </div>

          <div className="search-bar-wrap">
            <Search
              size={18}
              style={{ position: 'absolute', left: 14, color: 'var(--navy-deep)', pointerEvents: 'none' }}
            />
            <input
              type="search"
              className="search-input"
              placeholder="Try Hanna, BPSC, BUITEMS, BEEF, Rescue 1122, Serena…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </div>

          <div className="chips-row">
            {FILTER_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                className={`chip ${selectedType === type ? 'active' : ''}`}
                onClick={() => setSelectedType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {query.trim() === '' ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['Hanna', 'BPSC', 'BUITEMS', 'BEEF', 'Rescue 1122', 'Sajji', 'QESCO'].map((kw) => (
                <button
                  key={kw}
                  type="button"
                  className="chip"
                  onClick={() => setQuery(kw)}
                >
                  {kw}
                </button>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <p style={{ color: 'var(--ink-secondary)', padding: '16px 0' }}>
              No results matched &ldquo;{query}&rdquo;. Try a broader keyword.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  navigate(item.targetRoute);
                }}
                style={{
                  textAlign: 'left',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: 14,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--pure-white)',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <span className="badge badge-navy" style={{ marginBottom: 4 }}>
                    {item.type}
                  </span>
                  <div style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>{item.title}</div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{item.subtitle}</div>
                </div>
                <ArrowRight size={18} color="var(--ink-muted)" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
