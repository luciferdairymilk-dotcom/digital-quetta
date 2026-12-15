import { useEffect, useMemo, useState } from 'react';
import {
  AppReleaseInfo,
  CENTRAL_APP_RELEASE_DEFAULT,
  VisitorPlatform,
  detectVisitorPlatform,
  fetchVerifiedReleaseInfo,
} from '../config/appRelease';

export function useAppRelease() {
  const platform = useMemo<VisitorPlatform>(() => detectVisitorPlatform(), []);
  const [releaseInfo, setReleaseInfo] = useState<AppReleaseInfo>(CENTRAL_APP_RELEASE_DEFAULT);

  useEffect(() => {
    let active = true;
    void fetchVerifiedReleaseInfo().then((verified) => {
      if (active) setReleaseInfo(verified);
    });
    return () => {
      active = false;
    };
  }, []);

  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://digital-quetta.pages.dev';

  const resolvedApkAbsoluteUrl = useMemo(() => {
    if (!releaseInfo.apkUrl) return '';
    if (releaseInfo.apkUrl.startsWith('http://') || releaseInfo.apkUrl.startsWith('https://')) {
      return releaseInfo.apkUrl;
    }
    return `${origin}${releaseInfo.apkUrl.startsWith('/') ? '' : '/'}${releaseInfo.apkUrl}`;
  }, [origin, releaseInfo.apkUrl]);

  const isDirectApkDownloadReady = platform === 'android' && releaseInfo.apkAvailable;

  return {
    releaseInfo,
    platform,
    resolvedApkAbsoluteUrl,
    isDirectApkDownloadReady,
  };
}
