import { Check, ArrowUpRight } from 'lucide-react';
import { MENTORSHIP_TIERS } from '../data/academy';

interface MentorshipSectionProps {
  onOpenApply: (defaultTier?: string) => void;
}

export function MentorshipSection({ onOpenApply }: MentorshipSectionProps) {
  return (
    <section id="mentorship" className="py-20 lg:py-28 border-b border-[#DCE4DE] bg-[#FAFBF9]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              04 — Enrollment & Mentorship
            </div>
            <h2 className="mt-3 font-serif text-[36px] sm:text-[46px] leading-[1.08] text-[#062C1E]">
              Transparent tuition. Capped cohorts for real accountability.
            </h2>
          </div>
          <p className="text-[14px] sm:text-[15px] text-[#4A5D54] max-w-md leading-relaxed">
            Choose the structure that matches your current stage. Cohort seats are intentionally
            capped so every student’s trade journal receives direct review.
          </p>
        </div>

        {/* 3-Tier Architectural Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {MENTORSHIP_TIERS.map((tier) => {
            const isHighlighted = Boolean(tier.highlight);
            return (
              <div
                key={tier.id}
                className={`rounded-[4px] border flex flex-col justify-between p-7 sm:p-8 transition-shadow ${
                  isHighlighted
                    ? 'bg-[#062C1E] text-white border-[#062C1E] shadow-[0_24px_54px_-24px_rgba(6,44,30,0.45)]'
                    : 'bg-white text-[#0B1712] border-[#DCE4DE]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-5 border-b border-current/12">
                    <span
                      className={`text-[11px] font-mono uppercase tracking-[0.15em] font-semibold ${
                        isHighlighted ? 'text-emerald-300' : 'text-[#0D6B48]'
                      }`}
                    >
                      {tier.code}
                    </span>
                    <span
                      className={`text-[11px] font-mono ${
                        isHighlighted ? 'text-white/65' : 'text-[#4A5D54]'
                      }`}
                    >
                      {tier.audience}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-[30px] leading-tight">
                    {tier.name}
                  </h3>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-mono text-[36px] font-semibold tracking-tight leading-none">
                      {tier.price}
                    </span>
                    <span
                      className={`text-[12px] font-mono ${
                        isHighlighted ? 'text-white/60' : 'text-[#4A5D54]'
                      }`}
                    >
                      USD
                    </span>
                  </div>
                  <div
                    className={`mt-1.5 text-[12px] font-mono ${
                      isHighlighted ? 'text-emerald-300/90' : 'text-[#4A5D54]'
                    }`}
                  >
                    {tier.cadence}
                  </div>

                  <p
                    className={`mt-5 text-[14px] leading-relaxed ${
                      isHighlighted ? 'text-white/80' : 'text-[#3F5249]'
                    }`}
                  >
                    {tier.description}
                  </p>

                  <ul className="mt-7 pt-6 border-t border-current/12 space-y-3">
                    {tier.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[13.5px] leading-snug">
                        <span
                          className={`mt-0.5 h-4 w-4 rounded-[2px] flex items-center justify-center shrink-0 ${
                            isHighlighted
                              ? 'bg-emerald-400/20 text-emerald-300'
                              : 'bg-[#EDF5F0] text-[#0D6B48]'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                        <span className={isHighlighted ? 'text-white/90' : 'text-[#0B1712]'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-current/12">
                  <button
                    type="button"
                    onClick={() => onOpenApply(tier.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-[3px] text-[13.5px] font-medium transition-colors cursor-pointer ${
                      isHighlighted
                        ? 'bg-white text-[#062C1E] hover:bg-emerald-50'
                        : 'bg-[#062C1E] text-white hover:bg-[#0B3D2A]'
                    }`}
                  >
                    {tier.ctaLabel}
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
