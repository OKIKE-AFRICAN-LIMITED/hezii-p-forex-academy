import { useState } from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { CURRICULUM_PHASES } from '../data/academy';

interface CurriculumSectionProps {
  onOpenApply: (defaultTier?: string) => void;
}

export function CurriculumSection({ onOpenApply }: CurriculumSectionProps) {
  const [activePhaseIdx, setActivePhaseIdx] = useState(0);
  const currentPhase = CURRICULUM_PHASES[activePhaseIdx];

  return (
    <section id="curriculum" className="py-20 lg:py-28 border-b border-[#DCE4DE] bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              02 — Academy Syllabus
            </div>
            <h2 className="mt-3 font-serif text-[36px] sm:text-[46px] leading-[1.08] text-[#062C1E]">
              A 12-week progression from market literacy to live execution.
            </h2>
          </div>
          <p className="text-[14px] sm:text-[15px] text-[#4A5D54] max-w-md leading-relaxed">
            Every phase builds sequentially. Students complete practical chart audits and
            risk drills before advancing to live session execution.
          </p>
        </div>

        {/* Phase Navigation Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#DCE4DE] rounded-t-[4px] overflow-hidden divide-x divide-y lg:divide-y-0 divide-[#DCE4DE]">
          {CURRICULUM_PHASES.map((phase, idx) => {
            const isActive = idx === activePhaseIdx;
            return (
              <button
                key={phase.phase}
                type="button"
                onClick={() => setActivePhaseIdx(idx)}
                className={`text-left px-5 py-4 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#062C1E] text-white'
                    : 'bg-[#FAFBF9] hover:bg-[#F1F5F2] text-[#0B1712]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-mono uppercase tracking-[0.14em] ${
                      isActive ? 'text-emerald-300' : 'text-[#0D6B48]'
                    }`}
                  >
                    {phase.phase}
                  </span>
                  <span
                    className={`text-[10px] font-mono ${
                      isActive ? 'text-white/65' : 'text-[#4A5D54]'
                    }`}
                  >
                    {phase.duration}
                  </span>
                </div>
                <div className="mt-1.5 text-[14px] font-semibold leading-snug line-clamp-1">
                  {phase.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Detail Panel */}
        <div className="border-x border-b border-[#DCE4DE] rounded-b-[4px] bg-[#FAFBF9] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#DCE4DE]">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.14em]">
                <span className="px-2.5 py-0.5 bg-[#062C1E] text-emerald-300 rounded-[2px]">
                  {currentPhase.phase}
                </span>
                <span className="text-[#4A5D54]">{currentPhase.duration}</span>
                <span className="text-[#DCE4DE]">•</span>
                <span className="text-[#0D6B48] font-semibold">{currentPhase.level} Track</span>
              </div>
              <h3 className="mt-3 font-serif text-[28px] sm:text-[34px] leading-tight text-[#062C1E]">
                {currentPhase.title}
              </h3>
              <p className="mt-2.5 text-[15px] text-[#3F5249] leading-relaxed">
                {currentPhase.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenApply('foundations')}
              className="shrink-0 inline-flex items-center justify-center gap-2 bg-white hover:bg-[#062C1E] text-[#062C1E] hover:text-white border border-[#062C1E] px-5 py-3 rounded-[3px] text-[13px] font-medium transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              Request Full Prospectus
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 3-Column Modules Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {currentPhase.modules.map((mod) => (
              <div
                key={mod.code}
                className="bg-white border border-[#DCE4DE] rounded-[3px] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#EDF2EE] pb-3 mb-4">
                    <span className="font-mono text-[12px] font-semibold text-[#0D6B48]">
                      {mod.code}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#4A5D54]">
                      Core Module
                    </span>
                  </div>
                  <h4 className="text-[16px] font-semibold text-[#062C1E] leading-snug">
                    {mod.name}
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {mod.topics.map((topic) => (
                      <li
                        key={topic}
                        className="text-[13px] text-[#4A5D54] leading-relaxed flex items-start gap-2"
                      >
                        <span className="mt-2 h-1 w-1 rounded-full bg-[#0D6B48] shrink-0" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
