import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowUpRight } from 'lucide-react';
import { METHODOLOGY_PILLARS } from '../data/academy';

export function MethodologySection() {
  const [activeId, setActiveId] = useState<string>(METHODOLOGY_PILLARS[0].id);
  const active =
    METHODOLOGY_PILLARS.find((p) => p.id === activeId) ?? METHODOLOGY_PILLARS[0];

  return (
    <section id="methodology" className="py-20 lg:py-28 border-b border-[#DCE4DE] bg-[#FAFBF9]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
            01 — The Hezii P Framework
          </div>
          <h2 className="mt-3 font-serif text-[36px] sm:text-[46px] leading-[1.08] text-[#062C1E]">
            Built on market mechanics, not lagging retail indicators.
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#4A5D54]">
            Most traders fail because they learn fragmented chart patterns without understanding
            liquidity, macroeconomic context, or position sizing. Our four-pillar architecture
            unifies analysis and execution into one disciplined system.
          </p>
        </div>

        {/* 12-Column Architectural Dossier Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#DCE4DE] bg-white rounded-[4px] overflow-hidden">
          {/* Left Pillar Selector Column */}
          <div className="lg:col-span-5 divide-y divide-[#DCE4DE] border-b lg:border-b-0 lg:border-r border-[#DCE4DE]">
            {METHODOLOGY_PILLARS.map((pillar) => {
              const isSelected = pillar.id === active.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={`w-full text-left px-6 py-6 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#062C1E] text-white'
                      : 'bg-white hover:bg-[#F5F8F6] text-[#0B1712]'
                  }`}
                >
                  <div>
                    <div
                      className={`text-[11px] font-mono tracking-[0.15em] uppercase ${
                        isSelected ? 'text-emerald-300' : 'text-[#0D6B48]'
                      }`}
                    >
                      {pillar.code}
                    </div>
                    <div className="mt-1.5 text-[16px] font-semibold leading-snug">
                      {pillar.title}
                    </div>
                    <div
                      className={`mt-1 text-[13px] ${
                        isSelected ? 'text-white/70' : 'text-[#4A5D54]'
                      }`}
                    >
                      {pillar.subtitle}
                    </div>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 mt-1 shrink-0 transition-transform ${
                      isSelected ? 'text-emerald-300 translate-x-0.5 -translate-y-0.5' : 'text-[#8DA196]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Active Pillar Dossier */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#FAFBF9]">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#0D6B48] bg-[#EDF5F0] px-3 py-1 rounded-[2px]">
                {active.code}
              </div>

              <h3 className="mt-5 font-serif text-[30px] sm:text-[36px] leading-[1.12] text-[#062C1E]">
                {active.title}
              </h3>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.75] text-[#3F5249]">
                {active.description}
              </p>

              <div className="mt-8 pt-6 border-t border-[#DCE4DE]">
                <div className="text-[11px] font-mono uppercase tracking-[0.15em] text-[#4A5D54] mb-4">
                  Core Operational Competencies
                </div>
                <ul className="space-y-3.5">
                  {active.principles.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 h-5 w-5 rounded-[2px] bg-[#062C1E] text-emerald-300 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[14px] sm:text-[15px] text-[#0B1712] leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Desk Benchmark Bar */}
            <div className="mt-10 pt-5 border-t border-[#DCE4DE] flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#4A5D54]">
                  {active.metricLabel}
                </div>
                <div className="mt-1 font-mono text-[14px] font-semibold text-[#062C1E]">
                  {active.metricValue}
                </div>
              </div>
              <Link
                to="/courses"
                className="text-[13px] font-medium text-[#062C1E] hover:text-[#0D6B48] underline underline-offset-4"
              >
                See how this maps to the syllabus →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
