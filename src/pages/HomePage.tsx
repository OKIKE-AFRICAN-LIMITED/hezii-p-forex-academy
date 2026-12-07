import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { CURRICULUM_LEVELS } from '../data/academy';

interface HomePageProps {
  onOpenApply: (defaultTier?: string) => void;
}

const HIGHLIGHTS = [
  {
    title: 'Mentorship',
    summary: 'Weekly live sessions, 1-on-1 coaching, graded journals, and certificates.',
    to: '/mentorship',
  },
  {
    title: 'VIP Signals',
    summary: 'Exact Entry, Stop Loss, Take Profit, and risk-managed FX & Gold setups.',
    to: '/signals',
  },
  {
    title: 'Campus Tour',
    summary: 'University workshops, scholarships, and free QR-coded student passes.',
    to: '/campus-tour',
  },
  {
    title: 'Risk Calculator',
    summary: 'Exact lot size and pip-value calibration before every position.',
    to: '/risk-desk',
  },
];

export function HomePage({ onOpenApply }: HomePageProps) {
  return (
    <>
      <HeroSection onOpenApply={onOpenApply} />

      {/* Section 1: Clean White 3-Level Courses Overview */}
      <section className="bg-white py-20 lg:py-28 border-b border-[#E5E7EB]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.08] text-[#111315]">
                Structured Forex Courses
              </h2>
              <p className="mt-2 text-[15.5px] text-[#4B5563]">
                3 levels · 10 modules · 43 step-by-step lessons.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111315] hover:text-[#059669] transition-colors"
            >
              View full syllabus
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CURRICULUM_LEVELS.map((level) => (
              <Link
                key={level.id}
                to={`/courses/${level.id}`}
                className="group bg-[#FAFAFA] hover:bg-white border border-[#E5E7EB] hover:border-[#111315] rounded-[10px] p-7 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between text-[12px] font-mono text-[#059669]">
                    <span>{level.code}</span>
                    <span className="text-[#6B7280]">{level.lessonCount} lessons</span>
                  </div>
                  <h3 className="mt-3 font-serif text-[25px] text-[#111315] leading-snug">
                    {level.title.replace(' Courses', '')}
                  </h3>
                  <p className="mt-2.5 text-[14px] text-[#4B5563] leading-relaxed">
                    {level.overview}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-[13.5px]">
                  <span className="font-mono font-semibold text-[#111315]">{level.price}</span>
                  <span className="inline-flex items-center gap-1 text-[#059669] font-medium">
                    Explore
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Minimal Open Platform Highlights + Simple Numbers */}
      <section className="bg-[#FAFAFA] py-20 lg:py-24">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {HIGHLIGHTS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group space-y-2.5 block"
              >
                <div className="inline-flex items-center gap-1.5 text-[17px] font-semibold text-[#111315] group-hover:text-[#059669] transition-colors">
                  <span>{item.title}</span>
                  <ArrowRight className="w-4 h-4 opacity-50 group-hover:translate-x-1 group-hover:opacity-100 transition-all" />
                </div>
                <p className="text-[14px] text-[#4B5563] leading-relaxed">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>

          <div className="pt-14 border-t border-[#E5E7EB] grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="font-serif text-[42px] leading-none text-[#111315]">2022</div>
              <div className="mt-1.5 text-[13.5px] text-[#6B7280]">Year founded</div>
            </div>
            <div>
              <div className="font-serif text-[42px] leading-none text-[#111315]">2,570+</div>
              <div className="mt-1.5 text-[13.5px] text-[#6B7280]">Students & campus reach</div>
            </div>
            <div>
              <div className="font-serif text-[42px] leading-none text-[#111315]">43</div>
              <div className="mt-1.5 text-[13.5px] text-[#6B7280]">Structured lessons</div>
            </div>
            <div>
              <div className="font-serif text-[42px] leading-none text-[#111315]">35+</div>
              <div className="mt-1.5 text-[13.5px] text-[#6B7280]">Scholarships awarded</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
