import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

const STATIC_PAGES = [
  { title: 'About Us & Meet The Team', category: 'Page', to: '/about' },
  { title: 'Courses & Full 43-Lesson Curriculum', category: 'Page', to: '/courses' },
  { title: 'Mentorship & 1-on-1 Coaching', category: 'Page', to: '/mentorship' },
  { title: 'Trading Signals Service', category: 'Page', to: '/signals' },
  { title: 'Upcoming & Past Events', category: 'Page', to: '/events' },
  { title: 'University Campus Tour Movement', category: 'Page', to: '/campus-tour' },
  { title: 'Academy Blog & Market Updates', category: 'Page', to: '/blog' },
  { title: 'Lot Size & Risk Calculator', category: 'Tool', to: '/risk-desk' },
  { title: 'Certificate Verification', category: 'Tool', to: '/verify-certificate' },
  { title: 'Student Dashboard & Download Centre', category: 'Portal', to: '/dashboard' },
  { title: 'Admin Dashboard', category: 'Portal', to: '/admin' },
  { title: 'Contact Us & Office Map', category: 'Page', to: '/contact' },
];

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { courses, blogPosts, events } = usePlatform();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items: { title: string; category: string; to: string }[] = [
      ...STATIC_PAGES,
      ...courses.flatMap((c) =>
        c.modules.flatMap((m) =>
          m.lessons.map((l) => ({
            title: `Lesson ${String(l.number).padStart(2, '0')}: ${l.title}`,
            category: `${c.code} · ${m.code}`,
            to: `/courses/${c.id}`,
          })),
        ),
      ),
      ...blogPosts.map((b) => ({
        title: b.title,
        category: `Blog · ${b.category}`,
        to: '/blog',
      })),
      ...events.map((e) => ({
        title: e.title,
        category: `Event · ${e.date}`,
        to: '/events',
      })),
    ];

    if (!q) return items.slice(0, 8);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q),
      )
      .slice(0, 12);
  }, [query, courses, blogPosts, events]);

  if (!open) return null;

  const handleSelect = (to: string) => {
    navigate(to);
    setQuery('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#041D14]/70 backdrop-blur-sm flex items-start justify-center pt-20 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global Platform Search"
    >
      <div
        className="bg-white border border-[#DCE4DE] rounded-[6px] max-w-xl w-full shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#DCE4DE]">
          <Search className="w-4 h-4 text-[#0D6B48] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses, 43 lessons, signals, events, blog, tools..."
            className="flex-1 bg-transparent text-[14px] text-[#0B1712] placeholder:text-[#6A7D73] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[#4A5D54] hover:text-[#062C1E] cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto divide-y divide-[#EDF2EE]">
          {results.length === 0 ? (
            <div className="p-8 text-center text-[13.5px] text-[#4A5D54]">
              No matches found for "{query}".
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={`${item.to}-${item.title}-${idx}`}
                type="button"
                onClick={() => handleSelect(item.to)}
                className="w-full text-left px-4 py-3 hover:bg-[#FAFBF9] flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div>
                  <div className="text-[13.5px] font-medium text-[#062C1E]">
                    {item.title}
                  </div>
                  <div className="text-[11px] font-mono text-[#0D6B48]">
                    {item.category}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#8DA196] shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
