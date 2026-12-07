import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PlatformProvider } from './context/PlatformContext';
import { MarketSessionBar } from './components/MarketSessionBar';
import { Navbar } from './components/Navbar';
import { FooterSection } from './components/FooterSection';
import { ApplicationModal } from './components/ApplicationModal';
import { PaymentModal } from './components/PaymentModal';
import { FloatingSupportWidgets } from './components/FloatingSupportWidgets';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseLevelPage } from './pages/CourseLevelPage';
import { MethodologyPage } from './pages/MethodologyPage';
import { RiskDeskPage } from './pages/RiskDeskPage';
import { MentorshipPage } from './pages/MentorshipPage';
import { SignalsPage } from './pages/SignalsPage';
import { EventsPage } from './pages/EventsPage';
import { CampusTourPage } from './pages/CampusTourPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { AuthPage } from './pages/AuthPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { CertificateVerifyPage } from './pages/CertificateVerifyPage';
import { ResultsPage } from './pages/ResultsPage';
import { LegalPage } from './pages/LegalPage';

export function App() {
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string>('cohort');

  const handleOpenApply = (tier = 'cohort') => {
    setSelectedTier(tier);
    setApplyModalOpen(true);
  };

  return (
    <PlatformProvider>
      <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#0B1712]">
        <ScrollToTop />
        <MarketSessionBar />
        <Navbar onOpenApply={handleOpenApply} />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenApply={handleOpenApply} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/courses" element={<CoursesPage onOpenApply={handleOpenApply} />} />
            <Route
              path="/courses/:levelId"
              element={<CourseLevelPage onOpenApply={handleOpenApply} />}
            />
            <Route path="/methodology" element={<MethodologyPage />} />
            <Route path="/risk-desk" element={<RiskDeskPage />} />
            <Route
              path="/mentorship"
              element={<MentorshipPage onOpenApply={handleOpenApply} />}
            />
            <Route path="/signals" element={<SignalsPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/campus-tour" element={<CampusTourPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/dashboard" element={<StudentDashboardPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/verify-certificate" element={<CertificateVerifyPage />} />
            <Route path="/results" element={<ResultsPage onOpenApply={handleOpenApply} />} />
            <Route path="/privacy" element={<LegalPage type="privacy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <FooterSection onOpenApply={handleOpenApply} />

        <ApplicationModal
          open={applyModalOpen}
          defaultTier={selectedTier}
          onClose={() => setApplyModalOpen(false)}
        />
        <PaymentModal />
        <FloatingSupportWidgets />
      </div>
    </PlatformProvider>
  );
}

export default App;
