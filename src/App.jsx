import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import { PRIVACY_DATA, TERMS_DATA } from './data/legal';
import { AboutUsPage } from './pages/AboutUsPage';
import { BlogsPage } from './pages/BlogsPage';
import { CareersPage } from './pages/CareersPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { CulturePage } from './pages/CulturePage';
import { GetUpdatesPage } from './pages/GetUpdatesPage';
import { HomePage } from './pages/HomePage';
import { InsightDetailPage } from './pages/InsightDetailPage';
import { LegalPage } from './pages/LegalPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { TeamMemberPage } from './pages/TeamMemberPage';
import { ThankYouPage } from './pages/ThankYouPage';

export default function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:serviceName" element={<ServiceDetailPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/updates" element={<GetUpdatesPage />} />
          <Route path="/insight-overview/:id" element={<InsightDetailPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/positions" element={<Navigate to="/careers" replace />} />
          <Route path="/culture" element={<CulturePage />} />
          <Route path="/gallery" element={<Navigate to="/culture" replace />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/team/:id" element={<TeamMemberPage />} />
          <Route path="/contact-us" element={<ContactUsPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="/term-conditions" element={<LegalPage data={TERMS_DATA} />} />
          <Route path="/privacy-policy" element={<LegalPage data={PRIVACY_DATA} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
