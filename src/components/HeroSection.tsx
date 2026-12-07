import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Layers, Activity } from 'lucide-react';
import { SITE_CONFIG } from '../data/academy';
import { InstitutionalChart } from './InstitutionalChart';

interface HeroSectionProps {
  onOpenApply: (defaultTier?: string) => void;
}

const KEY_METRICS = [
  {
    value: '3 Levels',
    label: 'Structured Syllabus',
    detail: '10 Modules · 43 Lessons',
  },
  {
    value: '≤ 1.0%',
    label: 'Risk-Per-Trade Rule',
    detail: 'Capital Preservation First',
  },
  {
    value: '3× Weekly',
    label: 'Live Trading Desk',
    detail: 'London & New York Sessions',
  },
  {
    value: 'FX & Gold',
    label: 'Core Markets',
    detail: 'EUR/USD · GBP/USD · XAU/USD',
  },
];

export function HeroSection({ onOpenApply }: HeroSectionProps) {
  return (
    <section className="relative bg-arch-grid border-b border-[#DCE4DE]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-7">
            {/* Cohort Status Tag */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-white border border-[#DCE4DE] rounded-[2px]">
              <span className="h-2 w-2 rounded-full bg-[#0D6B48]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#062C1E] font-semibold">
                {SITE_CONFIG.cohortLabel}
              </span>
            </div>

            <h1 className="font-serif text-[44px] sm:text-[56px] lg:text-[64px] leading-[1.03] tracking-[-0.015em] text-[#062C1E]">
              Institutional discipline for{' '}
              <span className="italic text-[#0D6B48]">independent</span> currency traders.
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#3F5249] max-w-[540px]">
              Hezii P Forex Academy trains serious market participants in multi-timeframe
              market structure, macroeconomic alignment, and quantitative risk management—replacing
              retail guesswork with a repeatable institutional trading playbook.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenApply('cohort')}
                className="inline-flex items-center justify-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[14px] font-medium px-6 py-3.5 rounded-[3px] transition-colors cursor-pointer"
              >
                Apply for Executive Cohort
                <ArrowRight className="w-4 h-4 text-emerald-300" />
              </button>
              <Link
                to="/risk-desk"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F2F5F1] text-[#062C1E] border border-[#C8D5CC] text-[14px] font-medium px-6 py-3.5 rounded-[3px] transition-colors"
              >
                Open Lot & Risk Calculator
              </Link>
            </div>

            {/* Quiet Institutional Standards Strip */}
            <div className="pt-4 border-t border-[#DCE4DE] grid grid-cols-1 sm:grid-cols-3 gap-4 text-[12px] text-[#4A5D54]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0D6B48] shrink-0" />
                <span>Risk-First Architecture</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#0D6B48] shrink-0" />
                <span>Pure Price & Macro</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#0D6B48] shrink-0" />
                <span>Live Audited Desk</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Trade Anatomy Column */}
          <div className="lg:col-span-6">
            <InstitutionalChart />
          </div>
        </div>
      </div>

      {/* Bottom Hairline Institutional Metrics Strip */}
      <div className="border-t border-[#DCE4DE] bg-white">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#DCE4DE]">
          {KEY_METRICS.map((m) => (
            <div key={m.label} className="px-5 sm:px-8 py-6">
              <div className="font-serif text-[30px] sm:text-[34px] leading-none text-[#062C1E]">
                {m.value}
              </div>
              <div className="mt-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0B1712]">
                {m.label}
              </div>
              <div className="mt-0.5 text-[12px] text-[#4A5D54]">{m.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
