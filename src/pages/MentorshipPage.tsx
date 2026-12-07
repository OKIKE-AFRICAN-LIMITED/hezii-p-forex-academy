import { PageHeader } from '../components/PageHeader';
import { MentorshipSection } from '../components/MentorshipSection';

interface MentorshipPageProps {
  onOpenApply: (defaultTier?: string) => void;
}

export function MentorshipPage({ onOpenApply }: MentorshipPageProps) {
  return (
    <>
      <PageHeader
        eyebrow="Enrollment & Admissions"
        title="Mentorship & Academy Tiers"
        description="Select the training structure that fits your schedule and trading goals—from self-paced access to all 43 lessons, to live London/NY cohort execution and Private Desk 1-on-1 coaching."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Mentorship' }]}
      />
      <MentorshipSection onOpenApply={onOpenApply} />
    </>
  );
}
