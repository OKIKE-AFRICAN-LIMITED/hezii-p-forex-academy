import { useState } from 'react';
import { MarketSessionBar } from './components/MarketSessionBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MethodologySection } from './components/MethodologySection';
import { CurriculumSection } from './components/CurriculumSection';
import { RiskCalculatorSection } from './components/RiskCalculatorSection';
import { MentorshipSection } from './components/MentorshipSection';
import { ResultsAndFaqSection } from './components/ResultsAndFaqSection';
import { FooterSection } from './components/FooterSection';
import { ApplicationModal } from './components/ApplicationModal';

export function App() {
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string>('cohort');

  const handleOpenApply = (tier = 'cohort') => {
    setSelectedTier(tier);
    setApplyModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#0B1712]">
      <MarketSessionBar />
      <Navbar onOpenApply={handleOpenApply} />

      <main className="flex-1">
        <HeroSection onOpenApply={handleOpenApply} />
        <MethodologySection />
        <CurriculumSection onOpenApply={handleOpenApply} />
        <RiskCalculatorSection />
        <MentorshipSection onOpenApply={handleOpenApply} />
        <ResultsAndFaqSection onOpenApply={handleOpenApply} />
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
