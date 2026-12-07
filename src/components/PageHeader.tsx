import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

export type PageHeroVariant =
  | 'institutional'
  | 'dark-desk'
  | 'editorial-split'
  | 'campus-movement'
  | 'journal';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  aside?: ReactNode;
  actions?: ReactNode;
  variant?: PageHeroVariant;
  chapterCode?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  aside,
  actions,
  variant = 'institutional',
}: PageHeaderProps) {
  const isDark = variant === 'dark-desk' || variant === 'campus-movement';

  return (
    <section
      className={`border-b ${
        isDark
          ? 'bg-[#0E1111] text-white border-white/10'
          : 'bg-white text-[#111315] border-[#E5E7EB]'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol
            className={`flex flex-wrap items-center gap-1.5 text-[12px] ${
              isDark ? 'text-white/50' : 'text-[#6B7280]'
            }`}
          >
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <ChevronRight
                      className={`w-3.5 h-3.5 ${
                        isDark ? 'text-white/25' : 'text-[#D1D5DB]'
                      }`}
                    />
                  )}
                  {crumb.to && !isLast ? (
                    <Link
                      to={crumb.to}
                      className={
                        isDark
                          ? 'hover:text-white transition-colors'
                          : 'hover:text-[#111315] transition-colors'
                      }
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      className={
                        isLast
                          ? isDark
                            ? 'text-white font-medium'
                            : 'text-[#111315] font-medium'
                          : ''
                      }
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div
              className={`text-[12px] font-mono uppercase tracking-[0.14em] ${
                isDark ? 'text-emerald-400' : 'text-[#059669]'
              }`}
            >
              {eyebrow}
            </div>
            <h1
              className={`mt-2.5 font-serif text-[36px] sm:text-[48px] leading-[1.06] tracking-[-0.02em] ${
                isDark ? 'text-white' : 'text-[#111315]'
              }`}
            >
              {title}
            </h1>
            <p
              className={`mt-3.5 text-[15.5px] leading-[1.7] ${
                isDark ? 'text-white/65' : 'text-[#4B5563]'
              }`}
            >
              {description}
            </p>
            {actions && (
              <div className="mt-6 flex flex-wrap items-center gap-3">{actions}</div>
            )}
          </div>

          {aside && <div className="shrink-0">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
