import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import heroStudioImg from '../assets/hero-studio.jpg';
import { usePlatform } from '../context/PlatformContext';

interface HeroSectionProps {
  onOpenApply: (defaultTier?: string) => void;
}

const QUICK_SEARCH_TOPICS = [
  { label: 'Beginners Course', to: '/courses/beginner' },
  { label: 'Prop Firms', to: '/courses/advanced' },
  { label: 'Mentorship', to: '/mentorship' },
  { label: 'VIP Signals', to: '/signals' },
  { label: 'Campus Tour', to: '/campus-tour' },
];

export function HeroSection({ onOpenApply }: HeroSectionProps) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();
  const { courses, blogPosts, events } = usePlatform();

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const pool: { title: string; meta: string; to: string }[] = [
      { title: 'Mentorship & 1-on-1 Coaching', meta: 'Program', to: '/mentorship' },
      { title: 'VIP Signals Desk', meta: 'Signals', to: '/signals' },
      { title: 'University Campus Tour 2027', meta: 'Movement', to: '/campus-tour' },
      { title: 'Lot Size & Risk Calculator', meta: 'Tool', to: '/risk-desk' },
      { title: 'Certificate Verification', meta: 'Registry', to: '/verify-certificate' },
      ...courses.map((c) => ({
        title: c.title,
        meta: `${c.code} · ${c.price}`,
        to: `/courses/${c.id}`,
      })),
      ...courses.flatMap((c) =>
        c.modules.flatMap((m) =>
          m.lessons.map((l) => ({
            title: `Lesson ${String(l.number).padStart(2, '0')}: ${l.title}`,
            meta: `${c.code} · ${m.code}`,
            to: `/courses/${c.id}`,
          })),
        ),
      ),
      ...blogPosts.map((b) => ({
        title: b.title,
        meta: `Blog · ${b.category}`,
        to: '/blog',
      })),
      ...events.map((e) => ({
        title: e.title,
        meta: `Event · ${e.date}`,
        to: '/events',
      })),
    ];

    return pool
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.meta.toLowerCase().includes(q),
      )
      .slice(0, 6);
  }, [query, courses, blogPosts, events]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      navigate(searchResults[0].to);
      setQuery('');
      setFocused(false);
    } else if (query.trim()) {
      navigate('/courses');
    }
  };

  return (
    <section className="relative min-h-[640px] lg:min-h-[700px] flex items-center bg-[#0B0D0E] text-white overflow-hidden">
      {/* Full-Bleed Architectural Studio Photograph */}
      <img
        src={heroStudioImg}
        alt="Hezii_P Forex Academy minimalist institutional trading studio overlooking city skyline"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Clean Editorial Gradient Overlay — keeps left text crisp & right desk visible */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B0D0E]/92 via-[#0B0D0E]/70 to-[#0B0D0E]/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B0D0E]/75 via-transparent to-[#0B0D0E]/25"
      />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-[600px] space-y-7">
          {/* Quiet Eyebrow */}
          <div className="inline-flex items-center gap-2 text-[12px] font-mono uppercase tracking-[0.16em] text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Hezii_P Forex Academy · Est. 2022</span>
          </div>

          {/* Crisp, Confident Headline */}
          <h1 className="font-serif text-[46px] sm:text-[60px] lg:text-[68px] leading-[1.03] tracking-[-0.02em] text-white">
            Master institutional Forex trading.
          </h1>

          {/* Short, Clear Subcopy */}
          <p className="text-[16px] sm:text-[17.5px] leading-[1.65] text-white/75 max-w-[500px]">
            43 structured lessons, live London & New York mentorship, and disciplined risk
            management—built for serious traders.
          </p>

          {/* Interactive Hero Search Bar */}
          <div className="relative max-w-[540px] pt-1">
            <form
              onSubmit={handleSubmit}
              className="flex items-center bg-white rounded-[8px] p-1.5 shadow-2xl border border-white/20"
            >
              <Search className="w-4 h-4 text-[#6B7280] ml-3 shrink-0" />
              <input
                type="search"
                value={query}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 180)}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses, MT4/MT5, prop firms, signals, events..."
                aria-label="Search Hezii_P Forex Academy"
                className="flex-1 bg-transparent px-3 py-2.5 text-[14px] text-[#111315] placeholder:text-[#6B7280] focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#111315] hover:bg-[#059669] text-white text-[13px] font-medium px-4 py-2.5 rounded-[6px] transition-colors cursor-pointer shrink-0"
              >
                Search
              </button>
            </form>

            {/* Instant Search Results Dropdown */}
            {focused && query.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white border border-[#E5E7EB] rounded-[8px] shadow-2xl overflow-hidden z-30">
                {searchResults.length === 0 ? (
                  <div className="px-4 py-3.5 text-[13px] text-[#6B7280]">
                    No direct matches for "{query}". Press Search to browse all courses.
                  </div>
                ) : (
                  <div className="divide-y divide-[#F3F4F6]">
                    {searchResults.map((item, idx) => (
                      <button
                        key={`${item.to}-${idx}`}
                        type="button"
                        onMouseDown={() => {
                          navigate(item.to);
                          setQuery('');
                          setFocused(false);
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-[#F9FAFB] flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-[13.5px] font-medium text-[#111315] truncate">
                            {item.title}
                          </div>
                          <div className="text-[11px] font-mono text-[#059669]">
                            {item.meta}
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Quick Topic Shortcuts */}
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]">
              <span className="text-white/50">Popular:</span>
              {QUICK_SEARCH_TOPICS.map((topic) => (
                <Link
                  key={topic.to}
                  to={topic.to}
                  className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white/85 transition-colors backdrop-blur-sm"
                >
                  {topic.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Two Clean Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => onOpenApply('cohort')}
              className="inline-flex items-center gap-2 bg-[#10B981] hover:bg-[#059669] text-[#051B11] font-semibold text-[14px] px-6 py-3.5 rounded-[6px] transition-colors cursor-pointer"
            >
              Enroll now
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-[14px] px-6 py-3.5 rounded-[6px] backdrop-blur-sm transition-colors"
            >
              Explore 43 lessons
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
