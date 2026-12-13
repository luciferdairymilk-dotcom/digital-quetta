export type VisitorPlatform = 'android' | 'ios' | 'desktop';

export interface AppReleaseInfo {
  appName: string;
  packageId: string;
  latestVersion: string;
  versionCode: number;
  releaseDate: string;
  fileSize: string;
  apkAvailable: boolean;
  apkUrl: string;
  sha256: string | null;
  minAndroidVersion: string;
  releaseNotes: string[];
}

export const CENTRAL_APP_RELEASE_DEFAULT: AppReleaseInfo = {
  appName: 'Digital Quetta',
  packageId: 'com.aistudio.digitalquetta.qtblpk',
  latestVersion: '1.0.0',
  versionCode: 1,
  releaseDate: '2026-12-13',
  fileSize: 'Pending signed release',
  apkAvailable: false,
  apkUrl: import.meta.env.VITE_ANDROID_APK_URL?.trim() || '/downloads/digital-quetta-latest.apk',
  sha256: null,
  minAndroidVersion: 'Android 7.0 (API 24)+',
  releaseNotes: [
    'Native Kotlin & Jetpack Compose Android application built for Quetta, Balochistan.',
    'Shared Supabase sync with verified offline baseline across Explore, News, Jobs, Education, Scholarships, Emergency (1122/15), and Local Businesses.',
    'Direct official portal links, map directions, and one-tap emergency dialing.',
  ],
};

export function detectVisitorPlatform(
  userAgent: string = typeof navigator !== 'undefined' ? navigator.userAgent : '',
  maxTouchPoints: number = typeof navigator !== 'undefined' ? navigator.maxTouchPoints ?? 0 : 0,
): VisitorPlatform {
  const ua = userAgent.toLowerCase();
  if (/android/.test(ua)) {
    return 'android';
  }
  if (/iphone|ipad|ipod/.test(ua) || (ua.includes('macintosh') && maxTouchPoints > 1)) {
    return 'ios';
  }
  return 'desktop';
}

/**
 * Returns positive if `latest` > `current`, 0 if equal, negative if older.
 */
export function compareSemver(latest: string, current: string): number {
  const clean = (v: string) =>
    v
      .replace(/^v/i, '')
      .split('.')
      .map((n) => parseInt(n, 10) || 0);
  const a = clean(latest);
  const b = clean(current);
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    const diff = (a[i] ?? 0) - (b[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

export async function fetchVerifiedReleaseInfo(): Promise<AppReleaseInfo> {
  const envApkUrl = import.meta.env.VITE_ANDROID_APK_URL?.trim();
  let info: AppReleaseInfo = { ...CENTRAL_APP_RELEASE_DEFAULT };

  try {
    const res = await fetch('/app-release.json', { cache: 'no-store' });
    if (res.ok) {
      const json = (await res.json()) as Partial<AppReleaseInfo>;
      info = {
        ...info,
        ...json,
        apkUrl: envApkUrl || json.apkUrl || info.apkUrl,
      };
    }
  } catch {
    // Keep defaults if offline
  }

  // Never expose a broken APK download link: verify the APK endpoint exists if marked available or env-provided.
  const shouldVerifyHead = Boolean(envApkUrl) || info.apkAvailable;
  if (!shouldVerifyHead) {
    return { ...info, apkAvailable: false };
  }

  try {
    const head = await fetch(info.apkUrl, { method: 'HEAD' });
    const contentType = head.headers.get('content-type') ?? '';
    const isHtmlFallback = contentType.includes('text/html');
    const isValidApk = head.ok && !isHtmlFallback;
    return { ...info, apkAvailable: isValidApk };
  } catch {
    // External CDN with strict CORS may reject HEAD in browsers; allow explicit env URL only if manifest also marks available.
    return { ...info, apkAvailable: Boolean(envApkUrl && info.apkAvailable) };
  }
}
