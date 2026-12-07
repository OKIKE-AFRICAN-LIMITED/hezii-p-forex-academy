import { useState } from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { CURRICULUM_LEVELS } from '../data/academy';

interface CurriculumSectionProps {
  onOpenApply: (defaultTier?: string) => void;
}

export function CurriculumSection({ onOpenApply }: CurriculumSectionProps) {
  const [activeLevelIdx, setActiveLevelIdx] = useState(0);
  const currentLevel = CURRICULUM_LEVELS[activeLevelIdx];

  return (
    <section id="curriculum" className="py-20 lg:py-28 border-b border-[#DCE4DE] bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              02 — Academy Syllabus · 3 Levels · 10 Modules · 43 Lessons
            </div>
            <h2 className="mt-3 font-serif text-[36px] sm:text-[46px] leading-[1.08] text-[#062C1E]">
              A structured progression from beginner literacy to funded mastery.
            </h2>
          </div>
          <p className="text-[14px] sm:text-[15px] text-[#4A5D54] max-w-md leading-relaxed">
            Every level builds sequentially across 10 core modules and 43 lessons—culminating
            in a complete, personalized trading plan and strategy.
          </p>
        </div>

        {/* Level Navigation Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 border border-[#DCE4DE] rounded-t-[4px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#DCE4DE]">
          {CURRICULUM_LEVELS.map((level, idx) => {
            const isActive = idx === activeLevelIdx;
            return (
              <button
                key={level.id}
                type="button"
                onClick={() => setActiveLevelIdx(idx)}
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
                    {level.code} · {level.moduleRange}
                  </span>
                  <span
                    className={`text-[10px] font-mono ${
                      isActive ? 'text-white/70' : 'text-[#4A5D54]'
                    }`}
                  >
                    {level.lessonCount} Lessons
                  </span>
                </div>
                <div className="mt-1.5 text-[15px] font-semibold leading-snug">
                  {level.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Level Detail Panel */}
        <div className="border-x border-b border-[#DCE4DE] rounded-b-[4px] bg-[#FAFBF9] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#DCE4DE]">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.14em]">
                <span className="px-2.5 py-0.5 bg-[#062C1E] text-emerald-300 rounded-[2px]">
                  {currentLevel.code}
                </span>
                <span className="text-[#4A5D54]">{currentLevel.moduleRange}</span>
                <span className="text-[#DCE4DE]">•</span>
                <span className="text-[#0D6B48] font-semibold">
                  {currentLevel.lessonRange} ({currentLevel.lessonCount} Lessons)
                </span>
              </div>
              <h3 className="mt-3 font-serif text-[28px] sm:text-[34px] leading-tight text-[#062C1E]">
                {currentLevel.title}
              </h3>
              <p className="mt-2.5 text-[15px] text-[#3F5249] leading-relaxed">
                {currentLevel.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenApply('foundations')}
              className="shrink-0 inline-flex items-center justify-center gap-2 bg-white hover:bg-[#062C1E] text-[#062C1E] hover:text-white border border-[#062C1E] px-5 py-3 rounded-[3px] text-[13px] font-medium transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              Enroll in This Track
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Modules Grid */}
          <div
            className={`mt-8 grid grid-cols-1 gap-6 ${
              currentLevel.modules.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'
            }`}
          >
            {currentLevel.modules.map((mod) => (
              <div
                key={mod.code}
                className="bg-white border border-[#DCE4DE] rounded-[3px] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#EDF2EE] pb-3 mb-4">
                    <span className="font-mono text-[12px] font-semibold text-[#0D6B48] uppercase">
                      {mod.code}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#4A5D54]">
                      {mod.lessons.length} {mod.lessons.length === 1 ? 'Capstone' : 'Lessons'}
                    </span>
                  </div>
                  <h4 className="text-[16px] font-semibold text-[#062C1E] leading-snug">
                    {mod.name}
                  </h4>
                  <ol className="mt-4 space-y-2.5">
                    {mod.lessons.map((lesson) => (
                      <li
                        key={lesson.number}
                        className="text-[13px] text-[#4A5D54] leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="font-mono text-[11px] font-semibold text-[#0D6B48] bg-[#EDF5F0] px-1.5 py-0.5 rounded-[2px] shrink-0 mt-0.5">
                          {String(lesson.number).padStart(2, '0')}
                        </span>
                        <span>{lesson.title}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
