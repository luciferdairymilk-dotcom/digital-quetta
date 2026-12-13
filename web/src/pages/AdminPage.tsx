import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  Check,
  Database,
  ExternalLink,
  LogOut,
  Plus,
  RefreshCw,
  Shield,
  Trash2,
  X,
} from 'lucide-react';
import { VerificationBadge } from '../components/VerificationBadge';
import { usePageMeta } from '../hooks/usePageMeta';
import { getSupabaseClient, getSupabaseConfig, SUPABASE_TABLES } from '../services/supabaseClient';
import {
  AiRunLog,
  AutomationSettings,
  TrustedSource,
  UpdateKind,
  VerificationStatus,
} from '../types/city';

interface RawCityUpdateRow {
  id: string;
  kind: UpdateKind;
  title: string;
  summary: string;
  body: string;
  category: string;
  organization: string | null;
  location: string;
  qualification: string | null;
  eligibility: string | null;
  published_at: string | null;
  deadline: string | null;
  deadline_date: string | null;
  last_checked_at: string;
  source_name: string;
  source_url: string;
  verification_status: VerificationStatus;
  is_featured: boolean;
  is_trending: boolean;
  is_published: boolean;
  created_by_ai: boolean;
}

type AdminTab = 'updates' | 'sources' | 'automation';

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function AdminPage() {
  usePageMeta(
    'Admin & AI Automation Console — Digital Quetta',
    'Manage shared Android + Web city updates, pending AI review items, trusted sources, and automated Gemini schedules.',
  );

  const supabaseCfg = getSupabaseConfig();
  const supabase = getSupabaseClient();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('updates');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [updates, setUpdates] = useState<RawCityUpdateRow[]>([]);
  const [sources, setSources] = useState<TrustedSource[]>([]);
  const [settings, setSettings] = useState<AutomationSettings | null>(null);
  const [logs, setLogs] = useState<AiRunLog[]>([]);

  // Update Editor form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [kind, setKind] = useState<UpdateKind>('news');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('Civic Updates');
  const [organization, setOrganization] = useState('');
  const [location, setLocation] = useState('Quetta, Balochistan');
  const [qualification, setQualification] = useState('');
  const [eligibility, setEligibility] = useState('');
  const [deadline, setDeadline] = useState('');
  const [deadlineDate, setDeadlineDate] = useState('');
  const [sourceName, setSourceName] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isTrending, setIsTrending] = useState(false);
  const [isPublished, setIsPublished] = useState(true);

  // Trusted source creator
  const [srcName, setSrcName] = useState('');
  const [srcUrl, setSrcUrl] = useState('');
  const [srcType, setSrcType] = useState<'rss' | 'html' | 'portal'>('rss');
  const [srcKind, setSrcKind] = useState<UpdateKind>('news');
  const [srcCategory, setSrcCategory] = useState('Civic Updates');
  const [srcAutoPublish, setSrcAutoPublish] = useState(true);

  const loadAdminData = useCallback(async () => {
    if (!supabase) return;
    setBusy(true);
    const [updRes, srcRes, setRes, logRes] = await Promise.all([
      supabase.from(SUPABASE_TABLES.CITY_UPDATES).select('*').order('created_at', { ascending: false }),
      supabase.from(SUPABASE_TABLES.TRUSTED_SOURCES).select('*').order('name'),
      supabase.from(SUPABASE_TABLES.AUTOMATION_SETTINGS).select('*').eq('id', 1).maybeSingle(),
      supabase.from(SUPABASE_TABLES.AI_RUN_LOGS).select('*').order('started_at', { ascending: false }).limit(20),
    ]);

    if (updRes.data) setUpdates(updRes.data as RawCityUpdateRow[]);
    if (srcRes.data) setSources(srcRes.data as TrustedSource[]);
    if (setRes.data) setSettings(setRes.data as AutomationSettings);
    if (logRes.data) setLogs(logRes.data as AiRunLog[]);
    setBusy(false);
  }, [supabase]);

  const checkSession = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase.auth.getUser();
    const user = data.user;
    if (!user) {
      setUserId(null);
      setUserEmail(null);
      setIsAdmin(false);
      return;
    }

    setUserId(user.id);
    setUserEmail(user.email ?? null);

    const { data: profile } = await supabase
      .from(SUPABASE_TABLES.PROFILES)
      .select('role')
      .eq('id', user.id)
      .maybeSingle();

    const adminFlag = profile?.role === 'admin';
    setIsAdmin(adminFlag);
    if (adminFlag) {
      void loadAdminData();
    }
  }, [supabase, loadAdminData]);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError(null);
    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setAuthLoading(false);
    if (error) {
      setAuthError(error.message);
      return;
    }
    await checkSession();
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUserId(null);
    setUserEmail(null);
    setIsAdmin(false);
  };

  const resetUpdateForm = () => {
    setEditingId(null);
    setKind('news');
    setTitle('');
    setSummary('');
    setBody('');
    setCategory('Civic Updates');
    setOrganization('');
    setLocation('Quetta, Balochistan');
    setQualification('');
    setEligibility('');
    setDeadline('');
    setDeadlineDate('');
    setSourceName('');
    setSourceUrl('');
    setIsFeatured(false);
    setIsTrending(false);
    setIsPublished(true);
  };

  const populateEdit = (row: RawCityUpdateRow) => {
    setEditingId(row.id);
    setKind(row.kind);
    setTitle(row.title);
    setSummary(row.summary);
    setBody(row.body);
    setCategory(row.category);
    setOrganization(row.organization ?? '');
    setLocation(row.location);
    setQualification(row.qualification ?? '');
    setEligibility(row.eligibility ?? '');
    setDeadline(row.deadline ?? '');
    setDeadlineDate(row.deadline_date ?? '');
    setSourceName(row.source_name);
    setSourceUrl(row.source_url);
    setIsFeatured(row.is_featured);
    setIsTrending(row.is_trending);
    setIsPublished(row.is_published);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveUpdate = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setStatusMessage(null);
    const cleanTitle = title.trim();
    const cleanUrl = sourceUrl.trim();
    if (!cleanTitle || !cleanUrl) {
      setStatusMessage('Title and original source URL are required.');
      return;
    }

    const sourceHash = await sha256Hex(`${kind}|${cleanTitle.toLowerCase()}|${cleanUrl.toLowerCase()}`);
    const payload = {
      kind,
      title: cleanTitle,
      summary: summary.trim(),
      body: body.trim() || summary.trim(),
      category: category.trim() || 'General',
      organization: organization.trim() || null,
      location: location.trim() || 'Quetta, Balochistan',
      qualification: qualification.trim() || null,
      eligibility: eligibility.trim() || null,
      deadline: deadline.trim() || null,
      deadline_date: deadlineDate.trim() || null,
      source_name: sourceName.trim() || 'Official Source',
      source_url: cleanUrl,
      source_hash: sourceHash,
      verification_status: 'verified' as VerificationStatus,
      is_featured: isFeatured,
      is_trending: isTrending,
      is_published: isPublished,
      created_by_ai: false,
      last_checked_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const { error } = editingId
      ? await supabase.from(SUPABASE_TABLES.CITY_UPDATES).update(payload).eq('id', editingId)
      : await supabase.from(SUPABASE_TABLES.CITY_UPDATES).insert(payload);

    if (error) {
      setStatusMessage(`Save failed: ${error.message}`);
      return;
    }

    setStatusMessage(
      editingId
        ? 'Updated successfully. Changes will reflect automatically across Android and Web.'
        : 'Published successfully. Syncing to Android and Web.',
    );
    resetUpdateForm();
    void loadAdminData();
  };

  const handleModeration = async (id: string, approve: boolean) => {
    if (!supabase) return;
    const { error } = await supabase
      .from(SUPABASE_TABLES.CITY_UPDATES)
      .update({
        verification_status: approve ? 'verified' : 'rejected',
        is_published: approve,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id);
    setStatusMessage(error ? error.message : approve ? 'Item approved & published.' : 'Item rejected.');
    void loadAdminData();
  };

  const handleToggleFlags = async (
    id: string,
    field: 'is_featured' | 'is_trending' | 'is_published',
    value: boolean,
  ) => {
    if (!supabase) return;
    const { error } = await supabase
      .from(SUPABASE_TABLES.CITY_UPDATES)
      .update({ [field]: value, updated_at: new Date().toISOString() })
      .eq('id', id);
    if (error) setStatusMessage(error.message);
    void loadAdminData();
  };

  const handleDeleteUpdate = async (id: string) => {
    if (!supabase) return;
    const { error } = await supabase.from(SUPABASE_TABLES.CITY_UPDATES).delete().eq('id', id);
    setStatusMessage(error ? error.message : 'Update deleted across shared database.');
    void loadAdminData();
  };

  const handleAddSource = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    const { error } = await supabase.from(SUPABASE_TABLES.TRUSTED_SOURCES).insert({
      name: srcName.trim(),
      url: srcUrl.trim(),
      source_type: srcType,
      default_kind: srcKind,
      default_category: srcCategory.trim(),
      auto_publish: srcAutoPublish,
      enabled: true,
    });
    if (error) {
      setStatusMessage(`Source error: ${error.message}`);
      return;
    }
    setSrcName('');
    setSrcUrl('');
    setStatusMessage('Trusted source added.');
    void loadAdminData();
  };

  const handleToggleSource = async (id: string, field: 'enabled' | 'auto_publish', value: boolean) => {
    if (!supabase) return;
    await supabase.from(SUPABASE_TABLES.TRUSTED_SOURCES).update({ [field]: value }).eq('id', id);
    void loadAdminData();
  };

  const handleDeleteSource = async (id: string) => {
    if (!supabase) return;
    await supabase.from(SUPABASE_TABLES.TRUSTED_SOURCES).delete().eq('id', id);
    void loadAdminData();
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase || !settings) return;
    const { error } = await supabase
      .from(SUPABASE_TABLES.AUTOMATION_SETTINGS)
      .update({
        ai_enabled: settings.ai_enabled,
        check_frequency_minutes: settings.check_frequency_minutes,
        auto_publish_trusted: settings.auto_publish_trusted,
        updated_at: new Date().toISOString(),
      })
      .eq('id', 1);
    setStatusMessage(error ? error.message : 'AI automation settings updated.');
  };

  const handleRunCollectorNow = async () => {
    if (!supabase) return;
    setBusy(true);
    setStatusMessage('Invoking Supabase Edge Function `ai-collector`…');
    const { data, error } = await supabase.functions.invoke('ai-collector', {
      body: { triggeredBy: 'admin_console' },
    });
    setBusy(false);
    if (error) {
      setStatusMessage(`AI collector call failed: ${error.message}`);
    } else {
      setStatusMessage(`AI collector completed: ${JSON.stringify(data)}`);
      void loadAdminData();
    }
  };

  const pendingItems = updates.filter((u) => u.verification_status === 'pending_review');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, alignItems: 'center' }}>
            <div>
              <span className="section-eyebrow">Operations Console</span>
              <h1 className="section-title">Admin &amp; AI Automation Dashboard</h1>
              <p className="section-desc">
                Publish/edit shared Android &amp; Web updates, review AI-discovered items, manage trusted sources, and inspect Edge Function logs.
              </p>
            </div>
            {userId && (
              <button type="button" className="btn btn-outline" onClick={() => void handleLogout()}>
                <LogOut size={16} /> Sign Out ({userEmail})
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {!supabaseCfg.isConfigured ? (
            <div className="card" style={{ padding: 28 }}>
              <div className="banner banner-info" style={{ marginBottom: 18 }}>
                <Database size={20} style={{ flexShrink: 0 }} />
                <div>
                  <strong>Supabase Environment Variables Required</strong>
                  <p style={{ fontSize: '0.88rem', marginTop: 4 }}>
                    Admin authentication, database writes, and the server-side AI collector operate through your Supabase project. Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> (see <code>/supabase/README.md</code>) and run the SQL migrations in <code>/supabase/migrations/</code> to activate live cloud controls.
                  </p>
                </div>
              </div>
              <h2 style={{ fontSize: '1.2rem', marginBottom: 8 }}>Activation Checklist</h2>
              <ol style={{ paddingLeft: 20, color: 'var(--ink-secondary)', display: 'grid', gap: 8 }}>
                <li>Create a Supabase project and apply <code>supabase/migrations/202612130001_digital_quetta_schema.sql</code> and <code>202612130002_pg_cron_schedule.sql</code>.</li>
                <li>Seed real Quetta data via <code>supabase/seed.sql</code>.</li>
                <li>Deploy Edge Function <code>ai-collector</code> with server-side <code>GEMINI_API_KEY</code> and <code>CRON_SECRET</code> secrets.</li>
                <li>Sign up an account in Supabase Auth and set <code>role = &apos;admin&apos;</code> in <code>public.profiles</code>.</li>
                <li>Configure <code>VITE_SUPABASE_URL</code> &amp; <code>VITE_SUPABASE_ANON_KEY</code> in Cloudflare Pages / <code>web/.env.local</code>, and matching <code>SUPABASE_URL</code> &amp; <code>SUPABASE_ANON_KEY</code> in Android Secrets.</li>
              </ol>
            </div>
          ) : !userId ? (
            <div className="card" style={{ maxWidth: 480, marginInline: 'auto', width: '100%', padding: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <Shield size={22} color="var(--navy-deep)" />
                <h2 style={{ fontSize: '1.3rem' }}>Admin Sign In</h2>
              </div>
              <p className="card-text" style={{ marginBottom: 18 }}>
                Sign in with a Supabase Auth account that has <code>role = &apos;admin&apos;</code> in <code>public.profiles</code>.
              </p>
              {authError && (
                <div className="banner banner-urgent" style={{ marginBottom: 16 }}>
                  <AlertTriangle size={18} />
                  <span style={{ fontSize: '0.86rem' }}>{authError}</span>
                </div>
              )}
              <form onSubmit={(e) => void handleLogin(e)} style={{ display: 'grid', gap: 14 }}>
                <div>
                  <label htmlFor="admin-email" style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                    Email
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    required
                    className="search-input"
                    style={{ paddingLeft: 14 }}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@digitalquetta.pk"
                  />
                </div>
                <div>
                  <label htmlFor="admin-password" style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                    Password
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    required
                    className="search-input"
                    style={{ paddingLeft: 14 }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>
                <button type="submit" className="btn btn-primary" disabled={authLoading}>
                  {authLoading ? 'Signing in…' : 'Sign In to Admin Console'}
                </button>
              </form>
            </div>
          ) : !isAdmin ? (
            <div className="card" style={{ padding: 28 }}>
              <div className="banner banner-urgent">
                <AlertTriangle size={22} />
                <div>
                  <strong>Access Restricted</strong>
                  <p style={{ fontSize: '0.88rem', marginTop: 4 }}>
                    Signed in as <strong>{userEmail}</strong>, which currently has the <code>citizen</code> role. Row Level Security blocks non-admin writes. Promote your user in Supabase SQL: <code>update public.profiles set role = &apos;admin&apos; where email = &apos;{userEmail}&apos;;</code>
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              {statusMessage && (
                <div className="banner banner-info">
                  <span style={{ fontSize: '0.9rem' }}>{statusMessage}</span>
                </div>
              )}

              <div className="chips-row" style={{ marginTop: 0 }}>
                <button
                  type="button"
                  className={`chip ${activeTab === 'updates' ? 'active' : ''}`}
                  onClick={() => setActiveTab('updates')}
                >
                  Updates &amp; Review Queue ({pendingItems.length} Pending / {updates.length} Total)
                </button>
                <button
                  type="button"
                  className={`chip ${activeTab === 'sources' ? 'active' : ''}`}
                  onClick={() => setActiveTab('sources')}
                >
                  Trusted Sources ({sources.length})
                </button>
                <button
                  type="button"
                  className={`chip ${activeTab === 'automation' ? 'active' : ''}`}
                  onClick={() => setActiveTab('automation')}
                >
                  AI Automation &amp; Run Logs ({logs.length})
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => void loadAdminData()}
                  disabled={busy}
                  style={{ marginLeft: 'auto' }}
                >
                  <RefreshCw size={15} /> Refresh
                </button>
              </div>

              {activeTab === 'updates' && (
                <div style={{ display: 'grid', gap: 24 }}>
                  {pendingItems.length > 0 && (
                    <div className="card" style={{ padding: 24 }}>
                      <h2 style={{ fontSize: '1.25rem', marginBottom: 14 }}>
                        AI Pending Review Queue ({pendingItems.length})
                      </h2>
                      <div style={{ display: 'grid', gap: 12 }}>
                        {pendingItems.map((item) => (
                          <div
                            key={item.id}
                            style={{
                              padding: 16,
                              borderRadius: 14,
                              border: '1px solid var(--border-subtle)',
                              background: 'var(--mist-surface)',
                              display: 'grid',
                              gap: 10,
                            }}
                          >
                            <div className="card-meta-row">
                              <span className="badge badge-navy">{item.kind}</span>
                              <span className="badge badge-navy">{item.category}</span>
                              <VerificationBadge status={item.verification_status} />
                            </div>
                            <h3 style={{ fontSize: '1.05rem' }}>{item.title}</h3>
                            <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{item.summary}</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                              <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => void handleModeration(item.id, true)}
                              >
                                <Check size={15} /> Approve &amp; Publish
                              </button>
                              <button
                                type="button"
                                className="btn btn-crimson"
                                onClick={() => void handleModeration(item.id, false)}
                              >
                                <X size={15} /> Reject
                              </button>
                              <a href={item.source_url} target="_blank" rel="noreferrer" className="btn btn-outline">
                                <ExternalLink size={15} /> Inspect Source
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Create / Edit Update Form */}
                  <div className="card" style={{ padding: 24 }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: 14 }}>
                      {editingId ? 'Edit Published Update' : 'Publish New Update (Syncs to Android & Web)'}
                    </h2>
                    <form onSubmit={(e) => void handleSaveUpdate(e)} className="grid-2" style={{ gap: 14 }}>
                      <div>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: 4 }}>Type</label>
                        <select
                          className="search-input"
                          style={{ paddingLeft: 12 }}
                          value={kind}
                          onChange={(e) => setKind(e.target.value as UpdateKind)}
                        >
                          <option value="news">News</option>
                          <option value="job">Job</option>
                          <option value="education">Education</option>
                          <option value="scholarship">Scholarship</option>
                          <option value="announcement">Civic Announcement</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: 4 }}>Category</label>
                        <input
                          className="search-input"
                          style={{ paddingLeft: 12 }}
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          required
                        />
                      </div>
                      <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: 4 }}>Title</label>
                        <input
                          className="search-input"
                          style={{ paddingLeft: 12 }}
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          required
                        />
                      </div>
                      <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: 4 }}>Summary</label>
                        <textarea
                          className="search-input"
                          style={{ padding: 12, minHeight: 74 }}
                          value={summary}
                          onChange={(e) => setSummary(e.target.value)}
                          required
                        />
                      </div>
                      <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: 4 }}>Full Details</label>
                        <textarea
                          className="search-input"
                          style={{ padding: 12, minHeight: 96 }}
                          value={body}
                          onChange={(e) => setBody(e.target.value)}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: 4 }}>Organization</label>
                        <input
                          className="search-input"
                          style={{ paddingLeft: 12 }}
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: 4 }}>Location</label>
                        <input
                          className="search-input"
                          style={{ paddingLeft: 12 }}
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: 4 }}>Qualification / Eligibility</label>
                        <input
                          className="search-input"
                          style={{ paddingLeft: 12 }}
                          value={qualification}
                          onChange={(e) => setQualification(e.target.value)}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: 4 }}>Deadline Text / ISO Date (YYYY-MM-DD)</label>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <input
                            className="search-input"
                            style={{ paddingLeft: 12 }}
                            placeholder="e.g. Check portal"
                            value={deadline}
                            onChange={(e) => setDeadline(e.target.value)}
                          />
                          <input
                            type="date"
                            className="search-input"
                            style={{ paddingLeft: 12, maxWidth: 165 }}
                            value={deadlineDate}
                            onChange={(e) => setDeadlineDate(e.target.value)}
                          />
                        </div>
                      </div>
                      <div>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: 4 }}>Source Name</label>
                        <input
                          className="search-input"
                          style={{ paddingLeft: 12 }}
                          value={sourceName}
                          onChange={(e) => setSourceName(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: 4 }}>Source URL (https://…)</label>
                        <input
                          type="url"
                          className="search-input"
                          style={{ paddingLeft: 12 }}
                          value={sourceUrl}
                          onChange={(e) => setSourceUrl(e.target.value)}
                          required
                        />
                      </div>

                      <div style={{ gridColumn: '1 / -1', display: 'flex', flexWrap: 'wrap', gap: 18 }}>
                        <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                          <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />
                          Published immediately
                        </label>
                        <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                          <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} />
                          Featured
                        </label>
                        <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                          <input type="checkbox" checked={isTrending} onChange={(e) => setIsTrending(e.target.checked)} />
                          Trending
                        </label>
                      </div>

                      <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 10 }}>
                        <button type="submit" className="btn btn-primary">
                          <Plus size={16} /> {editingId ? 'Save Changes' : 'Publish to Android & Web'}
                        </button>
                        {editingId && (
                          <button type="button" className="btn btn-outline" onClick={resetUpdateForm}>
                            Cancel Edit
                          </button>
                        )}
                      </div>
                    </form>
                  </div>

                  {/* All Managed Updates */}
                  <div className="card" style={{ padding: 24 }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: 14 }}>All Updates ({updates.length})</h2>
                    <div style={{ display: 'grid', gap: 12 }}>
                      {updates.map((row) => (
                        <div
                          key={row.id}
                          style={{
                            padding: 14,
                            borderRadius: 14,
                            border: '1px solid var(--border-subtle)',
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: 'space-between',
                            gap: 12,
                            alignItems: 'center',
                          }}
                        >
                          <div style={{ maxWidth: 680 }}>
                            <div className="card-meta-row" style={{ marginBottom: 4 }}>
                              <span className="badge badge-navy">{row.kind}</span>
                              <span className="badge badge-navy">{row.category}</span>
                              <VerificationBadge status={row.verification_status} />
                              {row.created_by_ai && <span className="badge badge-planned">AI Collected</span>}
                              {row.is_trending && <span className="badge badge-trending">Trending</span>}
                              {!row.is_published && <span className="badge badge-sample">Draft / Hidden</span>}
                            </div>
                            <div style={{ fontWeight: 700 }}>{row.title}</div>
                            <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                              {row.source_name} · Checked {row.last_checked_at.slice(0, 10)}
                            </div>
                          </div>

                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            <button
                              type="button"
                              className="btn btn-outline"
                              onClick={() => void handleToggleFlags(row.id, 'is_published', !row.is_published)}
                            >
                              {row.is_published ? 'Unpublish' : 'Publish'}
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline"
                              onClick={() => void handleToggleFlags(row.id, 'is_trending', !row.is_trending)}
                            >
                              {row.is_trending ? 'Untrend' : 'Mark Trending'}
                            </button>
                            <button type="button" className="btn btn-outline" onClick={() => populateEdit(row)}>
                              Edit
                            </button>
                            <button
                              type="button"
                              className="icon-btn"
                              aria-label="Delete update"
                              onClick={() => void handleDeleteUpdate(row.id)}
                            >
                              <Trash2 size={16} color="var(--crimson)" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'sources' && (
                <div style={{ display: 'grid', gap: 24 }}>
                  <div className="card" style={{ padding: 24 }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: 14 }}>Add Trusted Source for AI Collector</h2>
                    <form onSubmit={(e) => void handleAddSource(e)} className="grid-2" style={{ gap: 14 }}>
                      <input
                        className="search-input"
                        style={{ paddingLeft: 12 }}
                        placeholder="Source name (e.g. BUITEMS Admissions)"
                        value={srcName}
                        onChange={(e) => setSrcName(e.target.value)}
                        required
                      />
                      <input
                        type="url"
                        className="search-input"
                        style={{ paddingLeft: 12 }}
                        placeholder="https://…"
                        value={srcUrl}
                        onChange={(e) => setSrcUrl(e.target.value)}
                        required
                      />
                      <select
                        className="search-input"
                        style={{ paddingLeft: 12 }}
                        value={srcType}
                        onChange={(e) => setSrcType(e.target.value as 'rss' | 'html' | 'portal')}
                      >
                        <option value="rss">RSS Feed</option>
                        <option value="portal">Official Portal</option>
                        <option value="html">HTML Page</option>
                      </select>
                      <select
                        className="search-input"
                        style={{ paddingLeft: 12 }}
                        value={srcKind}
                        onChange={(e) => setSrcKind(e.target.value as UpdateKind)}
                      >
                        <option value="news">News</option>
                        <option value="job">Jobs</option>
                        <option value="education">Education</option>
                        <option value="scholarship">Scholarships</option>
                        <option value="announcement">Civic Announcements</option>
                      </select>
                      <input
                        className="search-input"
                        style={{ paddingLeft: 12 }}
                        placeholder="Default category"
                        value={srcCategory}
                        onChange={(e) => setSrcCategory(e.target.value)}
                        required
                      />
                      <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                        <input
                          type="checkbox"
                          checked={srcAutoPublish}
                          onChange={(e) => setSrcAutoPublish(e.target.checked)}
                        />
                        Auto-publish verified items from this source
                      </label>
                      <div style={{ gridColumn: '1 / -1' }}>
                        <button type="submit" className="btn btn-primary">
                          <Plus size={16} /> Add Trusted Source
                        </button>
                      </div>
                    </form>
                  </div>

                  <div className="card" style={{ padding: 24 }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: 14 }}>Configured Trusted Sources ({sources.length})</h2>
                    <div style={{ display: 'grid', gap: 12 }}>
                      {sources.map((src) => (
                        <div
                          key={src.id}
                          style={{
                            padding: 14,
                            borderRadius: 14,
                            border: '1px solid var(--border-subtle)',
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: 'space-between',
                            gap: 12,
                            alignItems: 'center',
                          }}
                        >
                          <div>
                            <div className="card-meta-row" style={{ marginBottom: 4 }}>
                              <span className="badge badge-navy">{src.default_kind}</span>
                              <span className="badge badge-navy">{src.source_type}</span>
                              {src.last_status && <span className="badge badge-verified">{src.last_status}</span>}
                            </div>
                            <div style={{ fontWeight: 700 }}>{src.name}</div>
                            <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                              {src.url} · Last checked: {src.last_checked_at ? src.last_checked_at.slice(0, 16).replace('T', ' ') : 'Never'}
                            </div>
                            {src.last_error && (
                              <div style={{ fontSize: '0.8rem', color: 'var(--crimson)', marginTop: 4 }}>
                                Error: {src.last_error}
                              </div>
                            )}
                          </div>
                          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                            <button
                              type="button"
                              className="btn btn-outline"
                              onClick={() => void handleToggleSource(src.id, 'enabled', !src.enabled)}
                            >
                              {src.enabled ? 'Disable' : 'Enable'}
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline"
                              onClick={() => void handleToggleSource(src.id, 'auto_publish', !src.auto_publish)}
                            >
                              {src.auto_publish ? 'Auto-Publish: ON' : 'Review Only'}
                            </button>
                            <button
                              type="button"
                              className="icon-btn"
                              aria-label="Delete trusted source"
                              onClick={() => void handleDeleteSource(src.id)}
                            >
                              <Trash2 size={16} color="var(--crimson)" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'automation' && (
                <div style={{ display: 'grid', gap: 24 }}>
                  <div className="card" style={{ padding: 24 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Bot size={22} color="var(--navy-deep)" />
                        <h2 style={{ fontSize: '1.25rem' }}>AI Automation Schedule</h2>
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => void handleRunCollectorNow()}
                        disabled={busy}
                      >
                        <RefreshCw size={15} /> Run AI Collector Now
                      </button>
                    </div>
                    {settings && (
                      <form onSubmit={(e) => void handleSaveSettings(e)} style={{ display: 'grid', gap: 14, maxWidth: 520 }}>
                        <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                          <input
                            type="checkbox"
                            checked={settings.ai_enabled}
                            onChange={(e) => setSettings({ ...settings, ai_enabled: e.target.checked })}
                          />
                          Enable Automatic Server-Side AI Collection
                        </label>
                        <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                          <input
                            type="checkbox"
                            checked={settings.auto_publish_trusted}
                            onChange={(e) => setSettings({ ...settings, auto_publish_trusted: e.target.checked })}
                          />
                          Auto-publish trusted verified discoveries (non-trusted items wait in Review Queue)
                        </label>
                        <div>
                          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: 4 }}>
                            Minimum Interval (Minutes: 15–1440)
                          </label>
                          <input
                            type="number"
                            min={15}
                            max={1440}
                            className="search-input"
                            style={{ paddingLeft: 12 }}
                            value={settings.check_frequency_minutes}
                            onChange={(e) =>
                              setSettings({ ...settings, check_frequency_minutes: Number(e.target.value) || 60 })
                            }
                          />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ justifySelf: 'start' }}>
                          Save Automation Settings
                        </button>
                      </form>
                    )}
                  </div>

                  <div className="card" style={{ padding: 24 }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: 14 }}>Recent AI Run Logs</h2>
                    {logs.length === 0 ? (
                      <p className="card-text">No AI collector runs recorded yet.</p>
                    ) : (
                      <div style={{ display: 'grid', gap: 10 }}>
                        {logs.map((log) => (
                          <div
                            key={log.id}
                            style={{
                              padding: 14,
                              borderRadius: 12,
                              background: 'var(--mist-surface)',
                              border: '1px solid var(--border-subtle)',
                            }}
                          >
                            <div className="card-meta-row" style={{ marginBottom: 6 }}>
                              <span className={`badge ${log.status === 'success' ? 'badge-verified' : log.status === 'failed' ? 'badge-urgent' : 'badge-sample'}`}>
                                {log.status.toUpperCase()}
                              </span>
                              <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                                {log.started_at.slice(0, 19).replace('T', ' ')}
                              </span>
                            </div>
                            <div style={{ fontSize: '0.88rem' }}>
                              Sources: <strong>{log.sources_checked}</strong> · Discovered: <strong>{log.items_discovered}</strong> · Published: <strong>{log.items_published}</strong> · Pending Review: <strong>{log.items_pending_review}</strong> · Expired: <strong>{log.items_expired}</strong>
                            </div>
                            {log.errors_summary && (
                              <div style={{ fontSize: '0.82rem', color: 'var(--crimson)', marginTop: 4 }}>
                                {log.errors_summary}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
