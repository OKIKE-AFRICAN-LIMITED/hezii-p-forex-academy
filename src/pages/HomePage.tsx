import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Compass,
  GraduationCap,
  Award,
} from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { CURRICULUM_LEVELS } from '../data/academy';

interface HomePageProps {
  onOpenApply: (defaultTier?: string) => void;
}

const PLATFORM_SECTIONS = [
  {
    code: '01 / MENTORSHIP',
    title: 'Practical Mentorship & Live Desk',
    description:
      'Weekly live London & New York sessions, 1-on-1 coaching, graded trading journals, accountability, and QR-verified graduation certificates.',
    to: '/mentorship',
    cta: 'Explore Mentorship',
    icon: GraduationCap,
  },
  {
    code: '02 / SIGNALS DESK',
    title: 'Institutional FX & Gold Signals',
    description:
      'High-conviction trade setups with exact Entry, Stop Loss, multi-tier Take Profit, risk management notes, and transparent performance tracking.',
    to: '/signals',
    cta: 'View Signals Desk',
    icon: Compass,
  },
  {
    code: '03 / CAMPUS MOVEMENT',
    title: 'University Campus Tour',
    description:
      'Discover our nationwide university movement—past campus tours, upcoming universities, videos, student testimonials, sponsors, and free QR passes.',
    to: '/campus-tour',
    cta: 'Explore Campus Tour',
    icon: Award,
  },
  {
    code: '04 / TOOLS & PORTAL',
    title: 'Risk Calculator, Events & Portals',
    description:
      'Access our Quantitative Risk Desk, upcoming summits with live countdowns, Student Dashboard, Affiliate Program, and Certificate Verification.',
    to: '/risk-desk',
    cta: 'Open Risk Calculator',
    icon: Calculator,
  },
];

export function HomePage({ onOpenApply }: HomePageProps) {
  return (
    <>
      <HeroSection onOpenApply={onOpenApply} />

      {/* 3-Level Course Tracks Overview */}
      <section className="py-20 lg:py-24 border-b border-[#DCE4DE] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
                Academy Curriculum · 3 Levels · 10 Modules · 43 Lessons
              </div>
              <h2 className="mt-3 font-serif text-[34px] sm:text-[44px] leading-[1.08] text-[#062C1E]">
                Choose your course track and progress at institutional standards.
              </h2>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#062C1E] hover:text-[#0D6B48] border border-[#062C1E] hover:border-[#0D6B48] px-4 py-2.5 rounded-[3px] transition-colors self-start lg:self-auto"
            >
              <BookOpen className="w-4 h-4" />
              View All 43 Lessons
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CURRICULUM_LEVELS.map((level) => (
              <Link
                key={level.id}
                to={`/courses/${level.id}`}
                className="group bg-[#FAFBF9] hover:bg-white border border-[#DCE4DE] hover:border-[#062C1E] rounded-[4px] p-7 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#DCE4DE]">
                    <span className="px-2.5 py-0.5 bg-[#062C1E] text-emerald-300 text-[11px] font-mono uppercase tracking-[0.14em] rounded-[2px]">
                      {level.code}
                    </span>
                    <span className="text-[11px] font-mono text-[#4A5D54]">
                      {level.moduleRange} · {level.lessonCount} Lessons
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-[26px] leading-tight text-[#062C1E] group-hover:text-[#0D6B48] transition-colors">
                    {level.title}
                  </h3>
                  <p className="mt-3 text-[14px] text-[#4A5D54] leading-relaxed">
                    {level.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#EDF2EE] pt-4">
                    {level.modules.map((mod) => (
                      <li
                        key={mod.code}
                        className="text-[12.5px] text-[#2F4239] flex items-center justify-between gap-2"
                      >
                        <span className="truncate">
                          <span className="font-mono text-[#0D6B48] mr-1.5">
                            {mod.code}:
                          </span>
                          {mod.name}
                        </span>
                        <span className="text-[11px] font-mono text-[#6A7D73] shrink-0">
                          {mod.lessons.length}L
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-[#DCE4DE] flex items-center justify-between text-[13px] font-medium text-[#062C1E]">
                  <span>Open {level.code} Syllabus</span>
                  <ArrowRight className="w-4 h-4 text-[#0D6B48] group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Directory Grid */}
      <section className="py-20 lg:py-24 bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              Platform Architecture
            </div>
            <h2 className="mt-3 font-serif text-[34px] sm:text-[42px] leading-[1.08] text-[#062C1E]">
              Everything you need to train, calculate, and execute.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PLATFORM_SECTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group bg-white border border-[#DCE4DE] hover:border-[#062C1E] rounded-[4px] p-7 flex flex-col justify-between transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#0D6B48] font-semibold">
                        {item.code}
                      </span>
                      <span className="h-9 w-9 rounded-[3px] bg-[#EDF5F0] text-[#062C1E] flex items-center justify-center group-hover:bg-[#062C1E] group-hover:text-emerald-300 transition-colors">
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-[26px] text-[#062C1E] leading-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] text-[#4A5D54] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EDF2EE] inline-flex items-center gap-2 text-[13px] font-medium text-[#062C1E] group-hover:text-[#0D6B48]">
                    <span>{item.cta}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
