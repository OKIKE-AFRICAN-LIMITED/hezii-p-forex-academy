import { useMemo, useState } from 'react';
import { Search, Clock, User, X, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { usePlatform } from '../context/PlatformContext';
import type { BlogPost } from '../data/platformData';

const BLOG_CATEGORIES: ('All' | BlogPost['category'])[] = [
  'All',
  'Educational Articles',
  'Trading Psychology',
  'Market Updates',
  'Forex Tips',
  'News',
  'Investment Articles',
];

export function BlogPage() {
  const { blogPosts } = usePlatform();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | BlogPost['category']>('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const catMatch = category === 'All' || post.category === category;
      const qMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [blogPosts, query, category]);

  return (
    <>
      <PageHeader
        variant="journal"
        chapterCode="07"
        eyebrow="Research Desk & Editorial"
        title="Hezii_P Forex Academy Blog"
        description="Institutional research, educational articles, trading psychology playbooks, weekly market updates, Forex tips, academy news, and long-term investment guides."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
      />

      {/* Search & Category Filter */}
      <section className="py-6 border-b border-[#DCE4DE] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#6A7D73] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, psychology, macro updates..."
              className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] pl-10 pr-4 py-2.5 text-[13.5px] focus:outline-none focus:border-[#062C1E]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-[3px] text-[11.5px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#062C1E] text-white border-[#062C1E]'
                    : 'bg-[#FAFBF9] text-[#2F4239] border-[#DCE4DE] hover:border-[#062C1E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-10 text-center text-[#4A5D54]">
              No articles matched your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post) => (
                <article
                  key={post.id}
                  className="bg-white border border-[#DCE4DE] hover:border-[#062C1E] rounded-[4px] p-6 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono uppercase tracking-wider">
                      <span className="px-2 py-0.5 bg-[#EDF5F0] text-[#0D6B48] font-semibold rounded-[2px]">
                        {post.category}
                      </span>
                      <span className="text-[#4A5D54] inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-4 font-serif text-[24px] leading-snug text-[#062C1E]">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 text-[13.5px] text-[#4A5D54] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EDF2EE] flex items-center justify-between text-[12px]">
                    <span className="inline-flex items-center gap-1.5 text-[#4A5D54]">
                      <User className="w-3.5 h-3.5 text-[#0D6B48]" />
                      {post.author}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="inline-flex items-center gap-1 font-medium text-[#062C1E] hover:text-[#0D6B48] cursor-pointer"
                    >
                      Read Article
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-[#041D14]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setActivePost(null)}
        >
          <div
            className="bg-white border border-[#DCE4DE] rounded-[6px] max-w-2xl w-full p-6 sm:p-8 space-y-5 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#DCE4DE] pb-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#0D6B48] font-semibold">
                  {activePost.category} · {activePost.date} · {activePost.readTime}
                </div>
                <h3 className="mt-2 font-serif text-[28px] leading-tight text-[#062C1E]">
                  {activePost.title}
                </h3>
                <div className="mt-1 text-[12.5px] text-[#4A5D54]">By {activePost.author}</div>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="p-1.5 text-[#4A5D54] hover:text-[#062C1E] cursor-pointer"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-[15px] leading-[1.8] text-[#2F4239]">
              {activePost.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
