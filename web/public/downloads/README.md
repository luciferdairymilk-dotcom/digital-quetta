# Hosting Signed Digital Quetta Android Releases

To make the signed Android APK live on Digital Quetta without editing website code:

1. **Automated CI Release (Recommended)**:
   - Add your private upload keystore secrets in GitHub Repository Settings → Secrets and variables → Actions:
     - `ANDROID_KEYSTORE_BASE64`: Base64-encoded contents of your `my-upload-key.jks`
     - `STORE_PASSWORD`: Your keystore password
     - `KEY_PASSWORD`: Your key alias password
     - `KEY_ALIAS` (optional, defaults to `upload`)
   - Run the **Build Signed Release APK** workflow (`Actions` → `Build Signed Release APK` → `Run workflow`), or push a `v*` tag.
   - The workflow compiles `./gradlew :app:assembleRelease`, signs with your keystore, copies the output to `web/public/downloads/DigitalQuetta.apk`, computes the SHA-256 checksum & file size, and sets `"apkAvailable": true` in `web/public/app-release.json`.

2. **Manual Upload**:
   - Build a signed release APK (`./gradlew :app:assembleRelease` with `KEYSTORE_PATH`, `STORE_PASSWORD`, and `KEY_PASSWORD`).
   - Copy the signed APK to `web/public/downloads/DigitalQuetta.apk` (or set `VITE_ANDROID_APK_URL` in Cloudflare Pages).
   - Update `web/public/app-release.json` with `"apkAvailable": true`, `"fileSize"`, `"sha256"`, `"latestVersion"`, `"versionCode"`, and `"releaseDate"`.

Note: Digital Quetta never commits debug or unsigned APKs here as production releases. When `apkAvailable` is `false` or the signed APK file is absent, visitors see an honest pending/coming-soon state instead of a broken or debug download.
