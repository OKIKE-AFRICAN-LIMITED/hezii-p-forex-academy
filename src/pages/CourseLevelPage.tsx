import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, BookOpen } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CURRICULUM_LEVELS } from '../data/academy';
import { useCourseProgress } from '../hooks/useCourseProgress';

interface CourseLevelPageProps {
  onOpenApply: (defaultTier?: string) => void;
}

export function CourseLevelPage({ onOpenApply }: CourseLevelPageProps) {
  const { levelId } = useParams<{ levelId: string }>();
  const { completedLessons, toggleLesson } = useCourseProgress();

  const levelIdx = CURRICULUM_LEVELS.findIndex((l) => l.id === levelId);
  if (levelIdx === -1) {
    return <Navigate to="/courses" replace />;
  }

  const level = CURRICULUM_LEVELS[levelIdx];
  const prevLevel = levelIdx > 0 ? CURRICULUM_LEVELS[levelIdx - 1] : null;
  const nextLevel =
    levelIdx < CURRICULUM_LEVELS.length - 1 ? CURRICULUM_LEVELS[levelIdx + 1] : null;

  const levelLessonNumbers = level.modules.flatMap((m) =>
    m.lessons.map((l) => l.number),
  );
  const completedCount = levelLessonNumbers.filter((n) =>
    completedLessons.includes(n),
  ).length;
  const progressPct = Math.round((completedCount / level.lessonCount) * 100);

  return (
    <>
      <PageHeader
        eyebrow={`${level.code} · ${level.moduleRange} · ${level.lessonRange}`}
        title={level.title}
        description={level.summary}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Courses', to: '/courses' },
          { label: level.code },
        ]}
        aside={
          <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-5 min-w-[260px]">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[#4A5D54]">
              <span>Track Progress</span>
              <span className="text-[#0D6B48] font-semibold">{progressPct}%</span>
            </div>
            <div className="mt-2 h-2 w-full bg-[#EDF2EE] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0D6B48] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="mt-2 text-[12px] font-mono text-[#4A5D54]">
              {completedCount} of {level.lessonCount} lessons completed
            </div>
            <button
              type="button"
              onClick={() => onOpenApply('foundations')}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[13px] font-medium px-4 py-2.5 rounded-[3px] transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-emerald-300" />
              Enroll in This Level
            </button>
          </div>
        }
      />

      {/* Level Switcher Bar */}
      <div className="bg-white border-b border-[#DCE4DE]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto py-3">
          {CURRICULUM_LEVELS.map((item) => {
            const active = item.id === level.id;
            return (
              <Link
                key={item.id}
                to={`/courses/${item.id}`}
                className={`shrink-0 px-4 py-2 rounded-[3px] text-[12px] font-mono uppercase tracking-[0.1em] border transition-colors ${
                  active
                    ? 'bg-[#062C1E] text-white border-[#062C1E]'
                    : 'bg-[#FAFBF9] text-[#2F4239] border-[#DCE4DE] hover:border-[#062C1E]'
                }`}
              >
                {item.code}: {item.title.replace(' Courses', '')}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Modules & Interactive Lesson Checklist */}
      <section className="py-14 lg:py-20 bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-[13.5px] text-[#4A5D54]">
              Click any lesson below to mark it complete and save your progress locally.
            </p>
            <Link
              to="/courses"
              className="text-[13px] font-medium text-[#062C1E] hover:text-[#0D6B48] inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to All Courses
            </Link>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 ${
              level.modules.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'
            }`}
          >
            {level.modules.map((mod) => {
              const modDone = mod.lessons.filter((l) =>
                completedLessons.includes(l.number),
              ).length;

              return (
                <div
                  key={mod.code}
                  className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#EDF2EE] pb-3 mb-4">
                      <span className="font-mono text-[12px] font-semibold text-[#0D6B48] uppercase">
                        {mod.code}
                      </span>
                      <span className="text-[11px] font-mono text-[#4A5D54]">
                        {modDone}/{mod.lessons.length} Done
                      </span>
                    </div>
                    <h2 className="text-[18px] font-semibold text-[#062C1E] leading-snug">
                      {mod.name}
                    </h2>
                    <ol className="mt-5 space-y-2.5">
                      {mod.lessons.map((lesson) => {
                        const isDone = completedLessons.includes(lesson.number);
                        return (
                          <li key={lesson.number}>
                            <button
                              type="button"
                              onClick={() => toggleLesson(lesson.number)}
                              className={`w-full text-left flex items-start gap-2.5 p-2.5 rounded-[3px] border transition-colors cursor-pointer ${
                                isDone
                                  ? 'bg-[#EDF5F0] border-[#BBD6C6] text-[#062C1E]'
                                  : 'bg-[#FAFBF9] border-transparent hover:border-[#DCE4DE] text-[#2F4239]'
                              }`}
                            >
                              <span
                                className={`font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded-[2px] shrink-0 mt-0.5 ${
                                  isDone
                                    ? 'bg-[#062C1E] text-emerald-300'
                                    : 'bg-white border border-[#DCE4DE] text-[#0D6B48]'
                                }`}
                              >
                                {String(lesson.number).padStart(2, '0')}
                              </span>
                              <span
                                className={`flex-1 text-[13.5px] leading-relaxed ${
                                  isDone ? 'line-through opacity-80' : ''
                                }`}
                              >
                                {lesson.title}
                              </span>
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  isDone ? 'text-[#0D6B48]' : 'text-[#C8D5CC]'
                                }`}
                              />
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Prev / Next Level Navigation */}
          <div className="mt-12 pt-8 border-t border-[#DCE4DE] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            {prevLevel ? (
              <Link
                to={`/courses/${prevLevel.id}`}
                className="inline-flex items-center gap-3 bg-white border border-[#DCE4DE] hover:border-[#062C1E] rounded-[4px] px-5 py-4 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-[#0D6B48]" />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#4A5D54]">
                    Previous Track
                  </div>
                  <div className="text-[14px] font-semibold text-[#062C1E]">
                    {prevLevel.code} · {prevLevel.title}
                  </div>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextLevel ? (
              <Link
                to={`/courses/${nextLevel.id}`}
                className="inline-flex items-center justify-end gap-3 bg-white border border-[#DCE4DE] hover:border-[#062C1E] rounded-[4px] px-5 py-4 transition-colors text-right"
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#4A5D54]">
                    Next Track
                  </div>
                  <div className="text-[14px] font-semibold text-[#062C1E]">
                    {nextLevel.code} · {nextLevel.title}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#0D6B48]" />
              </Link>
            ) : (
              <Link
                to="/mentorship"
                className="inline-flex items-center justify-end gap-3 bg-[#062C1E] hover:bg-[#0B3D2A] text-white rounded-[4px] px-5 py-4 transition-colors text-right"
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-emerald-300">
                    Ready for Live Desk
                  </div>
                  <div className="text-[14px] font-semibold">
                    Explore Executive Cohort & Mentorship
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-300" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
