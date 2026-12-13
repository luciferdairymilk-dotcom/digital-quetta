# Digital Quetta — Official Website (`web/`)

**Tagline:** *Building a Connected Digital Future for Quetta.*  
**Founder & Creator:** Harsh Sanam  
**Location:** Quetta, Balochistan, Pakistan  

This directory contains the **React + TypeScript + Vite** web platform for **Digital Quetta**, connected via the shared **Supabase PostgreSQL + Realtime + Edge Function** backend alongside the native Android application (`app/`).

---

## Pages Included

- **Home (`/`)** — Hero (`QUETTA, CONNECTED.`), quick search, **Latest Quetta Updates** feed with verification badges & source links, directory shortcuts, Android showcase, founder spotlight, and roadmap.
- **About Digital Quetta (`/about`)** — Mission, civic trust standards, and unified Android + Web architecture.
- **Explore Quetta (`/explore`)** — Real landmarks (Hanna Lake, Hazarganji-Chiltan National Park, Urak Valley, Geological Museum, Liaquat Bazaar, Serena Hotel, Lehri Sajji House).
- **News & Announcements (`/news`)** — Verified Quetta news, CDWP infrastructure approvals, QESCO utility portal, and source attribution.
- **Emergency & Healthcare (`/emergency`)** — Rescue 1122 / MERC 1122, Sandeman Provincial Hospital, Bolan Medical Complex (BMCH), Trauma Center, and Balochistan Police (`15`).
- **Education (`/education`)** — BUITEMS, University of Balochistan, SBKWU, BUMHS, and campus admissions updates.
- **Scholarships (`/scholarships`)** — Balochistan Education Endowment Fund (BEEF) & HEC merit/need scholarship portals.
- **Jobs & Careers (`/jobs`)** — Balochistan Public Service Commission (BPSC) & Airports Security Force (ASF) official portals and live AI-collected vacancies.
- **Local Businesses (`/businesses`)** — Verified Quetta hospitality & dining establishments.
- **Services (`/services`)** — Unified services hub, live vs configured vs upcoming capabilities, and shared Supabase table overview.
- **Admin & AI Automation (`/admin`)** — Authenticated Admin console (Supabase Auth + `profiles.role = 'admin'`) to create/edit/delete `city_updates`, approve/reject `pending_review` AI items, configure `trusted_sources`, control AI schedule settings, trigger `ai-collector`, and review `ai_run_logs`.
- **Contact (`/contact`)**, **Founder Profile (`/founder`)**, and **Get Android App (`/get-app`)** — Device detection (Android, iOS, Desktop), desktop QR code, verified `/app-release.json` manifest, and WhatsApp founder link (`https://wa.me/923161034858`).

---

## Local Development

```bash
cd web
cp .env.example .env.local
# Fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (optional: falls back cleanly to verified local baseline)
npm install
npm run typecheck
npm run build
```

---

## Deploying for Free on Cloudflare Pages

1. Push this repository to **GitHub** or **GitLab**.
2. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Configure build settings:
   - **Root directory:** `web`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Node.js 20 is pinned via `web/.node-version` (you may also set `NODE_VERSION=20`). Set environment variables in **Settings → Environment Variables** (only public client variables — never add `SUPABASE_SERVICE_ROLE_KEY` or `GEMINI_API_KEY`):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_ANDROID_APK_URL` *(optional HTTPS URL for hosted release APK)*
5. Click **Save and Deploy**.

---

## Shared Supabase Schema

See `/supabase/README.md` for full SQL migrations, seed script, `pg_cron` scheduling, and `ai-collector` Edge Function deployment instructions.
