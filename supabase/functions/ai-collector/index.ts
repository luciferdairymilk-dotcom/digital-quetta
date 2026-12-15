// Digital Quetta — Autonomous Server-Side AI Discovery & Publishing Engine
// Runs inside Supabase Edge Functions (Deno) via pg_cron or Admin trigger.
// Secrets stay strictly server-side (SUPABASE_SERVICE_ROLE_KEY, GEMINI_API_KEY, CRON_SECRET).

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

interface TrustedSource {
  id: string;
  name: string;
  url: string;
  source_type: 'rss' | 'html' | 'portal';
  default_kind: 'news' | 'job' | 'education' | 'scholarship' | 'announcement';
  default_category: string;
  auto_publish: boolean;
  enabled: boolean;
}

interface ExtractedItem {
  title: string;
  summary: string;
  body: string;
  kind: 'news' | 'job' | 'education' | 'scholarship' | 'announcement';
  category: string;
  organization: string | null;
  location: string;
  qualification: string | null;
  eligibility: string | null;
  age_limit: string | null;
  application_procedure: string | null;
  published_at: string | null;
  deadline: string | null;
  deadline_date: string | null;
  source_url: string;
  is_uncertain: boolean;
  is_expired: boolean;
}

function resolvePosterKey(
  kind: ExtractedItem['kind'],
  category: string,
  title: string,
): string {
  const cat = category.toLowerCase();
  const txt = `${cat} ${title.toLowerCase()}`;
  if (kind === 'job' || cat === 'jobs') return 'jobs';
  if (kind === 'education' || kind === 'scholarship' || cat.includes('educat') || cat.includes('scholar')) {
    return 'education';
  }
  if (txt.includes('polio') || txt.includes('hospital') || txt.includes('health') || txt.includes('medical')) {
    return 'health';
  }
  if (txt.includes('cricket') || txt.includes('stadium') || txt.includes('sport') || txt.includes('tournament')) {
    return 'sports';
  }
  if (txt.includes('qesco') || txt.includes('electric') || txt.includes('220kv') || txt.includes('feeder') || txt.includes('power')) {
    return 'electricity';
  }
  if (txt.includes('water') || txt.includes('wasa') || txt.includes('phed')) {
    return 'water';
  }
  if (txt.includes('traffic') || txt.includes('flyover') || txt.includes('n-25') || txt.includes('highway') || txt.includes('road')) {
    return 'traffic';
  }
  if (txt.includes('weather') || txt.includes('rain') || txt.includes('snow') || txt.includes('frost') || txt.includes('pmd')) {
    return 'weather';
  }
  if (txt.includes('emergency') || txt.includes('1122') || txt.includes('pdma') || txt.includes('explosion') || txt.includes('rescue')) {
    return 'emergency';
  }
  if (txt.includes('tech') || txt.includes('software') || txt.includes('digital') || txt.includes('ai') || txt.includes('oric')) {
    return 'technology';
  }
  if (txt.includes('business') || txt.includes('market') || txt.includes('trade')) {
    return 'business';
  }
  if (txt.includes('event') || txt.includes('culture') || txt.includes('seminar')) {
    return 'events';
  }
  if (kind === 'announcement' || cat.includes('gov')) {
    return 'gov';
  }
  return 'news';
}

const ALLOWED_CORS_ORIGIN = Deno.env.get('ALLOWED_CORS_ORIGIN') ?? '';

function buildCorsHeaders(origin: string | null) {
  const allowOrigin =
    ALLOWED_CORS_ORIGIN && origin === ALLOWED_CORS_ORIGIN ? origin : ALLOWED_CORS_ORIGIN || 'null';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-cron-secret',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
}

function isSafePublicHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      host.endsWith('.local')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function sha256Hex(input: string): Promise<string> {
  const encoded = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function decodeXmlEntities(text: string): string {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function extractRssText(rawXml: string): string {
  const itemMatches = Array.from(rawXml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)).slice(0, 18);
  if (itemMatches.length === 0) return stripHtmlToText(rawXml);

  const lines: string[] = [];
  for (const match of itemMatches) {
    const block = match[1];
    const title = decodeXmlEntities(block.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim();
    const link = decodeXmlEntities(block.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i)?.[1] ?? '').trim();
    const pubDate = decodeXmlEntities(block.match(/<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i)?.[1] ?? '').trim();
    const desc = stripHtmlToText(
      decodeXmlEntities(block.match(/<description\b[^>]*>([\s\S]*?)<\/description>/i)?.[1] ?? ''),
    ).slice(0, 450);

    if (title) {
      lines.push(`ITEM: ${title} | DATE: ${pubDate || 'unknown'} | URL: ${link} | SUMMARY: ${desc}`);
    }
  }
  return lines.join('\n').slice(0, 15000);
}

function stripHtmlToText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 15000);
}

function normalizeUrlForHash(urlStr: string): string {
  try {
    const u = new URL(urlStr.trim());
    u.hash = '';
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'fbclid']) {
      u.searchParams.delete(key);
    }
    return u.toString().replace(/\/+$/, '').toLowerCase();
  } catch {
    return urlStr.trim().toLowerCase();
  }
}

async function analyzeSourceWithGemini(
  geminiApiKey: string,
  source: TrustedSource,
  rawContent: string,
): Promise<ExtractedItem[]> {
  const prompt = `
You are the verification engine for Digital Quetta (Quetta, Balochistan, Pakistan).
Analyze the following fetched content from "${source.name}" (${source.url}).

STRICT RULES:
1. Extract ONLY real announcements, news, jobs, admissions, scholarships, weather, traffic, electricity, water, business, technology, or emergency alerts explicitly present in the text.
2. NEVER invent vacancies, deadlines, phone numbers, prices, or publication dates.
3. If publication date or deadline is NOT clearly stated in the source text, return null for that field and set is_uncertain = true.
4. Choose "category" cleanly from: News, Jobs, Education, Scholarships, Government Notices, Traffic, Weather, Electricity, Water, Business, Technology, Events, Emergency Alerts.
5. Keep summaries clear, factual, and in concise international English.
6. Only include items relevant to Quetta, Balochistan, or federal opportunities open to Quetta residents.
7. Return JSON array matching:
   [{
     "title": string,
     "summary": string,
     "body": string,
     "kind": "news" | "job" | "education" | "scholarship" | "announcement",
     "category": string,
     "organization": string | null,
     "location": string,
     "qualification": string | null,
     "eligibility": string | null,
     "age_limit": string | null,
     "application_procedure": string | null,
     "published_at": string | null,
     "deadline": string | null,
     "deadline_date": "YYYY-MM-DD" | null,
     "source_url": string,
     "is_uncertain": boolean,
     "is_expired": boolean
   }]
Return [] if nothing actionable or relevant to Quetta/Balochistan is clearly stated.

FETCHED SOURCE TEXT:
${rawContent}
`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      geminiApiKey,
    )}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.1,
        },
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`Gemini API HTTP ${response.status}`);
  }

  const json = await response.json();
  const text = json?.candidates?.[0]?.content?.parts?.[0]?.text ?? '[]';
  const parsed = JSON.parse(text);
  return Array.isArray(parsed) ? parsed : [];
}

Deno.serve(async (req) => {
  const corsHeaders = buildCorsHeaders(req.headers.get('origin'));
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  const geminiApiKey = Deno.env.get('GEMINI_API_KEY') ?? '';
  const cronSecret = Deno.env.get('CRON_SECRET') ?? '';

  if (!supabaseUrl || !serviceRoleKey) {
    return new Response(JSON.stringify({ error: 'Missing Supabase server credentials' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey);

  // Verify caller: either valid internal cron secret OR authenticated Admin user JWT
  const providedCron = req.headers.get('x-cron-secret');
  const authHeader = req.headers.get('authorization');
  let authorized = Boolean(cronSecret && providedCron === cronSecret);

  if (!authorized && authHeader?.startsWith('Bearer ')) {
    const token = authHeader.slice(7);
    const { data: userData } = await supabase.auth.getUser(token);
    if (userData?.user) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', userData.user.id)
        .single();
      authorized = profile?.role === 'admin';
    }
  }

  if (!authorized) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  // Check global automation toggle
  const { data: settings } = await supabase
    .from('automation_settings')
    .select('*')
    .eq('id', 1)
    .single();

  if (settings && !settings.ai_enabled) {
    await supabase.from('ai_run_logs').insert({
      status: 'skipped',
      finished_at: new Date().toISOString(),
      errors_summary: 'AI automation is paused by administrator.',
    });
    return new Response(JSON.stringify({ status: 'skipped', reason: 'ai_disabled' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  const { data: runLog } = await supabase
    .from('ai_run_logs')
    .insert({ status: 'running' })
    .select()
    .single();

  const errors: Array<{ source: string; error: string }> = [];
  let sourcesChecked = 0;
  let itemsDiscovered = 0;
  let itemsPublished = 0;
  let itemsPendingReview = 0;

  try {
    // 1. Mark any expired deadlines automatically
    const { data: expiredCount } = await supabase.rpc('refresh_expired_city_updates');

    // 2. Load enabled trusted sources
    const { data: sources } = await supabase
      .from('trusted_sources')
      .select('*')
      .eq('enabled', true);

    if (!geminiApiKey) {
      throw new Error('GEMINI_API_KEY secret is not configured in Supabase Edge Function Secrets.');
    }

    for (const source of (sources ?? []) as TrustedSource[]) {
      sourcesChecked++;
      if (!isSafePublicHttpUrl(source.url)) {
        errors.push({ source: source.name, error: 'Blocked unsafe or non-HTTP URL' });
        continue;
      }

      try {
        const res = await fetch(source.url, {
          headers: { 'User-Agent': 'DigitalQuettaCollector/1.1 (+https://digital-quetta.pages.dev)' },
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const rawPayload = await res.text();
        const plainText =
          source.source_type === 'rss' ? extractRssText(rawPayload) : stripHtmlToText(rawPayload);
        const extracted = await analyzeSourceWithGemini(geminiApiKey, source, plainText);

        for (const item of extracted) {
          const itemUrl = isSafePublicHttpUrl(item.source_url) ? item.source_url : source.url;
          const normalizedTitle = item.title.trim().toLowerCase().replace(/\s+/g, ' ');
          const sourceHash = await sha256Hex(`${normalizedTitle}|${normalizeUrlForHash(itemUrl)}`);
          itemsDiscovered++;

          const isPastDeadline =
            Boolean(item.deadline_date) &&
            new Date(`${item.deadline_date}T23:59:59Z`).getTime() < Date.now();

          const canAutoPublish =
            Boolean(settings?.auto_publish_trusted) &&
            source.auto_publish &&
            !item.is_uncertain &&
            !item.is_expired &&
            !isPastDeadline;

          const verificationStatus =
            item.is_expired || isPastDeadline
              ? 'expired'
              : canAutoPublish
                ? 'verified'
                : 'pending_review';

          const itemCategory = item.category || source.default_category;
          const itemKind = item.kind || source.default_kind;
          const posterKey = resolvePosterKey(itemKind, itemCategory, item.title);

          const { error: upsertError } = await supabase.from('city_updates').upsert(
            {
              kind: itemKind,
              title: item.title,
              summary: item.summary,
              body: item.body || item.summary,
              category: itemCategory,
              organization: item.organization ?? source.name,
              location: item.location || 'Quetta, Balochistan',
              qualification: item.qualification,
              eligibility: item.eligibility,
              age_limit: item.age_limit ?? null,
              application_procedure: item.application_procedure ?? null,
              published_at: item.published_at,
              deadline: item.deadline,
              deadline_date: item.deadline_date,
              last_checked_at: new Date().toISOString(),
              source_name: source.name,
              source_url: itemUrl,
              source_hash: sourceHash,
              verification_status: verificationStatus,
              is_published: canAutoPublish,
              created_by_ai: true,
              image_key: posterKey,
            },
            { onConflict: 'source_hash', ignoreDuplicates: true },
          );

          if (!upsertError) {
            if (canAutoPublish) itemsPublished++;
            else itemsPendingReview++;
          }
        }

        await supabase
          .from('trusted_sources')
          .update({
            last_checked_at: new Date().toISOString(),
            last_status: 'ok',
            last_error: null,
          })
          .eq('id', source.id);
      } catch (sourceErr) {
        const msg = sourceErr instanceof Error ? sourceErr.message : String(sourceErr);
        errors.push({ source: source.name, error: msg });
        await supabase
          .from('trusted_sources')
          .update({
            last_checked_at: new Date().toISOString(),
            last_status: 'error',
            last_error: msg,
          })
          .eq('id', source.id);
      }
    }

    if (runLog?.id) {
      await supabase
        .from('ai_run_logs')
        .update({
          finished_at: new Date().toISOString(),
          status: errors.length > 0 ? 'partial_error' : 'success',
          sources_checked: sourcesChecked,
          items_discovered: itemsDiscovered,
          items_published: itemsPublished,
          items_pending_review: itemsPendingReview,
          items_expired: typeof expiredCount === 'number' ? expiredCount : 0,
          errors_summary: errors.length > 0 ? `${errors.length} source check error(s)` : null,
          details: errors,
        })
        .eq('id', runLog.id);
    }

    return new Response(
      JSON.stringify({
        status: errors.length > 0 ? 'partial_error' : 'success',
        sourcesChecked,
        itemsDiscovered,
        itemsPublished,
        itemsPendingReview,
        errors,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (runLog?.id) {
      await supabase
        .from('ai_run_logs')
        .update({
          finished_at: new Date().toISOString(),
          status: 'failed',
          errors_summary: message,
        })
        .eq('id', runLog.id);
    }
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
