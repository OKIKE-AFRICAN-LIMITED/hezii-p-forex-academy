import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MethodologySection } from '../components/MethodologySection';

export function MethodologyPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Hezii P Framework"
        title="Institutional Methodology"
        description="Four interconnected pillars governing how Hezii P traders analyze market structure, read macroeconomic catalysts, size positions mathematically, and audit execution."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Methodology' }]}
        aside={
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[13px] font-medium px-5 py-3 rounded-[3px] transition-colors"
          >
            Explore 43-Lesson Syllabus
            <ArrowRight className="w-4 h-4 text-emerald-300" />
          </Link>
        }
      />
      <MethodologySection />
    </>
  );
}
