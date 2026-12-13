import { createClient, SupabaseClient } from '@supabase/supabase-js';

export const SUPABASE_TABLES = {
  PROFILES: 'profiles',
  CITY_UPDATES: 'city_updates',
  LOCATIONS: 'locations',
  EMERGENCY_SERVICES: 'emergency_services',
  EDUCATIONAL_INSTITUTIONS: 'educational_institutions',
  BUSINESSES: 'businesses',
  TRUSTED_SOURCES: 'trusted_sources',
  AUTOMATION_SETTINGS: 'automation_settings',
  AI_RUN_LOGS: 'ai_run_logs',
  USER_FAVORITES: 'user_favorites',
  SPONSORED_CAMPAIGNS: 'sponsored_campaigns',
} as const;

export interface SupabaseRuntimeConfig {
  url: string;
  anonKey: string;
  isConfigured: boolean;
}

export function getSupabaseConfig(): SupabaseRuntimeConfig {
  const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? '';
  const anonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ?? '';
  return {
    url,
    anonKey,
    isConfigured: url.startsWith('https://') && anonKey.length > 20,
  };
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  const cfg = getSupabaseConfig();
  if (!cfg.isConfigured) return null;
  if (!cachedClient) {
    cachedClient = createClient(cfg.url, cfg.anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  }
  return cachedClient;
}
