import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Search, RotateCcw } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CURRICULUM_LEVELS } from '../data/academy';
import { useCourseProgress } from '../hooks/useCourseProgress';

interface CoursesPageProps {
  onOpenApply: (defaultTier?: string) => void;
}

const TOTAL_LESSONS = CURRICULUM_LEVELS.reduce(
  (sum, level) => sum + level.lessonCount,
  0,
);

export function CoursesPage({ onOpenApply }: CoursesPageProps) {
  const [query, setQuery] = useState('');
  const [selectedLevelId, setSelectedLevelId] = useState<string>('all');
  const { completedLessons, toggleLesson, resetProgress } = useCourseProgress();

  const completionPct = Math.round((completedLessons.length / TOTAL_LESSONS) * 100);

  const filteredLevels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CURRICULUM_LEVELS.filter(
      (lvl) => selectedLevelId === 'all' || lvl.id === selectedLevelId,
    )
      .map((lvl) => {
        if (!q) return lvl;
        const modules = lvl.modules
          .map((mod) => {
            const modMatches =
              mod.name.toLowerCase().includes(q) ||
              mod.code.toLowerCase().includes(q);
            const lessons = modMatches
              ? mod.lessons
              : mod.lessons.filter(
                  (lesson) =>
                    lesson.title.toLowerCase().includes(q) ||
                    String(lesson.number) === q,
                );
            return { ...mod, lessons };
          })
          .filter((mod) => mod.lessons.length > 0);
        return { ...lvl, modules };
      })
      .filter((lvl) => lvl.modules.length > 0);
  }, [query, selectedLevelId]);

  return (
    <>
      <PageHeader
        eyebrow="Academy Course Portal · 3 Levels · 10 Modules · 43 Lessons"
        title="Structured Forex Trading Curriculum"
        description="Browse every level, module, and lesson in the Hezii P Forex Academy syllabus. Open any level track for a focused study view or check off lessons to track your progress."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Courses' }]}
        aside={
          <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-5 min-w-[260px]">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[#4A5D54]">
              <span>Your Progress</span>
              <span className="text-[#0D6B48] font-semibold">{completionPct}%</span>
            </div>
            <div className="mt-2 h-2 w-full bg-[#EDF2EE] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0D6B48] transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[12px] text-[#4A5D54]">
              <span className="font-mono">
                {completedLessons.length} / {TOTAL_LESSONS} lessons completed
              </span>
              {completedLessons.length > 0 && (
                <button
                  type="button"
                  onClick={resetProgress}
                  className="inline-flex items-center gap-1 text-[11px] text-[#4A5D54] hover:text-[#062C1E] cursor-pointer"
                  title="Reset lesson progress"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>
          </div>
        }
      />

      {/* Level Track Cards */}
      <section className="py-12 border-b border-[#DCE4DE] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CURRICULUM_LEVELS.map((level) => {
              const levelLessonNumbers = level.modules.flatMap((m) =>
                m.lessons.map((l) => l.number),
              );
              const doneCount = levelLessonNumbers.filter((n) =>
                completedLessons.includes(n),
              ).length;
              const pct = Math.round((doneCount / level.lessonCount) * 100);

              return (
                <Link
                  key={level.id}
                  to={`/courses/${level.id}`}
                  className="group bg-[#FAFBF9] hover:bg-white border border-[#DCE4DE] hover:border-[#062C1E] rounded-[4px] p-6 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#0D6B48] font-semibold">
                        {level.code} · {level.moduleRange}
                      </span>
                      <span className="text-[11px] font-mono text-[#4A5D54]">
                        {level.lessonCount} Lessons
                      </span>
                    </div>
                    <h2 className="mt-2 font-serif text-[24px] text-[#062C1E] group-hover:text-[#0D6B48] transition-colors">
                      {level.title}
                    </h2>
                    <p className="mt-2 text-[13.5px] text-[#4A5D54] leading-relaxed">
                      {level.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#DCE4DE]">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#4A5D54] mb-1.5">
                      <span>
                        {doneCount}/{level.lessonCount} completed
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#E5ECE7] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0D6B48] transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#062C1E]">
                      <span>Open Level Track</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0D6B48] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Search & Complete Curriculum Index */}
      <section className="py-14 lg:py-20 bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#DCE4DE]">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#6A7D73] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search lessons, modules, or lesson number..."
                aria-label="Search course syllabus"
                className="w-full bg-white border border-[#DCE4DE] rounded-[3px] pl-10 pr-4 py-2.5 text-[13.5px] text-[#0B1712] placeholder:text-[#6A7D73] focus:outline-none focus:border-[#062C1E]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedLevelId('all')}
                className={`px-3.5 py-2 rounded-[3px] text-[12px] font-mono uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                  selectedLevelId === 'all'
                    ? 'bg-[#062C1E] text-white border-[#062C1E]'
                    : 'bg-white text-[#2F4239] border-[#DCE4DE] hover:border-[#062C1E]'
                }`}
              >
                All Levels (43)
              </button>
              {CURRICULUM_LEVELS.map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setSelectedLevelId(lvl.id)}
                  className={`px-3.5 py-2 rounded-[3px] text-[12px] font-mono uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                    selectedLevelId === lvl.id
                      ? 'bg-[#062C1E] text-white border-[#062C1E]'
                      : 'bg-white text-[#2F4239] border-[#DCE4DE] hover:border-[#062C1E]'
                  }`}
                >
                  {lvl.code} ({lvl.lessonCount})
                </button>
              ))}
            </div>
          </div>

          {/* Filtered Levels & Modules */}
          {filteredLevels.length === 0 ? (
            <div className="mt-10 bg-white border border-[#DCE4DE] rounded-[4px] p-10 text-center">
              <p className="text-[15px] text-[#4A5D54]">
                No lessons matched <strong className="text-[#062C1E]">"{query}"</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedLevelId('all');
                }}
                className="mt-4 text-[13px] font-medium text-[#0D6B48] underline underline-offset-4 cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="mt-10 space-y-12">
              {filteredLevels.map((level) => (
                <div key={level.id}>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#0D6B48] font-semibold">
                        {level.code} · {level.moduleRange} · {level.lessonRange}
                      </div>
                      <h3 className="mt-1.5 font-serif text-[30px] text-[#062C1E] leading-tight">
                        {level.title}
                      </h3>
                    </div>
                    <Link
                      to={`/courses/${level.id}`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#062C1E] hover:text-[#0D6B48]"
                    >
                      Open dedicated level page
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div
                    className={`grid grid-cols-1 gap-6 ${
                      level.modules.length === 4 || level.modules.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-3'
                    }`}
                  >
                    {level.modules.map((mod) => (
                      <div
                        key={mod.code}
                        className="bg-white border border-[#DCE4DE] rounded-[4px] p-6"
                      >
                        <div className="flex items-center justify-between border-b border-[#EDF2EE] pb-3 mb-4">
                          <span className="font-mono text-[12px] font-semibold text-[#0D6B48] uppercase">
                            {mod.code}
                          </span>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#4A5D54]">
                            {mod.lessons.length}{' '}
                            {mod.lessons.length === 1 ? 'Capstone' : 'Lessons'}
                          </span>
                        </div>
                        <h4 className="text-[16px] font-semibold text-[#062C1E] leading-snug">
                          {mod.name}
                        </h4>
                        <ol className="mt-4 space-y-2">
                          {mod.lessons.map((lesson) => {
                            const isDone = completedLessons.includes(lesson.number);
                            return (
                              <li key={lesson.number}>
                                <button
                                  type="button"
                                  onClick={() => toggleLesson(lesson.number)}
                                  className={`w-full text-left flex items-start gap-2.5 p-2 -mx-2 rounded-[3px] transition-colors cursor-pointer ${
                                    isDone
                                      ? 'bg-[#EDF5F0]/70 text-[#062C1E]'
                                      : 'hover:bg-[#FAFBF9] text-[#4A5D54]'
                                  }`}
                                >
                                  <span
                                    className={`font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded-[2px] shrink-0 mt-0.5 ${
                                      isDone
                                        ? 'bg-[#062C1E] text-emerald-300'
                                        : 'bg-[#EDF5F0] text-[#0D6B48]'
                                    }`}
                                  >
                                    {String(lesson.number).padStart(2, '0')}
                                  </span>
                                  <span
                                    className={`flex-1 text-[13px] leading-relaxed ${
                                      isDone ? 'line-through opacity-75' : ''
                                    }`}
                                  >
                                    {lesson.title}
                                  </span>
                                  <CheckCircle2
                                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                                      isDone ? 'text-[#0D6B48]' : 'text-[#DCE4DE]'
                                    }`}
                                  />
                                </button>
                              </li>
                            );
                          })}
                        </ol>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom Enrollment Strip */}
          <div className="mt-14 bg-[#062C1E] text-white rounded-[4px] p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-emerald-300">
                Full Academy Access
              </div>
              <h3 className="mt-2 font-serif text-[28px] sm:text-[32px] leading-tight">
                Unlock all 3 levels, 10 modules, and live London/NY mentorship.
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenApply('foundations')}
                className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-[#062C1E] font-medium text-[13.5px] px-5 py-3 rounded-[3px] transition-colors cursor-pointer"
              >
                Enroll in Curriculum
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/mentorship"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-white/50 text-white font-medium text-[13.5px] px-5 py-3 rounded-[3px] transition-colors"
              >
                Compare Tiers
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
