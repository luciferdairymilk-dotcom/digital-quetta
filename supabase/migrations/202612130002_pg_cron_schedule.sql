-- Digital Quetta — Background Server-Side Automation Schedule (pg_cron + pg_net)
-- Runs autonomously in Supabase even when all Android phones & browsers are off.
--
-- Prerequisites in Supabase Dashboard:
-- 1. Enable extensions: pg_cron and pg_net (Database -> Extensions).
-- 2. Store your project URL and an internal cron secret in Vault:
--    select vault.create_secret('https://YOUR_PROJECT_REF.supabase.co/functions/v1/ai-collector', 'dq_collector_url');
--    select vault.create_secret('YOUR_LONG_RANDOM_CRON_SECRET', 'dq_cron_secret');

create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Remove previous schedule if re-running migration
do $$
begin
  perform cron.unschedule('digital-quetta-ai-collector');
exception when others then null;
end $$;

-- Invoke ai-collector every 60 minutes (ai-collector checks automation_settings.ai_enabled & interval)
select cron.schedule(
  'digital-quetta-ai-collector',
  '0 * * * *',
  $$
  select
    net.http_post(
      url := (select decrypted_secret from vault.decrypted_secrets where name = 'dq_collector_url'),
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'x-cron-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'dq_cron_secret')
      ),
      body := jsonb_build_object('trigger', 'pg_cron')
    );
  $$
);
