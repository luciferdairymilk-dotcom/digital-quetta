# Digital Quetta — Complete Connected Platform

**Tagline:** *Building a Connected Digital Future for Quetta.*  
**Founder & Creator:** **Harsh Sanam** (`Founder & Creator of Digital Quetta`)  
**Location:** Quetta, Balochistan, Pakistan  
**Community WhatsApp:** [+923161034858](https://wa.me/923161034858)

Digital Quetta is a unified civic, education, jobs, healthcare, and local business platform consisting of:
- A native **Android application** (`app/`) built with Kotlin & Jetpack Compose.
- A standalone **React + TypeScript + Vite website** (`web/`) ready for **Cloudflare Pages**.
- A shared **Supabase backend & autonomous AI collector** (`supabase/`) powering live sync across both platforms.

---

## Repository Structure

```text
.
├── app/                         # Native Kotlin + Jetpack Compose Android application
├── web/                         # Standalone React + TypeScript + Vite website (Cloudflare Pages ready)
│   ├── public/_headers          # Security & asset cache headers for Cloudflare Pages
│   ├── public/_redirects        # SPA fallback routing (/* /index.html 200)
│   ├── public/app-release.json  # Central Android APK release manifest & SemVer metadata
│   └── .node-version            # Pins Node 20 for Cloudflare Pages Vite 6 builds
├── supabase/
│   ├── config.toml              # Supabase CLI & Edge Function configuration
│   ├── migrations/              # PostgreSQL schema, RLS policies, and pg_cron schedules
│   ├── seed.sql                 # Verified Quetta & Balochistan baseline records
│   └── functions/ai-collector/  # Autonomous Gemini + RSS/HTML Supabase Edge Function
├── .github/workflows/verify.yml # GitHub Actions CI check for Web build & Android compilation
├── .env.example                 # Root Android client environment template (public Supabase keys)
├── build.gradle.kts             # Root Gradle configuration
└── settings.gradle.kts          # Gradle settings
```

---

## Security Checklist Before Pushing to GitHub

Never commit private keys or secret environment files:
- `.env`, `.env.local`, `web/.env.local` (ignored by `.gitignore`)
- Signing keystores (`*.jks`, `debug.keystore`)
- `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, or `CRON_SECRET` (only set these inside **Supabase Edge Function Secrets** and **Supabase Vault**)

Only **public client keys** (`SUPABASE_URL` / `VITE_SUPABASE_URL` and `SUPABASE_ANON_KEY` / `VITE_SUPABASE_ANON_KEY`) belong in Android `.env` or Cloudflare Pages environment variables.

---

## 1. Push Project to GitHub

1. Download or extract the project ZIP into a local folder and open a terminal inside the project root.
2. Verify `.env` or personal keystores are not tracked, then initialize Git and push:

```bash
git init
git add .
git commit -m "Initial commit: Digital Quetta Android, Web, and Supabase ecosystem"
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/digital-quetta.git
git push -u origin main
```

---

## 2. Deploy Website (`/web`) to Cloudflare Pages

The `/web` project includes `public/_redirects` (for client-side routes like `/get-app`, `/jobs`, `/founder`), `public/_headers`, and `.node-version` (`20`).

1. Log in to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Select your `digital-quetta` GitHub repository.
3. Configure the build settings:
   - **Framework preset:** `Vite` (or `None`)
   - **Root directory:** `web`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Add **Environment Variables** (Production & Preview):
   - `NODE_VERSION` = `20` (also read automatically from `web/.node-version`)
   - `VITE_SUPABASE_URL` = `https://<YOUR_PROJECT_REF>.supabase.co` *(optional: falls back to verified baseline data if omitted)*
   - `VITE_SUPABASE_ANON_KEY` = `<YOUR_SUPABASE_ANON_KEY>` *(optional)*
   - `VITE_ANDROID_APK_URL` = *(optional external HTTPS URL if hosting a signed APK outside `/web/public/downloads/`)*
5. Click **Save and Deploy**.

### Publishing a Signed Android APK on `/get-app`
By default, `web/public/app-release.json` sets `"apkAvailable": false`, so `/get-app` honestly displays **"Android App Coming Soon"** without broken links. When ready to publish:
1. Run the GitHub Actions workflow `.github/workflows/release-apk.yml` (with repository secrets `ANDROID_KEYSTORE_BASE64`, `STORE_PASSWORD`, and `KEY_PASSWORD` for key alias `upload`), **or** build `./gradlew :app:assembleRelease` locally with your upload keystore.
2. Upload the signed APK to `web/public/downloads/DigitalQuetta.apk` (or host on GitHub Releases / Cloudflare R2 and set `VITE_ANDROID_APK_URL`).
3. Ensure `web/public/app-release.json` has `"apkAvailable": true`, exact `"fileSize"`, `"sha256"`, `"latestVersion"`, `"versionCode"`, and `"releaseNotes"`.

---

## 3. Deploy Shared Supabase Backend & AI Collector (`supabase/`)

See [`supabase/README.md`](./supabase/README.md) for complete SQL steps. Summary:

1. Create a project at [supabase.com](https://supabase.com).
2. Run in **SQL Editor** (or via `supabase db push`):
   - `supabase/migrations/202612130001_digital_quetta_schema.sql`
   - `supabase/seed.sql`
   - `supabase/migrations/202612130002_pg_cron_schedule.sql` *(after enabling `pg_cron` & `pg_net` and adding Vault secrets)*
3. Deploy the **AI Collector Edge Function**:
   ```bash
   supabase login
   supabase link --project-ref YOUR_PROJECT_REF
   supabase secrets set \
     GEMINI_API_KEY=your_gemini_api_key \
     CRON_SECRET=your_random_cron_secret \
     ALLOWED_CORS_ORIGIN=https://your-site.pages.dev
   supabase functions deploy ai-collector --no-verify-jwt
   ```

---

## 4. Build the Native Android App (`/app`)

```bash
cp .env.example .env
# Optionally fill SUPABASE_URL and SUPABASE_ANON_KEY in .env

# Run unit tests
./gradlew :app:testDebugUnitTest --tests com.example.CityDirectoryUnitTest --tests com.example.ExampleUnitTest

# Build Debug APK
./gradlew :app:assembleDebug

# Build Release App Bundle (requires KEYSTORE_PATH, STORE_PASSWORD, KEY_PASSWORD env vars)
./gradlew :app:bundleRelease
```

---

## 5. Local Website Development (`web/`)

```bash
cd web
cp .env.example .env.local
npm install
npm run typecheck
npm run dev
```
