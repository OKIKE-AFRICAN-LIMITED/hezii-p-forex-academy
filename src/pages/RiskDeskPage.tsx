import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { RiskCalculatorSection } from '../components/RiskCalculatorSection';

export function RiskDeskPage() {
  return (
    <>
      <PageHeader
        variant="dark-desk"
        chapterCode="09"
        eyebrow="Quantitative Desk Tool"
        title="Lot Size & Risk Calculator"
        description="Calibrate exact position size, dollar risk, and pip value before entering any currency pair or Spot Gold trade—mirroring Module 02 and Module 06 of the curriculum."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Risk Desk' }]}
        aside={
          <Link
            to="/courses/intermediate"
            className="inline-flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-[#041D14] text-[13px] font-semibold px-5 py-3 rounded-[3px] transition-colors"
          >
            Module 06: Risk Management
            <ArrowRight className="w-4 h-4" />
          </Link>
        }
      />
      <RiskCalculatorSection />
    </>
  );
}
