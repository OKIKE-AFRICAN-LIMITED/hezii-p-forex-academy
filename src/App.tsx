import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { MarketSessionBar } from './components/MarketSessionBar';
import { Navbar } from './components/Navbar';
import { FooterSection } from './components/FooterSection';
import { ApplicationModal } from './components/ApplicationModal';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseLevelPage } from './pages/CourseLevelPage';
import { MethodologyPage } from './pages/MethodologyPage';
import { RiskDeskPage } from './pages/RiskDeskPage';
import { MentorshipPage } from './pages/MentorshipPage';
import { ResultsPage } from './pages/ResultsPage';

export function App() {
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string>('cohort');

  const handleOpenApply = (tier = 'cohort') => {
    setSelectedTier(tier);
    setApplyModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#0B1712]">
      <ScrollToTop />
      <MarketSessionBar />
      <Navbar onOpenApply={handleOpenApply} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenApply={handleOpenApply} />} />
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
          <Route path="/results" element={<ResultsPage onOpenApply={handleOpenApply} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <FooterSection onOpenApply={handleOpenApply} />

      <ApplicationModal
        open={applyModalOpen}
        defaultTier={selectedTier}
        onClose={() => setApplyModalOpen(false)}
      />
    </div>
  );
}

export default App;
