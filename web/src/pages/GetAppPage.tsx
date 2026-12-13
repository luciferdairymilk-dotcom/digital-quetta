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
  Info,
  Laptop,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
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
import { usePageMeta } from '../hooks/usePageMeta';

const SAVED_VERSION_STORAGE_KEY = 'dq_known_app_version';

export function GetAppPage() {
  usePageMeta(
    'Get Digital Quetta App — Android APK, Release Notes & Web Access',
    'Download or check release availability for the official Digital Quetta Android app, view release notes, check updates, or scan the QR code on desktop.',
  );

  const [searchParams] = useSearchParams();
  const detectedPlatform = useMemo<VisitorPlatform>(() => detectVisitorPlatform(), []);
  const [selectedPlatform, setSelectedPlatform] = useState<VisitorPlatform>(detectedPlatform);
  const [releaseInfo, setReleaseInfo] = useState<AppReleaseInfo>(CENTRAL_APP_RELEASE_DEFAULT);
  const [checkingRelease, setCheckingRelease] = useState(true);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const currentUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/get-app`
      : 'https://digitalquetta.pages.dev/get-app';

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

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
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
      <section className="page-hero">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 10 }}>
            <span className="badge badge-navy">
              <Smartphone size={14} /> {platformLabels[detectedPlatform]}
            </span>
            <span className="badge badge-verified">
              {releaseInfo.appName} · v{releaseInfo.latestVersion}
            </span>
            <span className="badge badge-sample">
              {releaseInfo.minAndroidVersion}
            </span>
          </div>
          <h1 className="section-title">Get the Digital Quetta App</h1>
          <p className="section-desc">
            {FOUNDER_PROFILE.tagline} Built natively in Kotlin &amp; Jetpack Compose for Android, and unified with this responsive website by {FOUNDER_PROFILE.name} ({FOUNDER_PROFILE.title}).
          </p>

          {/* Platform Preview Switcher */}
          <div className="chips-row" role="tablist" aria-label="Choose device view">
            <button
              type="button"
              role="tab"
              aria-selected={selectedPlatform === 'android'}
              className={`chip ${selectedPlatform === 'android' ? 'active' : ''}`}
              onClick={() => setSelectedPlatform('android')}
            >
              Android Phone
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedPlatform === 'ios'}
              className={`chip ${selectedPlatform === 'ios' ? 'active' : ''}`}
              onClick={() => setSelectedPlatform('ios')}
            >
              iPhone / iPad (iOS)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedPlatform === 'desktop'}
              className={`chip ${selectedPlatform === 'desktop' ? 'active' : ''}`}
              onClick={() => setSelectedPlatform('desktop')}
            >
              Desktop &amp; QR Code
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {/* Update Notification Banner when visitor has an older version recorded */}
          {hasNewerUpdate && (
            <div className="banner banner-info" role="status">
              <RefreshCw size={20} style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ flex: 1 }}>
                <strong>
                  Newer Version Available: v{releaseInfo.latestVersion} (You recorded v{savedVersion})
                </strong>
                <p style={{ fontSize: '0.88rem', marginTop: 4 }}>
                  {releaseInfo.apkAvailable
                    ? 'A signed newer release is available below. Because updates are distributed from the web rather than an app store, Android requires you to download and confirm installation manually.'
                    : `Version v${releaseInfo.latestVersion} is registered in the release manifest and will be downloadable here as soon as the signed APK is published.`}
                </p>
              </div>
            </div>
          )}

          <div className="grid-2" style={{ alignItems: 'start' }}>
            {/* Platform Action Card */}
            <div className="card" style={{ padding: 28, gap: 16 }}>
              {selectedPlatform === 'android' && (
                <>
                  <div className="card-meta-row">
                    <span className="badge badge-navy">Android Official Package</span>
                    {releaseInfo.apkAvailable ? (
                      <span className="badge badge-verified">
                        <CheckCircle2 size={14} /> Signed APK Ready
                      </span>
                    ) : (
                      <span className="badge badge-sample">
                        <Clock size={14} /> Android App Coming Soon
                      </span>
                    )}
                  </div>

                  <h2 style={{ fontSize: '1.55rem' }}>
                    {releaseInfo.appName} for Android (v{releaseInfo.latestVersion})
                  </h2>

                  {releaseInfo.apkAvailable ? (
                    <>
                      <p style={{ color: 'var(--ink-secondary)' }}>
                        Download the officially built and signed APK directly from Digital Quetta’s central release channel ({releaseInfo.minAndroidVersion}).
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                        <a
                          href={releaseInfo.apkUrl}
                          download="digital-quetta-latest.apk"
                          onClick={handleTrackDownloadedVersion}
                          className="btn btn-primary"
                        >
                          <Download size={18} /> Download Official APK (v{releaseInfo.latestVersion})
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
                      <div className="banner banner-info">
                        <Info size={19} style={{ flexShrink: 0, marginTop: 2 }} />
                        <div style={{ fontSize: '0.9rem' }}>
                          <strong>Android App Coming Soon</strong> — The signed public release APK is not yet uploaded to the release host. We intentionally do not show a broken download link until the signed package is verified live.
                        </div>
                      </div>
                      <p style={{ color: 'var(--ink-secondary)', fontSize: '0.93rem' }}>
                        Meanwhile, you can browse every Digital Quetta directory right here in your Android browser with full live synchronization, or ask the founder on WhatsApp for early test access.
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                        <button type="button" className="btn btn-outline" disabled aria-disabled="true">
                          <Clock size={17} /> Android App Coming Soon
                        </button>
                        <a
                          href={FOUNDER_PROFILE.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-whatsapp"
                        >
                          <MessageCircle size={17} /> Request Early APK on WhatsApp
                        </a>
                      </div>
                    </>
                  )}
                </>
              )}

              {selectedPlatform === 'ios' && (
                <>
                  <div className="card-meta-row">
                    <span className="badge badge-sample">Android-Only Native App</span>
                    <span className="badge badge-verified">Web App Ready for iOS</span>
                  </div>
                  <h2 style={{ fontSize: '1.55rem' }}>Using Digital Quetta on iPhone &amp; iPad</h2>
                  <p style={{ color: 'var(--ink-secondary)' }}>
                    The downloadable native mobile package (<code>.apk</code>) of Digital Quetta is currently built exclusively for <strong>Android</strong> devices. Apple iPhones and iPads cannot install Android APK files.
                  </p>
                  <div className="banner banner-info">
                    <Globe size={19} style={{ flexShrink: 0, marginTop: 2 }} />
                    <div style={{ fontSize: '0.9rem' }}>
                      <strong>Full Experience on Safari:</strong> Use our responsive Digital Quetta website right now — it connects to the exact same live Supabase updates, scholarships, jobs, and directories. Tap Safari’s <strong>Share → Add to Home Screen</strong> for instant one-tap access.
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                    <Link to="/" className="btn btn-primary">
                      Continue on Digital Quetta Web <ArrowRight size={16} />
                    </Link>
                    <a
                      href={FOUNDER_PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp"
                    >
                      <MessageCircle size={17} /> Chat with Founder on WhatsApp
                    </a>
                  </div>
                </>
              )}

              {selectedPlatform === 'desktop' && (
                <>
                  <div className="card-meta-row">
                    <span className="badge badge-navy">
                      <Laptop size={14} /> Desktop Visitor Guide
                    </span>
                    {releaseInfo.apkAvailable ? (
                      <span className="badge badge-verified">v{releaseInfo.latestVersion} Ready</span>
                    ) : (
                      <span className="badge badge-sample">Android App Coming Soon</span>
                    )}
                  </div>
                  <h2 style={{ fontSize: '1.55rem' }}>Open Digital Quetta on Your Android Phone</h2>
                  <p style={{ color: 'var(--ink-secondary)' }}>
                    Scan this QR code with your Android phone’s camera to open the Digital Quetta Get App page directly on mobile, or copy the link below.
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
                    <QrCodeSvg value={currentUrl} size={172} label="QR code to open Digital Quetta Get App page on Android" />
                    <div style={{ flex: 1, minWidth: 210, display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <div style={{ fontWeight: 700, color: 'var(--navy-deep)' }}>
                        3 Simple Steps on Android
                      </div>
                      <ol style={{ margin: 0, paddingLeft: 18, color: 'var(--ink-secondary)', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <li>Point your Android camera at the QR code.</li>
                        <li>Open <strong>{currentUrl}</strong> in Chrome on your phone.</li>
                        <li>
                          {releaseInfo.apkAvailable
                            ? `Tap Download Official APK (v${releaseInfo.latestVersion}) and confirm install.`
                            : 'Bookmark the mobile web app now — the signed APK download activates here once released.'}
                        </li>
                      </ol>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
                        <button type="button" className="btn btn-outline" onClick={() => void handleCopyUrl()}>
                          <Copy size={15} /> {copiedUrl ? 'Link Copied!' : 'Copy Mobile Link'}
                        </button>
                        {releaseInfo.apkAvailable && (
                          <a href={releaseInfo.apkUrl} download="digital-quetta-latest.apk" className="btn btn-primary">
                            <Download size={15} /> Direct APK
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Release Details, Version & Update Checker Card */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="card" style={{ padding: 26, gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <h2 style={{ fontSize: '1.25rem' }}>Release Metadata &amp; Notes</h2>
                  <span className="badge badge-navy">Latest: v{releaseInfo.latestVersion}</span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: 10,
                    padding: 14,
                    borderRadius: 14,
                    background: 'var(--mist-surface)',
                    fontSize: '0.86rem',
                  }}
                >
                  <div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.75rem', fontWeight: 700 }}>APP NAME</div>
                    <strong>{releaseInfo.appName}</strong>
                  </div>
                  <div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.75rem', fontWeight: 700 }}>LATEST VERSION</div>
                    <strong>v{releaseInfo.latestVersion} (Build {releaseInfo.versionCode})</strong>
                  </div>
                  <div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.75rem', fontWeight: 700 }}>RELEASE DATE</div>
                    <strong>{releaseInfo.releaseDate}</strong>
                  </div>
                  <div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.75rem', fontWeight: 700 }}>PACKAGE ID</div>
                    <strong style={{ wordBreak: 'break-all' }}>{releaseInfo.packageId}</strong>
                  </div>
                </div>

                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 8 }}>What’s in v{releaseInfo.latestVersion}</div>
                  <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--ink-secondary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {releaseInfo.releaseNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>

                {releaseInfo.sha256 && (
                  <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', wordBreak: 'break-all' }}>
                    <strong>SHA-256 Checksum:</strong> {releaseInfo.sha256}
                  </div>
                )}

                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 12, display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    Central manifest: <code>/app-release.json</code>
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
                    Simulate Update Notice (v0.9.0 → v{releaseInfo.latestVersion})
                  </button>
                </div>
              </div>

              {/* Safe Android Installation Guide */}
              <div className="card" style={{ padding: 26, background: 'var(--mist-surface)', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <ShieldCheck size={20} color="var(--navy-deep)" />
                  <h2 style={{ fontSize: '1.15rem' }}>Safe Android Installation &amp; Update Policy</h2>
                </div>
                <ol style={{ margin: 0, paddingLeft: 18, color: 'var(--ink-secondary)', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <li>
                    <strong>Only download from the official Digital Quetta URL</strong> shown above — never from forwarded files or unknown mirrors.
                  </li>
                  <li>
                    When tapping the downloaded <code>.apk</code>, Android may ask you to temporarily allow <em>&ldquo;Install unknown apps&rdquo;</em> for Chrome/your browser. Enable it only for the installation, then turn it back off in Android Settings.
                  </li>
                  <li>
                    <strong>Manual Confirmation Required:</strong> Standard websites cannot silently or automatically install or update Android apps in the background. Whenever a newer version is released here, you will see an update notice and can choose to download and tap <em>Update</em> yourself.
                  </li>
                </ol>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.82rem', color: 'var(--saffron-ink)', background: 'var(--saffron-soft)', padding: '10px 12px', borderRadius: 12 }}>
                  <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>Always verify Play Protect / system prompts during manual APK installation.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
