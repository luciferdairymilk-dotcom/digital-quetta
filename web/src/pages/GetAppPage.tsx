import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Globe,
  HardDrive,
  Laptop,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { QrCodeSvg } from '../components/QrCodeSvg';
import {
  AppReleaseInfo,
  CENTRAL_APP_RELEASE_DEFAULT,
  VisitorPlatform,
  compareSemver,
  detectVisitorPlatform,
  fetchVerifiedReleaseInfo,
} from '../config/appRelease';
import { FOUNDER_PROFILE } from '../data/sampleCityData';
import { useLanguage } from '../contexts/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';

const SAVED_VERSION_STORAGE_KEY = 'dq_known_app_version';

const BRAND_POSTERS = [
  { slug: 'poster-01-official-launch', en: '1. Official Launch Poster', ur: '1. آفیشل لانچ پوسٹر' },
  { slug: 'poster-02-android-app', en: '2. Android App Download', ur: '2. اینڈرائیڈ ایپ ڈاؤن لوڈ' },
  { slug: 'poster-03-breaking-news', en: '3. Breaking News Alert', ur: '3. بریکنگ نیوز الرٹ' },
  { slug: 'poster-04-jobs-portal', en: '4. Balochistan Jobs Portal', ur: '4. بلوچستان ملازمتیں پورٹل' },
  { slug: 'poster-05-education-scholarships', en: '5. Education & Scholarships', ur: '5. تعلیم اور وظائف' },
  { slug: 'poster-06-emergency-helplines', en: '6. Emergency Helplines 1122/15', ur: '6. ایمرجنسی ہیلپ لائن 1122/15' },
  { slug: 'poster-07-bilingual-promo', en: '7. Bilingual EN & Urdu Promo', ur: '7. دو لسانی تشہیری پوسٹر' },
];

export function GetAppPage() {
  const { t, isUrdu } = useLanguage();
  const [searchParams] = useSearchParams();
  const detectedPlatform = useMemo<VisitorPlatform>(() => detectVisitorPlatform(), []);
  const [selectedPlatform, setSelectedPlatform] = useState<VisitorPlatform>(detectedPlatform);
  const [posterLang, setPosterLang] = useState<'en' | 'ur'>(isUrdu ? 'ur' : 'en');
  const [releaseInfo, setReleaseInfo] = useState<AppReleaseInfo>(CENTRAL_APP_RELEASE_DEFAULT);
  const [checkingRelease, setCheckingRelease] = useState(true);
  const [copiedUrl, setCopiedUrl] = useState(false);

  usePageMeta(
    'Download Digital Quetta Android App — Official Release & Install Guide',
    'Official download page for the Digital Quetta Android app. Check release version, APK size, install instructions, and web access for iOS and desktop.',
    {
      path: '/get-app',
      keywords: [
        'Digital Quetta app',
        'Digital Quetta APK',
        'Quetta Android app',
        'Download Digital Quetta',
      ],
      ogImage: '/images/quetta-murdar.jpg',
      ogImageAlt: 'Digital Quetta Android App and official release hub',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Get Android App', path: '/get-app' },
      ],
      jsonLd: [
        {
          '@type': 'SoftwareApplication',
          name: 'Digital Quetta',
          operatingSystem: 'Android',
          applicationCategory: 'UtilitiesApplication',
          softwareVersion: releaseInfo.latestVersion,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'PKR',
          },
          author: {
            '@type': 'Person',
            name: FOUNDER_PROFILE.name,
          },
        },
      ],
    },
  );

  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://digital-quetta.pages.dev';

  const resolvedApkAbsoluteUrl = useMemo(() => {
    if (!releaseInfo.apkUrl) return '';
    if (releaseInfo.apkUrl.startsWith('http://') || releaseInfo.apkUrl.startsWith('https://')) {
      return releaseInfo.apkUrl;
    }
    return `${origin}${releaseInfo.apkUrl.startsWith('/') ? '' : '/'}${releaseInfo.apkUrl}`;
  }, [origin, releaseInfo.apkUrl]);

  const installedVersionParam = searchParams.get('installed_version');
  const [savedVersion, setSavedVersion] = useState<string>(() => {
    if (installedVersionParam) return installedVersionParam;
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem(SAVED_VERSION_STORAGE_KEY) || '';
    }
    return '';
  });

  const refreshRelease = async () => {
    setCheckingRelease(true);
    const verified = await fetchVerifiedReleaseInfo();
    setReleaseInfo(verified);
    setCheckingRelease(false);
  };

  useEffect(() => {
    void refreshRelease();
  }, []);

  const hasNewerUpdate =
    Boolean(savedVersion) && compareSemver(releaseInfo.latestVersion, savedVersion) > 0;

  const handleCopyApkUrl = async () => {
    try {
      await navigator.clipboard.writeText(resolvedApkAbsoluteUrl || `${origin}/get-app`);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(false);
    }
  };

  const handleTrackDownloadedVersion = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(SAVED_VERSION_STORAGE_KEY, releaseInfo.latestVersion);
      setSavedVersion(releaseInfo.latestVersion);
    }
  };

  const platformLabels: Record<VisitorPlatform, string> = {
    android: 'Android Device Detected',
    ios: 'iPhone / iPad (iOS) Detected',
    desktop: 'Desktop Browser Detected',
  };

  return (
    <>
      <PageHero
        eyebrow={t('getAppHeroEyebrow')}
        title={t('getAppHeroTitle')}
        description={`${FOUNDER_PROFILE.tagline} Built natively in Kotlin & Jetpack Compose for Android and unified with the Digital Quetta web platform.`}
        badgeText={platformLabels[detectedPlatform]}
        imageUrl="/images/quetta-murdar.jpg"
      >
        <div className="chips-scroll-mobile" role="tablist" aria-label="Select device guide">
          <button
            type="button"
            role="tab"
            aria-selected={selectedPlatform === 'android'}
            className={`chip ${selectedPlatform === 'android' ? 'active' : ''}`}
            onClick={() => setSelectedPlatform('android')}
          >
            <Smartphone size={14} /> Android Phone
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selectedPlatform === 'ios'}
            className={`chip ${selectedPlatform === 'ios' ? 'active' : ''}`}
            onClick={() => setSelectedPlatform('ios')}
          >
            <Globe size={14} /> iPhone / iPad (iOS)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selectedPlatform === 'desktop'}
            className={`chip ${selectedPlatform === 'desktop' ? 'active' : ''}`}
            onClick={() => setSelectedPlatform('desktop')}
          >
            <Laptop size={14} /> Desktop &amp; QR Code
          </button>
        </div>
      </PageHero>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          {hasNewerUpdate && (
            <div className="banner banner-info" role="status">
              <RefreshCw size={20} style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ flex: 1 }}>
                <strong>
                  Update Available: v{releaseInfo.latestVersion} (Recorded v{savedVersion})
                </strong>
                <p style={{ fontSize: '0.88rem', marginTop: 4 }}>
                  {releaseInfo.apkAvailable
                    ? 'A newer signed APK release is ready below. Download the package and tap Update when prompted by Android.'
                    : `Version v${releaseInfo.latestVersion} is registered in the release manifest and will be downloadable directly once the signed APK package is published.`}
                </p>
              </div>
            </div>
          )}

          <div className="grid-2" style={{ alignItems: 'start' }}>
            {/* Primary Device-Specific Experience */}
            <div className="card" style={{ padding: 28, gap: 16 }}>
              {selectedPlatform === 'android' && (
                <>
                  <div className="card-meta-row">
                    <span className="badge badge-navy">Official Android Package</span>
                    {releaseInfo.apkAvailable ? (
                      <span className="badge badge-verified">
                        <CheckCircle2 size={14} /> Signed APK Ready
                      </span>
                    ) : (
                      <span className="badge badge-gold">
                        <Clock size={14} /> Coming Soon
                      </span>
                    )}
                  </div>

                  <h2 style={{ fontSize: '1.5rem' }}>
                    {releaseInfo.appName} for Android (v{releaseInfo.latestVersion})
                  </h2>

                  {releaseInfo.apkAvailable ? (
                    <>
                      <p className="card-text">
                        Download the latest officially signed Digital Quetta APK directly to your Android phone ({releaseInfo.minAndroidVersion} · {releaseInfo.fileSize}).
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                        <a
                          href={releaseInfo.apkUrl}
                          download="DigitalQuetta.apk"
                          onClick={handleTrackDownloadedVersion}
                          className="btn btn-primary"
                        >
                          <Download size={18} /> Download Digital Quetta APK (v{releaseInfo.latestVersion})
                        </a>
                        <button
                          type="button"
                          className="btn btn-outline"
                          onClick={() => void refreshRelease()}
                          disabled={checkingRelease}
                        >
                          <RefreshCw size={16} /> {checkingRelease ? 'Checking…' : 'Check for Updates'}
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div
                        style={{
                          padding: 20,
                          borderRadius: 'var(--radius-lg)',
                          background: 'var(--mist-surface)',
                          border: '1px solid var(--border-subtle)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 10,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: 'var(--navy-deep)' }}>
                          <Clock size={18} color="var(--mountain-blue)" />
                          <span>Signed Release APK Pending Upload</span>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                          The native Android project (<code>v{releaseInfo.latestVersion}</code>) compiles cleanly, but direct APK downloads activate only once a production release APK signed with the owner&apos;s private upload keystore (<code>my-upload-key.jks</code>) is hosted at <code>/downloads/DigitalQuetta.apk</code> or <code>VITE_ANDROID_APK_URL</code>. Digital Quetta never serves debug or unsigned APKs as production downloads.
                        </p>
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                        <Link to="/" className="btn btn-primary">
                          Continue on Digital Quetta Web <ArrowRight size={16} />
                        </Link>
                        <button
                          type="button"
                          className="btn btn-outline"
                          onClick={() => void refreshRelease()}
                          disabled={checkingRelease}
                        >
                          <RefreshCw size={15} /> {checkingRelease ? 'Checking…' : 'Refresh Release Status'}
                        </button>
                      </div>
                    </>
                  )}
                </>
              )}

              {selectedPlatform === 'ios' && (
                <>
                  <div className="card-meta-row">
                    <span className="badge badge-gold">Android Native App</span>
                    <span className="badge badge-verified">Full Web App Ready for iOS</span>
                  </div>
                  <h2 style={{ fontSize: '1.5rem' }}>Digital Quetta on iPhone &amp; iPad</h2>
                  <p className="card-text">
                    The downloadable native mobile package (<code>.apk</code>) is built specifically for <strong>Android</strong> devices. Apple iPhone and iPad devices do not install APK files—so we deliver the complete real-time Digital Quetta platform directly through Safari.
                  </p>
                  <div className="banner banner-info">
                    <Globe size={19} style={{ flexShrink: 0, marginTop: 2 }} />
                    <div style={{ fontSize: '0.9rem' }}>
                      <strong>Instant Home Screen Web App:</strong> In Safari, tap the <strong>Share</strong> icon and choose <strong>Add to Home Screen</strong> to launch Digital Quetta full-screen with live Supabase updates, Quetta Pulse, scholarships, jobs, and Rescue 1122 quick dialing.
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                    <Link to="/" className="btn btn-primary">
                      Open Digital Quetta Web App <ArrowRight size={16} />
                    </Link>
                    <Link to="/explore" className="btn btn-outline">
                      Explore Quetta Landmarks
                    </Link>
                  </div>
                </>
              )}

              {selectedPlatform === 'desktop' && (
                <>
                  <div className="card-meta-row">
                    <span className="badge badge-navy">
                      <Laptop size={14} /> Desktop Visitor View
                    </span>
                    {releaseInfo.apkAvailable ? (
                      <span className="badge badge-verified">APK Ready · QR Enabled</span>
                    ) : (
                      <span className="badge badge-gold">Android APK Coming Soon</span>
                    )}
                  </div>

                  {releaseInfo.apkAvailable ? (
                    <>
                      <h2 style={{ fontSize: '1.5rem' }}>Scan QR Code on Your Android Phone</h2>
                      <p className="card-text">
                        Scan the QR code below with your Android camera to download the official signed APK (v{releaseInfo.latestVersion} · {releaseInfo.fileSize}) directly onto your phone.
                      </p>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: 20,
                          alignItems: 'center',
                          padding: 18,
                          borderRadius: 18,
                          background: 'var(--mist-surface)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <QrCodeSvg
                          value={resolvedApkAbsoluteUrl}
                          size={172}
                          label="QR code to download official Digital Quetta Android APK"
                        />
                        <div style={{ flex: 1, minWidth: 210, display: 'flex', flexDirection: 'column', gap: 10 }}>
                          <div style={{ fontWeight: 700, color: 'var(--navy-deep)' }}>
                            Direct Android APK Download
                          </div>
                          <ol style={{ margin: 0, paddingLeft: 18, color: 'var(--ink-secondary)', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: 6 }}>
                            <li>Scan the QR code with your Android phone camera.</li>
                            <li>Tap Download Android App (v{releaseInfo.latestVersion}).</li>
                            <li>Confirm installation when prompted by Android.</li>
                          </ol>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
                            <a href={releaseInfo.apkUrl} download="DigitalQuetta.apk" className="btn btn-primary">
                              <Download size={15} /> Direct APK ({releaseInfo.fileSize})
                            </a>
                            <button type="button" className="btn btn-outline" onClick={() => void handleCopyApkUrl()}>
                              <Copy size={15} /> {copiedUrl ? 'URL Copied!' : 'Copy APK URL'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <h2 style={{ fontSize: '1.5rem' }}>Android APK Release — Coming Soon</h2>
                      <div
                        style={{
                          padding: 20,
                          borderRadius: 'var(--radius-lg)',
                          background: 'var(--mist-surface)',
                          border: '1px solid var(--border-subtle)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 10,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: 'var(--navy-deep)' }}>
                          <Clock size={18} color="var(--mountain-blue)" />
                          <span>QR Code Activates Once Signed APK URL Is Configured</span>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                          No public signed APK URL is configured yet, so no QR code or placeholder APK link is shown. As soon as a signed release APK is published to the central download URL, a direct QR code for Android devices will appear right here automatically.
                        </p>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                        <Link to="/" className="btn btn-primary">
                          Browse Desktop Web Platform <ArrowRight size={16} />
                        </Link>
                        <button type="button" className="btn btn-outline" onClick={() => void refreshRelease()}>
                          <RefreshCw size={15} /> Re-check Release
                        </button>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>

            {/* Release Metadata, File Size & Android Install Guide */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="card" style={{ padding: 26, gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <h2 style={{ fontSize: '1.22rem' }}>Release Metadata &amp; Notes</h2>
                  <span className="badge badge-navy">Version {releaseInfo.latestVersion}</span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: 12,
                    padding: 14,
                    borderRadius: 14,
                    background: 'var(--mist-surface)',
                    fontSize: '0.86rem',
                  }}
                >
                  <div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.73rem', fontWeight: 700 }}>APP NAME</div>
                    <strong>{releaseInfo.appName}</strong>
                  </div>
                  <div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.73rem', fontWeight: 700 }}>VERSION</div>
                    <strong>v{releaseInfo.latestVersion} (Build {releaseInfo.versionCode})</strong>
                  </div>
                  <div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.73rem', fontWeight: 700 }}>FILE SIZE</div>
                    <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <HardDrive size={13} /> {releaseInfo.fileSize}
                    </strong>
                  </div>
                  <div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.73rem', fontWeight: 700 }}>REQUIREMENT</div>
                    <strong>{releaseInfo.minAndroidVersion}</strong>
                  </div>
                  <div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.73rem', fontWeight: 700 }}>RELEASE DATE</div>
                    <strong>{releaseInfo.releaseDate}</strong>
                  </div>
                  <div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.73rem', fontWeight: 700 }}>PACKAGE ID</div>
                    <strong style={{ wordBreak: 'break-all' }}>{releaseInfo.packageId}</strong>
                  </div>
                </div>

                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 8 }}>
                    Release Notes (v{releaseInfo.latestVersion})
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--ink-secondary)', fontSize: '0.89rem', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {releaseInfo.releaseNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>

                {releaseInfo.sha256 && (
                  <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', wordBreak: 'break-all' }}>
                    <strong>SHA-256 Verification:</strong> {releaseInfo.sha256}
                  </div>
                )}

                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 12, display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    Manifest: <code>/app-release.json</code>
                  </span>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ minHeight: 38, padding: '6px 14px', fontSize: '0.82rem' }}
                    onClick={() => {
                      window.localStorage.setItem(SAVED_VERSION_STORAGE_KEY, '0.9.0');
                      setSavedVersion('0.9.0');
                    }}
                  >
                    Test Update Notice (v0.9.0 → v{releaseInfo.latestVersion})
                  </button>
                </div>
              </div>

              {/* Android Installation Guide */}
              <div className="card" style={{ padding: 26, background: 'var(--mist-surface)', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <ShieldCheck size={20} color="var(--navy-deep)" />
                  <h2 style={{ fontSize: '1.15rem' }}>Android Install &amp; Update Guide</h2>
                </div>
                <ol style={{ margin: 0, paddingLeft: 18, color: 'var(--ink-secondary)', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <li>
                    Download the signed <code>.apk</code> exclusively from the official Digital Quetta download button above once released.
                  </li>
                  <li>
                    Open the downloaded file from Chrome Downloads and allow <em>&ldquo;Install unknown apps&rdquo;</em> for your browser if prompted, then disable that permission afterward.
                  </li>
                  <li>
                    <strong>Safe Manual Updates:</strong> Whenever a new version is published, this page displays the updated version number and release notes so you can download and tap <em>Update</em> safely.
                  </li>
                </ol>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.82rem', color: 'var(--saffron-ink)', background: 'var(--saffron-soft)', padding: '10px 12px', borderRadius: 12 }}>
                  <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>Digital Quetta never distributes APK files through unverified third-party mirrors.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Official Brand Kit & 7 Promotional Posters */}
          <div className="card" style={{ padding: 26, marginTop: 26, gap: 18 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div>
                <span className="section-eyebrow">Official Brand Identity &amp; Media Kit</span>
                <h2 style={{ fontSize: '1.35rem' }}>{t('postersTitle')}</h2>
                <p className="card-text" style={{ marginTop: 4 }}>
                  {t('postersDesc')}
                </p>
              </div>
              <a
                href="/branding/dq-logo-icon.png"
                download="DigitalQuetta-Icon.png"
                className="btn btn-outline"
              >
                <Download size={16} /> Download Brand Emblem (PNG)
              </a>
            </div>

            <div className="grid-4">
              {[
                { label: 'Square Emblem (PNG)', src: '/branding/dq-logo-icon.png', file: 'dq-logo-icon.png', dark: true },
                { label: 'Horizontal Light (SVG)', src: '/branding/dq-logo-horizontal-light.svg', file: 'dq-logo-horizontal-light.svg', dark: false },
                { label: 'Horizontal Navy (SVG)', src: '/branding/dq-logo-horizontal-dark.svg', file: 'dq-logo-horizontal-dark.svg', dark: true },
                { label: 'Stacked Crest (SVG)', src: '/branding/dq-logo-stacked.svg', file: 'dq-logo-stacked.svg', dark: true },
              ].map((asset) => (
                <a
                  key={asset.file}
                  href={asset.src}
                  download={asset.file}
                  className="card card-interactive"
                  style={{ padding: 14, gap: 10, background: asset.dark ? '#101D35' : '#FFFFFF', color: asset.dark ? '#FFFFFF' : '#101D35' }}
                >
                  <img
                    src={asset.src}
                    alt={`Digital Quetta ${asset.label}`}
                    style={{ width: '100%', height: 96, objectFit: 'contain' }}
                    loading="lazy"
                  />
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, textAlign: 'center' }}>
                    {asset.label}
                  </div>
                </a>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }} role="tablist" aria-label="Poster language">
              <button
                type="button"
                role="tab"
                aria-selected={posterLang === 'en'}
                className={`chip ${posterLang === 'en' ? 'active' : ''}`}
                onClick={() => setPosterLang('en')}
              >
                {t('postersEnglishTab')}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={posterLang === 'ur'}
                className={`chip ${posterLang === 'ur' ? 'active' : ''}`}
                onClick={() => setPosterLang('ur')}
              >
                {t('postersUrduTab')}
              </button>
            </div>

            <div className="gallery-track" aria-label="Official Digital Quetta promotional posters">
              {BRAND_POSTERS.map((poster) => {
                const suffix = posterLang === 'ur' ? '-ur' : '';
                const jpgHref = `/branding/posters/${poster.slug}${suffix}.jpg`;
                const svgHref = `/branding/posters/src/${poster.slug}${suffix}.svg`;
                const title = posterLang === 'ur' ? poster.ur : poster.en;
                return (
                  <article
                    key={`${poster.slug}-${posterLang}`}
                    className="card gallery-slide"
                    style={{ maxWidth: 260 }}
                  >
                    <img
                      src={jpgHref}
                      alt={title}
                      style={{ width: '100%', height: 310, objectFit: 'cover' }}
                      loading="lazy"
                    />
                    <div className="card-body" style={{ padding: 12, gap: 8 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--navy-deep)' }}>
                        {title}
                      </div>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <a
                          href={jpgHref}
                          download
                          className="btn btn-primary"
                          style={{ minHeight: 34, padding: '4px 10px', fontSize: '0.75rem' }}
                        >
                          <Download size={13} /> {t('downloadJpgBtn')}
                        </a>
                        <a
                          href={svgHref}
                          download
                          className="btn btn-outline"
                          style={{ minHeight: 34, padding: '4px 10px', fontSize: '0.75rem' }}
                        >
                          {t('editableSvgBtn')}
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
