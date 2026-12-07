import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Check,
  Search,
  RotateCcw,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { usePlatform } from '../context/PlatformContext';
import { useCourseProgress } from '../hooks/useCourseProgress';

interface CoursesPageProps {
  onOpenApply?: (defaultTier?: string) => void;
}

export function CoursesPage(_props: CoursesPageProps) {
  const { courses, openCheckout } = usePlatform();
  const [query, setQuery] = useState('');
  const [selectedLevelId, setSelectedLevelId] = useState<string>('all');
  const { completedLessons, toggleLesson, resetProgress } = useCourseProgress();

  const totalLessons = useMemo(
    () => courses.reduce((sum, c) => sum + c.lessonCount, 0),
    [courses],
  );
  const completionPct = totalLessons
    ? Math.round((completedLessons.length / totalLessons) * 100)
    : 0;

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses
      .filter((c) => selectedLevelId === 'all' || c.id === selectedLevelId)
      .filter((c) => {
        if (!q) return true;
        if (
          c.title.toLowerCase().includes(q) ||
          c.overview.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q)
        ) {
          return true;
        }
        return c.modules.some(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.lessons.some((l) => l.title.toLowerCase().includes(q)),
        );
      });
  }, [courses, query, selectedLevelId]);

  return (
    <>
      <PageHeader
        variant="editorial-split"
        chapterCode="02"
        eyebrow={`Academy Courses · ${courses.length} Levels · 10 Modules · ${totalLessons} Lessons`}
        title="Structured Forex Trading Courses"
        description="Each course level is separated with its complete overview, duration, requirements, full numbered curriculum, benefits, transparent pricing, and instant online enrollment."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Courses' }]}
        actions={
          <>
            <button
              type="button"
              onClick={() =>
                openCheckout({
                  title: 'Beginners Level Courses',
                  category: 'Course',
                  amountUsd: 149,
                  courseId: 'beginner',
                })
              }
              className="inline-flex items-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[13.5px] font-medium px-5 py-3 rounded-[3px] transition-colors cursor-pointer"
            >
              Enroll Beginners Track ($149)
              <ArrowRight className="w-4 h-4 text-emerald-300" />
            </button>
            <Link
              to="/mentorship"
              className="inline-flex items-center gap-2 bg-[#FAFBF9] hover:bg-[#EDF5F0] text-[#062C1E] border border-[#062C1E] text-[13.5px] font-medium px-5 py-3 rounded-[3px] transition-colors"
            >
              Compare Mentorship Tiers
            </Link>
          </>
        }
        aside={
          <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-5 min-w-[260px]">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[#4A5D54]">
              <span>Syllabus Progress</span>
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
                {completedLessons.length} / {totalLessons} lessons done
              </span>
              {completedLessons.length > 0 && (
                <button
                  type="button"
                  onClick={resetProgress}
                  className="inline-flex items-center gap-1 text-[11px] hover:text-[#062C1E] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>
          </div>
        }
      />

      {/* Filter & Search Bar */}
      <section className="py-6 border-b border-[#DCE4DE] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#6A7D73] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses, modules, or lesson topics..."
              className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] pl-10 pr-4 py-2.5 text-[13.5px] focus:outline-none focus:border-[#062C1E]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedLevelId('all')}
              className={`px-3.5 py-2 rounded-[3px] text-[12px] font-mono uppercase tracking-[0.1em] border cursor-pointer ${
                selectedLevelId === 'all'
                  ? 'bg-[#062C1E] text-white border-[#062C1E]'
                  : 'bg-[#FAFBF9] text-[#2F4239] border-[#DCE4DE] hover:border-[#062C1E]'
              }`}
            >
              All Courses ({courses.length})
            </button>
            {courses.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedLevelId(c.id)}
                className={`px-3.5 py-2 rounded-[3px] text-[12px] font-mono uppercase tracking-[0.1em] border cursor-pointer ${
                  selectedLevelId === c.id
                    ? 'bg-[#062C1E] text-white border-[#062C1E]'
                    : 'bg-[#FAFBF9] text-[#2F4239] border-[#DCE4DE] hover:border-[#062C1E]'
                }`}
              >
                {c.code}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Separated Detailed Course Sections */}
      <section className="py-14 lg:py-20 bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {filteredCourses.map((course) => (
            <article
              key={course.id}
              className="bg-white border border-[#DCE4DE] rounded-[6px] overflow-hidden shadow-xs"
            >
              {/* Course Top Header Bar */}
              <div className="bg-[#062C1E] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.15em]">
                    <span className="px-2.5 py-0.5 bg-emerald-400/20 text-emerald-300 border border-emerald-300/30 rounded-[2px]">
                      {course.code}
                    </span>
                    <span className="text-white/75">{course.moduleRange}</span>
                    <span className="text-white/40">•</span>
                    <span className="text-emerald-300">
                      {course.lessonRange} ({course.lessonCount} Lessons)
                    </span>
                  </div>
                  <h2 className="mt-3 font-serif text-[30px] sm:text-[38px] leading-tight">
                    {course.title}
                  </h2>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-[13px] text-white/80">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-emerald-300" />
                      Duration: {course.duration}
                    </span>
                  </div>
                </div>

                {/* Price & Enroll CTA */}
                <div className="bg-white/[0.07] border border-white/15 rounded-[4px] p-5 min-w-[240px] flex flex-col justify-between gap-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
                      Tuition
                    </span>
                    <span className="font-serif text-[34px] leading-none">
                      {course.price}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        openCheckout({
                          title: course.title,
                          category: 'Course',
                          amountUsd: course.priceUsd,
                          courseId: course.id,
                        })
                      }
                      className="w-full inline-flex items-center justify-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-[#041D14] font-semibold text-[13.5px] py-2.5 px-4 rounded-[3px] transition-colors cursor-pointer"
                    >
                      Enroll Now
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <Link
                      to={`/courses/${course.id}`}
                      className="w-full inline-flex items-center justify-center gap-1.5 border border-white/25 hover:border-white/50 text-white text-[12.5px] py-2 px-3 rounded-[3px] transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Open Dedicated Track View
                    </Link>
                  </div>
                </div>
              </div>

              {/* Overview, Requirements, Benefits Grid */}
              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6 border-b border-[#DCE4DE] bg-[#FAFBF9]">
                <div className="space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-[0.15em] text-[#0D6B48] font-semibold">
                    Course Overview
                  </div>
                  <p className="text-[14px] text-[#3F5249] leading-relaxed">
                    {course.overview}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-[0.15em] text-[#0D6B48] font-semibold">
                    Requirements
                  </div>
                  <ul className="space-y-2">
                    {course.requirements.map((req) => (
                      <li
                        key={req}
                        className="text-[13.5px] text-[#3F5249] flex items-start gap-2"
                      >
                        <ShieldCheck className="w-4 h-4 text-[#0D6B48] shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-[0.15em] text-[#0D6B48] font-semibold">
                    Course Benefits
                  </div>
                  <ul className="space-y-2">
                    {course.benefits.map((ben) => (
                      <li
                        key={ben}
                        className="text-[13.5px] text-[#3F5249] flex items-start gap-2"
                      >
                        <Check className="w-4 h-4 text-[#0D6B48] shrink-0 mt-0.5" />
                        <span>{ben}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Full Curriculum Modules & Lessons */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#0D6B48] font-semibold">
                    Full Curriculum Outline (Click any lesson to mark complete)
                  </div>
                  <span className="text-[11px] font-mono text-[#4A5D54]">
                    {course.modules.length} Modules · {course.lessonCount} Lessons
                  </span>
                </div>

                <div
                  className={`grid grid-cols-1 gap-5 ${
                    course.modules.length === 4 || course.modules.length === 2
                      ? 'md:grid-cols-2'
                      : 'md:grid-cols-3'
                  }`}
                >
                  {course.modules.map((mod) => (
                    <div
                      key={mod.code}
                      className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-5"
                    >
                      <div className="flex items-center justify-between border-b border-[#DCE4DE] pb-2.5 mb-3">
                        <span className="font-mono text-[11.5px] font-semibold text-[#0D6B48] uppercase">
                          {mod.code}
                        </span>
                        <span className="text-[10.5px] font-mono text-[#4A5D54]">
                          {mod.lessons.length}{' '}
                          {mod.lessons.length === 1 ? 'Capstone' : 'Lessons'}
                        </span>
                      </div>
                      <h3 className="text-[15.5px] font-semibold text-[#062C1E]">
                        {mod.name}
                      </h3>
                      <ol className="mt-3.5 space-y-1.5">
                        {mod.lessons.map((lesson) => {
                          const isDone = completedLessons.includes(lesson.number);
                          return (
                            <li key={lesson.number}>
                              <button
                                type="button"
                                onClick={() => toggleLesson(lesson.number)}
                                className={`w-full text-left flex items-start gap-2 p-1.5 rounded-[3px] transition-colors cursor-pointer ${
                                  isDone
                                    ? 'bg-[#EDF5F0] text-[#062C1E]'
                                    : 'hover:bg-white text-[#4A5D54]'
                                }`}
                              >
                                <span
                                  className={`font-mono text-[10.5px] font-semibold px-1.5 py-0.5 rounded-[2px] shrink-0 mt-0.5 ${
                                    isDone
                                      ? 'bg-[#062C1E] text-emerald-300'
                                      : 'bg-white border border-[#DCE4DE] text-[#0D6B48]'
                                  }`}
                                >
                                  {String(lesson.number).padStart(2, '0')}
                                </span>
                                <span
                                  className={`flex-1 text-[13px] leading-snug ${
                                    isDone ? 'line-through opacity-75' : ''
                                  }`}
                                >
                                  {lesson.title}
                                </span>
                                <CheckCircle2
                                  className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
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
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
