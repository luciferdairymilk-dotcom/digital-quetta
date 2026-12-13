# Digital Quetta — Supabase Backend & AI Automation Setup

This directory provides the single shared backend for both the **Android app** and **React website (`/web`)**.

## 1. Create Supabase Project & Run Migrations

1. Create a free Supabase project at [supabase.com](https://supabase.com).
2. In **SQL Editor** (or via Supabase CLI `supabase db push`), run in order:
   1. `supabase/migrations/202612130001_digital_quetta_schema.sql`
   2. `supabase/seed.sql` (populates verified real Quetta & Balochistan baseline data)
   3. `supabase/migrations/202612130002_pg_cron_schedule.sql` (after enabling `pg_cron` & `pg_net` in **Database → Extensions** and creating Vault secrets)

## 2. Promote Your Admin Account

1. Sign up in **Authentication → Users** (or via `/admin` sign-up/login).
2. Run in SQL Editor:
   ```sql
   update public.profiles
   set role = 'admin'
   where email = 'YOUR_ADMIN_EMAIL@example.com';
   ```

## 3. Deploy the Autonomous AI Collector Edge Function

```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase secrets set GEMINI_API_KEY=your_gemini_key CRON_SECRET=your_random_cron_secret ALLOWED_CORS_ORIGIN=https://your-site.pages.dev
supabase functions deploy ai-collector --no-verify-jwt
```

> **Security:** Never place `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, or `CRON_SECRET` in Android or `/web` frontend code. Only `SUPABASE_URL` and `SUPABASE_ANON_KEY` belong in client apps.

## 4. Connect Android & Web

- **Android (`.env` / AI Studio Secrets panel):**
  - `SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co`
  - `SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY`
- **Website (`/web/.env.local` or Cloudflare Pages Environment Variables):**
  - `VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co`
  - `VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY`
