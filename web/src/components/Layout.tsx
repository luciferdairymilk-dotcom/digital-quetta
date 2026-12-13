import { ReactNode, useEffect, useState } from 'react';
import { NavLink, Link, useSearchParams } from 'react-router-dom';
import {
  Award,
  Briefcase,
  Compass,
  Download,
  FileText,
  Hospital,
  Info,
  Layers,
  MapPin,
  Menu,
  MessageCircle,
  Newspaper,
  Phone,
  School,
  Search,
  Shield,
  ShieldCheck,
  Smartphone,
  Store,
  UserCheck,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SearchModal } from './SearchModal';
import { SponsoredBanner } from './SponsoredBanner';
import { FOUNDER_PROFILE } from '../data/sampleCityData';
import { useSponsoredCampaigns } from '../hooks/useSponsoredCampaigns';

interface LayoutProps {
  children: ReactNode;
}

const PRIMARY_NAV = [
  { to: '/', label: 'Home', icon: Compass },
  { to: '/explore', label: 'Explore', icon: MapPin },
  { to: '/news', label: 'News', icon: Newspaper },
  { to: '/jobs', label: 'Jobs', icon: Briefcase },
  { to: '/education', label: 'Education', icon: School },
  { to: '/scholarships', label: 'Scholarships', icon: Award },
  { to: '/emergency', label: 'Emergency', icon: Hospital },
  { to: '/businesses', label: 'Businesses', icon: Store },
  { to: '/services', label: 'Services', icon: Layers },
  { to: '/founder', label: 'Founder', icon: UserCheck },
];

const MOBILE_DRAWER_LINKS = [
  { to: '/', label: 'Home', icon: Compass },
  { to: '/explore', label: 'Explore Quetta', icon: MapPin },
  { to: '/news', label: 'News & Pulse', icon: Newspaper },
  { to: '/jobs', label: 'Jobs & Careers', icon: Briefcase },
  { to: '/education', label: 'Education', icon: School },
  { to: '/scholarships', label: 'Scholarships', icon: Award },
  { to: '/emergency', label: 'Emergency 1122', icon: Hospital },
  { to: '/businesses', label: 'Businesses', icon: Store },
  { to: '/services', label: 'City Services', icon: Layers },
  { to: '/about', label: 'About Platform', icon: Info },
  { to: '/founder', label: 'Founder Profile', icon: UserCheck },
  { to: '/contact', label: 'Contact & Tips', icon: Phone },
  { to: '/privacy', label: 'Privacy Policy', icon: ShieldCheck },
  { to: '/terms', label: 'Terms of Use', icon: FileText },
  { to: '/admin', label: 'Admin Console', icon: Shield },
];

export function Layout({ children }: LayoutProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQueryParam = searchParams.get('q')?.trim() ?? '';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(Boolean(initialQueryParam));
  const { campaigns } = useSponsoredCampaigns();

  useEffect(() => {
    if (initialQueryParam) {
      setSearchOpen(true);
    }
  }, [initialQueryParam]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Civic Utility Bar */}
      <div className="civic-topbar">
        <div className="container civic-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <MapPin size={13} color="#FDE68A" /> Quetta, Balochistan (1,680 m)
            </span>
            <span aria-hidden="true" style={{ opacity: 0.4 }}>·</span>
            <span lang="ur" dir="rtl" className="urdu-inline" style={{ fontSize: '0.8rem', color: '#E2E8F0' }}>
              ڈیجیٹل کوئٹہ — آپ کا شہر، ایک پلیٹ فارم
            </span>
          </div>
          <div className="civic-topbar-links">
            <a href="tel:1122" className="civic-topbar-pill">
              <Phone size={12} /> Rescue 1122
            </a>
            <a href="tel:15" className="civic-topbar-pill">
              <Shield size={12} /> Police 15
            </a>
            <Link to="/contact" style={{ color: 'rgba(255,255,255,0.85)' }}>
              Submit Update
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link" onClick={() => setMobileOpen(false)}>
            <BrandMark size={38} />
            <span>
              <span className="brand-title">Digital Quetta</span>
              <span className="brand-subtitle">Your City. One Digital Platform.</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                >
                  <Icon size={14} aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="header-actions">
            <Link
              to="/get-app"
              className="btn btn-get-app"
              style={{ minHeight: 40, padding: '7px 13px', fontSize: '0.84rem' }}
              aria-label="Download Digital Quetta Android App"
            >
              <Download size={15} />
              <span className="header-get-app-label">Get App</span>
            </Link>
            <Link
              to="/admin"
              className="icon-btn header-admin-link"
              aria-label="Admin Dashboard"
              title="Admin & AI Automation Dashboard"
            >
              <Shield size={18} />
            </Link>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Open global search"
              title="Search Digital Quetta"
            >
              <Search size={18} />
            </button>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 8 }}>
                <Link
                  to="/get-app"
                  className="btn btn-get-app"
                  onClick={() => setMobileOpen(false)}
                >
                  <Smartphone size={17} /> Get Android App
                </Link>
                <a
                  href={FOUNDER_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  onClick={() => setMobileOpen(false)}
                >
                  <MessageCircle size={17} /> WhatsApp Desk
                </a>
              </div>

              <div className="mobile-drawer-grid">
                {MOBILE_DRAWER_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <Icon size={16} color="var(--mountain-blue)" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" style={{ flex: 1 }}>
        {children}
      </main>

      <footer className="site-footer">
        <div className="container">
          <div style={{ marginBottom: 32 }}>
            <SponsoredBanner placement="footer_promo" campaigns={campaigns} variant="dark" compact />
          </div>

          <div className="footer-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <BrandMark size={42} />
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff', fontSize: '1.12rem' }}>
                    Digital Quetta
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.72)' }}>
                    Quetta, Balochistan, Pakistan
                  </div>
                </div>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.8)', maxWidth: 320, marginBottom: 8 }}>
                {FOUNDER_PROFILE.tagline}
              </p>
              <p lang="ur" dir="rtl" className="urdu-inline" style={{ fontSize: '0.88rem', color: '#fde68a', marginBottom: 14 }}>
                کوئٹہ کے شہریوں، طلباء اور کاروباروں کا معتبر ڈیجیٹل مرکز
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <Link
                  to="/get-app"
                  className="btn btn-accent"
                  style={{ minHeight: 40, padding: '7px 14px', fontSize: '0.84rem' }}
                >
                  <Download size={15} /> Get App
                </Link>
                <a
                  href={FOUNDER_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  style={{ minHeight: 40, padding: '7px 14px', fontSize: '0.84rem' }}
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
              </div>
            </div>

            <div>
              <div className="footer-heading">City Directories</div>
              <ul className="footer-links">
                <li><Link to="/explore">Explore Quetta &amp; Landmarks</Link></li>
                <li><Link to="/news">Quetta Pulse &amp; News</Link></li>
                <li><Link to="/jobs">Jobs &amp; Careers (BPSC / FPSC / ASF)</Link></li>
                <li><Link to="/education">Universities &amp; Education</Link></li>
                <li><Link to="/scholarships">BEEF &amp; HEC Scholarships</Link></li>
                <li><Link to="/emergency">Emergency 1122 &amp; Hospitals</Link></li>
                <li><Link to="/businesses">Local Businesses &amp; Markets</Link></li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">Platform, Legal &amp; Founder</div>
              <ul className="footer-links">
                <li><Link to="/get-app">Download Android App</Link></li>
                <li><Link to="/services">Services &amp; Architecture</Link></li>
                <li><Link to="/about">About Digital Quetta</Link></li>
                <li><Link to="/founder">{FOUNDER_PROFILE.name} — {FOUNDER_PROFILE.title}</Link></li>
                <li><Link to="/privacy">Privacy Policy</Link></li>
                <li><Link to="/terms">Terms of Use</Link></li>
                <li><Link to="/admin">Admin &amp; AI Console</Link></li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">Community &amp; Contact</div>
              <ul className="footer-links" style={{ marginBottom: 12 }}>
                <li>
                  <a href={FOUNDER_PROFILE.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    WhatsApp Founder: {FOUNDER_PROFILE.whatsappNumber}
                  </a>
                </li>
                <li><Link to="/contact">Send News, Jobs, Lost &amp; Found or Ideas</Link></li>
                <li><a href="tel:1122">Medical Emergency: 1122</a></li>
                <li><a href="tel:15">Police Citizen Helpline: 15</a></li>
              </ul>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.68)', lineHeight: 1.5 }}>
                Every entry shows its official source link, verification status, and last-verified timestamp.
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              &copy; {new Date().getFullYear()} Digital Quetta · <strong>{FOUNDER_PROFILE.name}</strong> — {FOUNDER_PROFILE.title}
            </span>
            <span style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Use</Link>
              <span>&ldquo;{FOUNDER_PROFILE.tagline}&rdquo;</span>
            </span>
          </div>
        </div>
      </footer>

      <SearchModal
        isOpen={searchOpen}
        initialQuery={initialQueryParam}
        onClose={() => {
          setSearchOpen(false);
          if (searchParams.has('q')) {
            const next = new URLSearchParams(searchParams);
            next.delete('q');
            setSearchParams(next, { replace: true });
          }
        }}
      />
    </div>
  );
}
