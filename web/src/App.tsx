import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { BusinessesPage } from './pages/BusinessesPage';
import { ContactPage } from './pages/ContactPage';
import { EducationPage } from './pages/EducationPage';
import { EmergencyPage } from './pages/EmergencyPage';
import { ExplorePage } from './pages/ExplorePage';
import { FounderPage } from './pages/FounderPage';
import { GetAppPage } from './pages/GetAppPage';
import { HomePage } from './pages/HomePage';
import { JobsPage } from './pages/JobsPage';
import { NewsPage } from './pages/NewsPage';
import { ScholarshipsPage } from './pages/ScholarshipsPage';
import { ServicesPage } from './pages/ServicesPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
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
          <Route path="/founder" element={<FounderPage />} />
          <Route path="/get-app" element={<GetAppPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
