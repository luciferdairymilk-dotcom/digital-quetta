import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LanguageProvider } from './contexts/LanguageContext';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const BusinessesPage = lazy(() =>
  import('./pages/BusinessesPage').then((m) => ({ default: m.BusinessesPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const DisclaimerPage = lazy(() =>
  import('./pages/DisclaimerPage').then((m) => ({ default: m.DisclaimerPage })),
);
const EducationPage = lazy(() =>
  import('./pages/EducationPage').then((m) => ({ default: m.EducationPage })),
);
const EmergencyPage = lazy(() =>
  import('./pages/EmergencyPage').then((m) => ({ default: m.EmergencyPage })),
);
const ExplorePage = lazy(() =>
  import('./pages/ExplorePage').then((m) => ({ default: m.ExplorePage })),
);
const FounderPage = lazy(() =>
  import('./pages/FounderPage').then((m) => ({ default: m.FounderPage })),
);
const GetAppPage = lazy(() => import('./pages/GetAppPage').then((m) => ({ default: m.GetAppPage })));
const JobsPage = lazy(() => import('./pages/JobsPage').then((m) => ({ default: m.JobsPage })));
const NewsPage = lazy(() => import('./pages/NewsPage').then((m) => ({ default: m.NewsPage })));
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })),
);
const ScholarshipsPage = lazy(() =>
  import('./pages/ScholarshipsPage').then((m) => ({ default: m.ScholarshipsPage })),
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })),
);
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageLoadingFallback() {
  return (
    <section className="section">
      <div className="container">
        <div className="card" style={{ padding: 28 }}>
          <div className="skeleton-line" style={{ width: '32%', height: 14, marginBottom: 14 }} />
          <div className="skeleton-line" style={{ width: '68%', height: 24, marginBottom: 12 }} />
          <div className="skeleton-line" style={{ width: '92%', height: 14, marginBottom: 8 }} />
          <div className="skeleton-line" style={{ width: '76%', height: 14 }} />
        </div>
      </div>
    </section>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <Suspense fallback={<PageLoadingFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/emergency" element={<EmergencyPage />} />
              <Route path="/education" element={<EducationPage />} />
              <Route path="/scholarships" element={<ScholarshipsPage />} />
              <Route path="/jobs" element={<JobsPage />} />
              <Route path="/businesses" element={<BusinessesPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/founder/harsh-sanam" element={<FounderPage />} />
              <Route path="/founder/harsh-sanam/" element={<FounderPage />} />
              <Route path="/founder" element={<Navigate to="/founder/harsh-sanam/" replace />} />
              <Route path="/get-app" element={<GetAppPage />} />
              <Route path="/privacy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/disclaimer" element={<DisclaimerPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
