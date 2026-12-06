import { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { STUDENT_CASES, FAQ_ITEMS, SITE_CONFIG } from '../data/academy';

interface ResultsAndFaqSectionProps {
  onOpenApply: (defaultTier?: string) => void;
}

export function ResultsAndFaqSection({ onOpenApply }: ResultsAndFaqSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Alumni Case Reports */}
      <section id="results" className="py-20 lg:py-28 border-b border-[#DCE4DE] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              05 — Alumni Desk Reports
            </div>
            <h2 className="mt-3 font-serif text-[36px] sm:text-[46px] leading-[1.08] text-[#062C1E]">
              Measured by execution discipline, not screenshots.
            </h2>
            <p className="mt-4 text-[15px] text-[#4A5D54] leading-relaxed">
              We highlight students who transitioned from erratic retail habits to structured,
              risk-controlled execution across personal and proprietary accounts.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border border-[#DCE4DE] rounded-[4px] divide-y lg:divide-y-0 lg:divide-x divide-[#DCE4DE] bg-[#FAFBF9]">
            {STUDENT_CASES.map((item) => (
              <article key={item.id} className="p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-[#4A5D54] pb-4 border-b border-[#DCE4DE]">
                    <span className="text-[#0D6B48] font-semibold">{item.cohort}</span>
                    <span>{item.focus}</span>
                  </div>

                  <blockquote className="mt-6 text-[15px] leading-[1.75] text-[#1D2D26]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="mt-8 pt-5 border-t border-[#DCE4DE] space-y-4">
                  <div className="bg-white border border-[#DCE4DE] rounded-[3px] px-4 py-3">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#4A5D54]">
                      {item.outcomeLabel}
                    </div>
                    <div className="mt-1 font-mono text-[13px] font-semibold text-[#062C1E]">
                      {item.outcomeValue}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[14px] font-semibold text-[#062C1E]">{item.name}</div>
                      <div className="text-[12px] text-[#4A5D54]">{item.role}</div>
                    </div>
                    <span className="text-[11px] font-mono text-[#4A5D54]">{item.location}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional FAQ */}
      <section id="faq" className="py-20 lg:py-28 border-b border-[#DCE4DE] bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
                06 — Admissions & Clarity
              </div>
              <h2 className="font-serif text-[36px] sm:text-[44px] leading-[1.08] text-[#062C1E]">
                Common questions before joining the desk.
              </h2>
              <p className="text-[15px] text-[#4A5D54] leading-relaxed">
                Have a specific question about cohort dates, regional payment options, or
                whether your experience level fits the Executive Track?
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenApply('cohort')}
                  className="inline-flex items-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[13px] font-medium px-5 py-3 rounded-[3px] transition-colors cursor-pointer"
                >
                  Speak with Admissions
                  <ArrowUpRight className="w-4 h-4 text-emerald-300" />
                </button>
                <div className="mt-3 text-[12px] font-mono text-[#4A5D54]">
                  Direct desk: {SITE_CONFIG.email}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 border-t border-[#DCE4DE] divide-y divide-[#DCE4DE]">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <span className="text-[16px] font-semibold text-[#062C1E] group-hover:text-[#0D6B48] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#062C1E] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-8 text-[14.5px] leading-[1.75] text-[#3F5249]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
