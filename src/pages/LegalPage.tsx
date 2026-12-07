import { PageHeader } from '../components/PageHeader';
import { SITE_CONFIG } from '../data/academy';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  return (
    <>
      <PageHeader
        eyebrow="Institutional Governance"
        title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        description={
          isPrivacy
            ? `How ${SITE_CONFIG.brandName} collects, protects, and uses student, event, and payment data across our digital ecosystem.`
            : `Terms governing enrollment, digital course access, signals subscriptions, events, and risk disclosure at ${SITE_CONFIG.brandName}.`
        }
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: isPrivacy ? 'Privacy Policy' : 'Terms & Conditions' },
        ]}
      />

      <section className="py-16 bg-[#FAFBF9]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 bg-white border border-[#DCE4DE] rounded-[6px] p-7 sm:p-10 space-y-6 text-[14.5px] leading-[1.8] text-[#3F5249]">
          {isPrivacy ? (
            <>
              <div>
                <h2 className="font-serif text-[24px] text-[#062C1E]">
                  1. Information We Collect
                </h2>
                <p className="mt-2">
                  When you register for courses, mentorship cohorts, events, or campus tours, we
                  collect your name, email address, phone/WhatsApp number, and payment references to
                  deliver educational services, issue verified certificates, and generate QR event
                  tickets.
                </p>
              </div>
              <div>
                <h2 className="font-serif text-[24px] text-[#062C1E]">
                  2. Payment Security & Data Protection
                </h2>
                <p className="mt-2">
                  Card, crypto, and international payments are processed through secure gateways.
                  We never store raw debit card numbers or private wallet keys on our servers.
                </p>
              </div>
              <div>
                <h2 className="font-serif text-[24px] text-[#062C1E]">3. Contact & Data Requests</h2>
                <p className="mt-2">
                  For privacy inquiries or account deletion requests, email{' '}
                  <strong>{SITE_CONFIG.email}</strong> or call <strong>{SITE_CONFIG.phone}</strong>.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="font-serif text-[24px] text-[#062C1E]">
                  1. Educational Purpose & Risk Disclosure
                </h2>
                <p className="mt-2">
                  All courses, live trading sessions, signals, calculators, and articles provided by{' '}
                  {SITE_CONFIG.brandName} are strictly for educational and informational purposes.
                  Trading leveraged foreign exchange and commodities carries high risk of capital
                  loss.
                </p>
              </div>
              <div>
                <h2 className="font-serif text-[24px] text-[#062C1E]">
                  2. Account Usage & Intellectual Property
                </h2>
                <p className="mt-2">
                  Course videos, PDFs, trading journals, and signal alerts are licensed strictly to
                  the enrolled student and may not be redistributed, resold, or shared publicly.
                </p>
              </div>
              <div>
                <h2 className="font-serif text-[24px] text-[#062C1E]">
                  3. Events, Refunds & Code of Conduct
                </h2>
                <p className="mt-2">
                  Enrolled students and event attendees are expected to maintain respectful,
                  professional conduct inside our Telegram, Discord, and physical venues.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
