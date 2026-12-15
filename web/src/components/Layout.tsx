import { ReactNode, useEffect, useState } from 'react';
import { NavLink, Link, useSearchParams } from 'react-router-dom';
import {
  Award,
  Briefcase,
  Compass,
  Download,
  FileText,
  Globe,
  Hospital,
  Info,
  Layers,
  MapPin,
  Menu,
  MessageCircle,
  Newspaper,
  Phone,
  Scale,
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
import { useLanguage } from '../contexts/LanguageContext';
import { FOUNDER_PROFILE } from '../data/sampleCityData';
import { useAppRelease } from '../hooks/useAppRelease';
import { useSponsoredCampaigns } from '../hooks/useSponsoredCampaigns';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQueryParam = searchParams.get('q')?.trim() ?? '';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(Boolean(initialQueryParam));
  const { campaigns } = useSponsoredCampaigns();
  const { releaseInfo, isDirectApkDownloadReady } = useAppRelease();
  const { isUrdu, toggleLanguage, t } = useLanguage();

  const primaryNav = [
    { to: '/', label: t('navHome'), icon: Compass },
    { to: '/explore', label: t('navExplore'), icon: MapPin },
    { to: '/news', label: t('navNews'), icon: Newspaper },
    { to: '/jobs', label: t('navJobs'), icon: Briefcase },
    { to: '/education', label: t('navEducation'), icon: School },
    { to: '/services', label: t('navServices'), icon: Layers },
    { to: '/about', label: t('navAbout'), icon: Info },
  ];

  const mobileDrawerLinks = [
    { to: '/', label: t('navHome'), icon: Compass },
    { to: '/explore', label: t('navExplore'), icon: MapPin },
    { to: '/news', label: t('navNews'), icon: Newspaper },
    { to: '/jobs', label: t('navJobs'), icon: Briefcase },
    { to: '/education', label: t('navEducation'), icon: School },
    { to: '/scholarships', label: t('navScholarships'), icon: Award },
    { to: '/emergency', label: t('navEmergency'), icon: Hospital },
    { to: '/businesses', label: t('navBusinesses'), icon: Store },
    { to: '/services', label: t('navServices'), icon: Layers },
    { to: '/about', label: t('navAbout'), icon: Info },
    { to: '/founder/harsh-sanam/', label: t('navFounder'), icon: UserCheck },
    { to: '/contact', label: t('navContact'), icon: Phone },
    { to: '/privacy', label: t('privacyPolicy'), icon: ShieldCheck },
    { to: '/terms', label: t('termsOfUse'), icon: FileText },
    { to: '/disclaimer', label: t('navDisclaimer'), icon: Scale },
    { to: '/admin', label: 'Admin Console', icon: Shield },
  ];

  useEffect(() => {
    if (initialQueryParam) {
      setSearchOpen(true);
    }
  }, [initialQueryParam]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <a href="#main-content" className="skip-link">
        {t('skipToContent')}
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
              ڈیجیٹل کوئٹہ — کوئٹہ، منسلک
            </span>
          </div>
          <div className="civic-topbar-links">
            <a href="tel:1122" className="civic-topbar-pill">
              <Phone size={12} /> {t('qaRescue')}
            </a>
            <a href="tel:15" className="civic-topbar-pill">
              <Shield size={12} /> {t('qaPolice')}
            </a>
            <Link to="/contact" style={{ color: 'rgba(255,255,255,0.85)' }}>
              {t('navContact')}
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
              <span className="brand-title">{t('brandName')}</span>
              <span className="brand-subtitle">{t('brandTagline')}</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {primaryNav.map((item) => {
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
            <button
              type="button"
              className="lang-toggle-btn"
              onClick={toggleLanguage}
              aria-label={t('langSwitchAria')}
              title={isUrdu ? 'Switch to English' : 'اردو میں تبدیل کریں'}
            >
              <Globe size={15} color="var(--mountain-blue)" />
              <span className={isUrdu ? '' : 'urdu-inline'}>{isUrdu ? 'EN' : 'اردو'}</span>
            </button>

            {isDirectApkDownloadReady ? (
              <a
                href={releaseInfo.apkUrl}
                download="DigitalQuetta.apk"
                className="btn btn-get-app"
                style={{ minHeight: 40, padding: '7px 13px', fontSize: '0.84rem' }}
                aria-label="Download Digital Quetta Android App APK"
              >
                <Download size={15} />
                <span className="header-get-app-label">{t('getApp')}</span>
              </a>
            ) : (
              <Link
                to="/get-app"
                className="btn btn-get-app"
                style={{ minHeight: 40, padding: '7px 13px', fontSize: '0.84rem' }}
                aria-label="Download Digital Quetta Android App"
              >
                <Download size={15} />
                <span className="header-get-app-label">{t('getApp')}</span>
              </Link>
            )}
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
                {isDirectApkDownloadReady ? (
                  <a
                    href={releaseInfo.apkUrl}
                    download="DigitalQuetta.apk"
                    className="btn btn-get-app"
                    onClick={() => setMobileOpen(false)}
                  >
                    <Smartphone size={17} /> {t('getAndroidApp')}
                  </a>
                ) : (
                  <Link
                    to="/get-app"
                    className="btn btn-get-app"
                    onClick={() => setMobileOpen(false)}
                  >
                    <Smartphone size={17} /> {t('getAndroidApp')}
                  </Link>
                )}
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
                {mobileDrawerLinks.map((item) => {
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
                    {t('brandName')}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.72)' }}>
                    Quetta, Balochistan, Pakistan · {t('brandTagline')}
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
                {isDirectApkDownloadReady ? (
                  <a
                    href={releaseInfo.apkUrl}
                    download="DigitalQuetta.apk"
                    className="btn btn-accent"
                    style={{ minHeight: 40, padding: '7px 14px', fontSize: '0.84rem' }}
                  >
                    <Download size={15} /> {t('getApp')}
                  </a>
                ) : (
                  <Link
                    to="/get-app"
                    className="btn btn-accent"
                    style={{ minHeight: 40, padding: '7px 14px', fontSize: '0.84rem' }}
                  >
                    <Download size={15} /> {t('getApp')}
                  </Link>
                )}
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
              <div className="footer-heading">{t('footerDirectories')}</div>
              <ul className="footer-links">
                <li><Link to="/explore">{t('navExplore')}</Link></li>
                <li><Link to="/news">{t('navNews')}</Link></li>
                <li><Link to="/jobs">{t('navJobs')} (BPSC / FPSC / ASF)</Link></li>
                <li><Link to="/education">{t('navEducation')}</Link></li>
                <li><Link to="/scholarships">{t('navScholarships')} (BEEF / HEC)</Link></li>
                <li><Link to="/emergency">{t('navEmergency')} 1122</Link></li>
                <li><Link to="/businesses">{t('navBusinesses')}</Link></li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">{t('footerLegal')}</div>
              <ul className="footer-links">
                <li><Link to="/get-app">{t('getAndroidApp')}</Link></li>
                <li><Link to="/services">{t('navServices')}</Link></li>
                <li><Link to="/about">{t('aboutDigitalQuetta')}</Link></li>
                <li><Link to="/founder/harsh-sanam/">{FOUNDER_PROFILE.name} — {FOUNDER_PROFILE.title}</Link></li>
                <li><Link to="/privacy">{t('privacyPolicy')}</Link></li>
                <li><Link to="/terms">{t('termsOfUse')}</Link></li>
                <li><Link to="/disclaimer">{t('disclaimerLabel')}</Link></li>
                <li><Link to="/admin">Admin &amp; AI Console</Link></li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">{t('footerContact')}</div>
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
              <Link to="/privacy">{t('privacyPolicy')}</Link>
              <Link to="/terms">{t('termsOfUse')}</Link>
              <Link to="/disclaimer">{t('navDisclaimer')}</Link>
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
