import {
  Calendar,
  UserCheck,
  BookOpenCheck,
  ShieldCheck,
  Award,
  Layers,
  ArrowRight,
  Check,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { MENTORSHIP_TIERS } from '../data/academy';
import { usePlatform } from '../context/PlatformContext';

interface MentorshipPageProps {
  onOpenApply: (defaultTier?: string) => void;
}

const MENTORSHIP_PILLARS = [
  {
    icon: Layers,
    title: 'What Students Receive',
    description:
      'Complete access to our 43-lesson syllabus, institutional playbook PDFs, lot-sizing tools, live desk watchlists, and private alumni community.',
  },
  {
    icon: Calendar,
    title: 'Weekly Live Sessions',
    description:
      '3× weekly live London & New York execution sessions plus Sunday macro briefings covering DXY, EUR/USD, GBP/USD, and Spot Gold.',
  },
  {
    icon: UserCheck,
    title: 'One-on-One Coaching',
    description:
      'Private desk 1-on-1 chart reviews, bespoke strategy alignment around your daily schedule, and direct mentor feedback on your execution.',
  },
  {
    icon: BookOpenCheck,
    title: 'Structured Trading Journal',
    description:
      'Every student uses our institutional equity & MAE/MFE journal template so mentors can diagnose leaks and sharpen your edge.',
  },
  {
    icon: ShieldCheck,
    title: 'Accountability & Audits',
    description:
      'Weekly graded trade audits, hard drawdown rules, and cohort peer accountability designed to eliminate FOMO and revenge trading.',
  },
  {
    icon: Award,
    title: 'Verified Certificates',
    description:
      'Graduates who complete their Module 10 Trading Plan earn a QR-verifiable Hezii_P Forex Academy Certificate recognized in our registry.',
  },
];

export function MentorshipPage({ onOpenApply }: MentorshipPageProps) {
  const { openCheckout } = usePlatform();

  return (
    <>
      <PageHeader
        variant="editorial-split"
        chapterCode="03"
        eyebrow="Mentorship & Live Desk Coaching"
        title="Practical Mentorship Built for Real Consistency"
        description="Courses teach you the rules—mentorship builds the operator. Train directly alongside Hezii_P instructors through weekly sessions, 1-on-1 coaching, journal audits, and verified certification."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Mentorship' }]}
        actions={
          <>
            <button
              type="button"
              onClick={() => onOpenApply('cohort')}
              className="inline-flex items-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[13.5px] font-medium px-5 py-3 rounded-[3px] transition-colors cursor-pointer"
            >
              Apply for Executive Cohort
              <ArrowRight className="w-4 h-4 text-emerald-300" />
            </button>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 bg-[#FAFBF9] hover:bg-[#EDF5F0] text-[#062C1E] border border-[#062C1E] text-[13.5px] font-medium px-5 py-3 rounded-[3px] transition-colors"
            >
              Inspect Full Curriculum
            </Link>
          </>
        }
        aside={
          <Link
            to="/verify-certificate"
            className="inline-flex items-center gap-2 bg-white hover:bg-[#062C1E] text-[#062C1E] hover:text-white border border-[#062C1E] text-[13px] font-medium px-5 py-3 rounded-[3px] transition-colors"
          >
            <Award className="w-4 h-4" />
            Verify a Certificate
          </Link>
        }
      />

      {/* 6 Core Mentorship Pillars */}
      <section className="py-16 lg:py-20 border-b border-[#DCE4DE] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              Inside The Program
            </div>
            <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] leading-[1.08] text-[#062C1E]">
              Everything designed to turn knowledge into disciplined execution.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MENTORSHIP_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-6 space-y-3"
                >
                  <div className="h-10 w-10 rounded-[3px] bg-[#062C1E] text-emerald-300 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#062C1E]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#4A5D54] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mentorship Pricing Tiers with Direct Checkout */}
      <section className="py-16 lg:py-24 bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              Enrollment Tiers
            </div>
            <h2 className="mt-2 font-serif text-[34px] sm:text-[44px] leading-[1.08] text-[#062C1E]">
              Choose your mentorship track.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {MENTORSHIP_TIERS.map((tier) => {
              const numericPrice = Number(tier.price.replace(/[^0-9.]/g, '')) || 249;
              return (
                <div
                  key={tier.id}
                  className={`rounded-[4px] border p-7 flex flex-col justify-between ${
                    tier.highlight
                      ? 'bg-[#062C1E] text-white border-[#062C1E] shadow-xl'
                      : 'bg-white text-[#0B1712] border-[#DCE4DE]'
                  }`}
                >
                  <div>
                    <div
                      className={`text-[11px] font-mono uppercase tracking-[0.16em] ${
                        tier.highlight ? 'text-emerald-300' : 'text-[#0D6B48]'
                      }`}
                    >
                      {tier.code}
                    </div>
                    <h3 className="mt-2 font-serif text-[28px] leading-tight">
                      {tier.name}
                    </h3>
                    <div
                      className={`text-[12.5px] mt-1 ${
                        tier.highlight ? 'text-white/70' : 'text-[#4A5D54]'
                      }`}
                    >
                      {tier.audience}
                    </div>

                    <div className="mt-6 pb-6 border-b border-current/15">
                      <div className="font-serif text-[42px] leading-none">{tier.price}</div>
                      <div
                        className={`mt-1.5 text-[12px] font-mono ${
                          tier.highlight ? 'text-white/65' : 'text-[#4A5D54]'
                        }`}
                      >
                        {tier.cadence}
                      </div>
                    </div>

                    <p
                      className={`mt-5 text-[14px] leading-relaxed ${
                        tier.highlight ? 'text-white/80' : 'text-[#3F5249]'
                      }`}
                    >
                      {tier.description}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {tier.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-[13.5px]">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              tier.highlight ? 'text-emerald-300' : 'text-[#0D6B48]'
                            }`}
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 space-y-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        openCheckout({
                          title: tier.name,
                          category: 'Mentorship',
                          amountUsd: numericPrice,
                        })
                      }
                      className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[3px] text-[13.5px] font-semibold transition-colors cursor-pointer ${
                        tier.highlight
                          ? 'bg-emerald-400 hover:bg-emerald-300 text-[#041D14]'
                          : 'bg-[#062C1E] hover:bg-[#0B3D2A] text-white'
                      }`}
                    >
                      Pay & Enroll Instantly
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenApply(tier.id)}
                      className={`w-full py-2.5 px-4 rounded-[3px] text-[12.5px] font-medium border transition-colors cursor-pointer ${
                        tier.highlight
                          ? 'border-white/25 hover:border-white/50 text-white'
                          : 'border-[#DCE4DE] hover:border-[#062C1E] text-[#062C1E]'
                      }`}
                    >
                      {tier.ctaLabel} (Application)
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
