import { PageHeader } from '../components/PageHeader';
import { ResultsAndFaqSection } from '../components/ResultsAndFaqSection';

interface ResultsPageProps {
  onOpenApply: (defaultTier?: string) => void;
}

export function ResultsPage({ onOpenApply }: ResultsPageProps) {
  return (
    <>
      <PageHeader
        eyebrow="Track Record & Admissions FAQ"
        title="Alumni Results & Frequently Asked Questions"
        description="Audited student milestones from Hezii P Forex Academy graduates alongside clear answers on curriculum structure, time commitment, and prop-firm preparation."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Results & FAQ' }]}
      />
      <ResultsAndFaqSection onOpenApply={onOpenApply} />
    </>
  );
}
