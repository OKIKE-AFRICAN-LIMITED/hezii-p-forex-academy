import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG } from '../data/academy';

interface NavbarProps {
  onOpenApply: (defaultTier?: string) => void;
}

const NAV_LINKS = [
  { label: 'Methodology', href: '#methodology' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Risk Desk', href: '#risk-calculator' },
  { label: 'Mentorship', href: '#mentorship' },
  { label: 'Results', href: '#results' },
  { label: 'FAQ', href: '#faq' },
];

export function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`h-9 w-9 rounded-[4px] flex items-center justify-center border shrink-0 ${
          dark
            ? 'bg-white/5 border-white/15'
            : 'bg-[#062C1E] border-[#062C1E]'
        }`}
      >
        <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
          <path
            d="M8 9V27M8 18H16.5M16.5 9V27"
            stroke="#FAFBF9"
            strokeWidth="2.3"
            strokeLinecap="square"
          />
          <path
            d="M22.5 27V14H26.5C28.7 14 30 15.3 30 17.3C30 19.3 28.7 20.6 26.5 20.6H22.5"
            stroke="#34D399"
            strokeWidth="2.3"
            strokeLinecap="square"
          />
          <line x1="22.5" y1="8" x2="22.5" y2="11" stroke="#34D399" strokeWidth="2" />
        </svg>
      </div>
      <div className="leading-none">
        <div
          className={`text-[15px] font-bold tracking-[0.12em] uppercase ${
            dark ? 'text-white' : 'text-[#062C1E]'
          }`}
        >
          {SITE_CONFIG.shortName}
        </div>
        <div
          className={`text-[10px] font-mono uppercase tracking-[0.18em] mt-1 ${
            dark ? 'text-emerald-300/75' : 'text-[#4A5D54]'
          }`}
        >
          Forex Academy
        </div>
      </div>
    </div>
  );
}

export function Navbar({ onOpenApply }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAFBF9]/95 backdrop-blur-md border-b border-[#DCE4DE]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
        <a href="#" className="focus:outline-none">
          <BrandMark />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-[#2F4239] hover:text-[#062C1E] transition-colors tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#curriculum"
            className="text-[13px] font-medium text-[#062C1E] px-3.5 py-2 hover:bg-[#EDF2EE] rounded-[3px] transition-colors"
          >
            Syllabus
          </a>
          <button
            type="button"
            onClick={() => onOpenApply('cohort')}
            className="inline-flex items-center gap-1.5 bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[13px] font-medium px-4 py-2.5 rounded-[3px] transition-colors cursor-pointer"
          >
            Apply for Cohort
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-300" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 text-[#062C1E] border border-[#DCE4DE] rounded-[3px]"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DCE4DE] bg-[#FAFBF9] px-4 sm:px-6 py-5 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-[15px] font-medium text-[#0B1712] border-b border-[#DCE4DE]/60"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenApply('cohort');
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#062C1E] text-white text-sm font-medium py-3 rounded-[3px]"
            >
              Apply for Cohort
              <ArrowUpRight className="w-4 h-4 text-emerald-300" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
