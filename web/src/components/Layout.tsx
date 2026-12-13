import { ReactNode, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Download, Menu, MessageCircle, Search, Shield, Smartphone, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SearchModal } from './SearchModal';
import { FOUNDER_PROFILE } from '../data/sampleCityData';

interface LayoutProps {
  children: ReactNode;
}

const PRIMARY_NAV = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/news', label: 'News' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/education', label: 'Education' },
  { to: '/scholarships', label: 'Scholarships' },
  { to: '/emergency', label: 'Emergency' },
  { to: '/businesses', label: 'Businesses' },
  { to: '/founder', label: 'Founder' },
];

export function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link" onClick={() => setMobileOpen(false)}>
            <BrandMark size={40} />
            <span>
              <span className="brand-title">Digital Quetta</span>
              <span className="brand-subtitle">Your City. One Digital Platform.</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <Link
              to="/get-app"
              className="btn btn-get-app"
              style={{ minHeight: 40, padding: '7px 14px', fontSize: '0.84rem' }}
            >
              <Download size={15} /> Get App
            </Link>
            <Link
              to="/admin"
              className="icon-btn"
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
            <Link
              to="/get-app"
              className="btn btn-get-app"
              style={{ gridColumn: '1 / -1', justifyContent: 'center' }}
              onClick={() => setMobileOpen(false)}
            >
              <Smartphone size={17} /> Get Digital Quetta App
            </Link>
            <a
              href={FOUNDER_PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ gridColumn: '1 / -1', justifyContent: 'center' }}
              onClick={() => setMobileOpen(false)}
            >
              <MessageCircle size={17} /> Chat with Founder on WhatsApp
            </a>
            {[
              ...PRIMARY_NAV,
              { to: '/services', label: 'Services' },
              { to: '/about', label: 'About' },
              { to: '/contact', label: 'Contact' },
              { to: '/admin', label: 'Admin' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main id="main-content" style={{ flex: 1 }}>
        {children}
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <BrandMark size={40} />
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff', fontSize: '1.1rem' }}>
                    Digital Quetta
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.72)' }}>
                    Quetta, Balochistan, Pakistan
                  </div>
                </div>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.78)', maxWidth: 320, marginBottom: 14 }}>
                {FOUNDER_PROFILE.tagline}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <Link
                  to="/get-app"
                  className="btn btn-accent"
                  style={{ minHeight: 38, padding: '6px 14px', fontSize: '0.84rem' }}
                >
                  <Download size={15} /> Get App
                </Link>
                <a
                  href={FOUNDER_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  style={{ minHeight: 38, padding: '6px 14px', fontSize: '0.84rem' }}
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
              </div>
            </div>

            <div>
              <div className="footer-heading">City Directories</div>
              <ul className="footer-links">
                <li><Link to="/explore">Explore Quetta</Link></li>
                <li><Link to="/emergency">Emergency &amp; Healthcare</Link></li>
                <li><Link to="/news">News &amp; Announcements</Link></li>
                <li><Link to="/education">Education Directory</Link></li>
                <li><Link to="/scholarships">Scholarships</Link></li>
                <li><Link to="/jobs">Jobs &amp; Careers</Link></li>
                <li><Link to="/businesses">Local Businesses</Link></li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">Platform &amp; Founder</div>
              <ul className="footer-links">
                <li><Link to="/get-app">Get Digital Quetta App</Link></li>
                <li><Link to="/services">Services Hub</Link></li>
                <li><Link to="/about">About Digital Quetta</Link></li>
                <li><Link to="/founder">{FOUNDER_PROFILE.name} — {FOUNDER_PROFILE.title}</Link></li>
                <li><Link to="/admin">Admin &amp; AI Dashboard</Link></li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">Contact &amp; Suggestions</div>
              <ul className="footer-links" style={{ marginBottom: 12 }}>
                <li>
                  <a href={FOUNDER_PROFILE.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    WhatsApp Founder: {FOUNDER_PROFILE.whatsappNumber}
                  </a>
                </li>
                <li><Link to="/contact">Send News, Jobs or Ideas</Link></li>
              </ul>
              <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.68)', lineHeight: 1.5 }}>
                Every entry displays its official source portal, last checked timestamp, and verification badge.
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              &copy; {new Date().getFullYear()} Digital Quetta · <strong>{FOUNDER_PROFILE.name}</strong> — {FOUNDER_PROFILE.title}
            </span>
            <span>&ldquo;{FOUNDER_PROFILE.tagline}&rdquo;</span>
          </div>
        </div>
      </footer>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
