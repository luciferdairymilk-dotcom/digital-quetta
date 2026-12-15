import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  Database,
  Hospital,
  School,
  Shield,
  Store,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { UsefulAppsSection } from '../components/UsefulAppsSection';
import { PLATFORM_ROADMAP } from '../data/sampleCityData';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../contexts/LanguageContext';
import { SUPABASE_TABLES, getSupabaseConfig } from '../services/supabaseClient';

export function ServicesPage() {
  const { t } = useLanguage();
  usePageMeta(
    'Quetta City Services Directory & Digital Platform Architecture | Digital Quetta',
    'Access all Quetta city services in one place: emergency hospitals, universities, scholarships, jobs, local businesses, and automated civic updates.',
    {
      path: '/services',
      keywords: [
        'Quetta city services',
        'Digital Quetta services',
        'Quetta online portal',
        'Balochistan digital services',
      ],
      ogImage: '/images/quetta-murdar.jpg',
      ogImageAlt: 'Digital Quetta city services platform overlooking Murdar mountain peaks',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'City Services', path: '/services' },
      ],
      jsonLd: [
        {
          '@type': 'Service',
          serviceType: 'Digital City Information & Civic Directory',
          name: 'Digital Quetta Citizen Services Hub',
          areaServed: {
            '@type': 'City',
            name: 'Quetta',
          },
        },
      ],
    },
  );

  const supabase = getSupabaseConfig();

  return (
    <>
      <PageHero
        eyebrow={t('svcHeroEyebrow')}
        title={t('svcHeroTitle')}
        description={t('svcHeroDesc')}
        imageUrl="/images/quetta-murdar.jpg"
      />

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          <UsefulAppsSection />

          <div className="grid-2">
            {[
              {
                title: 'Emergency & Healthcare',
                desc: 'Rescue 1122, Sandeman Civil Hospital, Bolan Medical Complex (BMCH), Trauma Center, and Balochistan Police.',
                to: '/emergency',
                icon: Hospital,
              },
              {
                title: 'Education Directory',
                desc: 'BUITEMS, University of Balochistan, SBKWU, BUMHS, and campus admissions updates.',
                to: '/education',
                icon: School,
              },
              {
                title: 'Scholarships & Financial Aid',
                desc: 'Balochistan Education Endowment Fund (BEEF), HEC grants, and university merit endowments.',
                to: '/scholarships',
                icon: Award,
              },
              {
                title: 'Jobs & Careers Portal',
                desc: 'BPSC provincial recruitment, ASF federal jobs, and verified career notices across Balochistan.',
                to: '/jobs',
                icon: Briefcase,
              },
              {
                title: 'Local Businesses Directory',
                desc: 'Quetta Serena Hotel, Lehri Sajji House, Usmania Restaurant, and local enterprises.',
                to: '/businesses',
                icon: Store,
              },
              {
                title: 'Admin & AI Automation Dashboard',
                desc: 'Authenticated moderation queue, trusted source management, and automated Gemini collector controls.',
                to: '/admin',
                icon: Shield,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} className="card card-interactive">
                  <div className="card-body">
                    <div
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: 12,
                        background: 'var(--ice-blue)',
                        color: 'var(--navy-deep)',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <Icon size={22} />
                    </div>
                    <h2 className="card-title">{item.title}</h2>
                    <p className="card-text">{item.desc}</p>
                    <div className="card-footer">
                      <span style={{ fontWeight: 600, color: 'var(--mountain-blue)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        Open Section <ArrowRight size={15} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="card" style={{ padding: 26 }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Available vs Configured vs Planned Features</h2>
            <div className="grid-2">
              {PLATFORM_ROADMAP.map((feat) => (
                <div
                  key={feat.id}
                  style={{
                    padding: 16,
                    borderRadius: 14,
                    background: 'var(--mist-surface)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="card-meta-row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                      {feat.category}
                    </span>
                    {feat.status === 'Available in v1.0' ? (
                      <span className="badge badge-verified">
                        <CheckCircle2 size={13} /> Available Now
                      </span>
                    ) : feat.status === 'Configured (Requires Supabase Env)' ? (
                      <span className="badge badge-latest">
                        <Database size={13} /> Configured (Needs Env)
                      </span>
                    ) : (
                      <span className="badge badge-planned">
                        <Clock size={13} /> Upcoming Planned
                      </span>
                    )}
                  </div>
                  <h3 style={{ fontSize: '1.02rem' }}>{feat.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginTop: 4 }}>{feat.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: 26 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <Database size={20} color="var(--navy-deep)" />
              <h2 style={{ fontSize: '1.25rem' }}>Shared Supabase Backend Status</h2>
            </div>
            <p className="card-text" style={{ marginBottom: 14 }}>
              Status:{' '}
              <strong>
                {supabase.isConfigured
                  ? 'Connected to Configured Supabase URL'
                  : 'Verified Local Baseline (Set VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY to connect)'}
              </strong>
              . Both Android and Web synchronize against these Row-Level-Security tables:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {Object.values(SUPABASE_TABLES).map((tbl) => (
                <span key={tbl} className="badge badge-navy">
                  public.{tbl}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
