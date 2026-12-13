# Hosting Signed Digital Quetta Android Releases

To make the Android APK live on the website without editing application source code:

1. Build a **signed release APK** from Android Studio or Gradle (`./gradlew assembleRelease` using your upload keystore).
2. Upload or copy the signed APK to a stable public location, either:
   - Place the signed file directly here as `web/public/downloads/digital-quetta-latest.apk`, **or**
   - Host it on Cloudflare R2 / GitHub Releases and set `VITE_ANDROID_APK_URL` in Cloudflare Pages Environment Variables.
3. Update `web/public/app-release.json`:
   - Set `"apkAvailable": true`
   - Set `"latestVersion"` (e.g. `"1.1.0"`), `"versionCode"`, `"releaseDate"`, `"sha256"`, and `"releaseNotes"`.
   - Update `"apkUrl"` if hosting externally, or leave `"/downloads/digital-quetta-latest.apk"` when hosted in this folder.

Note: Never commit unsigned debug APKs here as production downloads. When `apkAvailable` is `false` or the file is absent, the website intentionally displays **"Android App Coming Soon"** rather than a broken link.
