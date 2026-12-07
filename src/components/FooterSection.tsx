import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/academy';
import { BrandMark } from './Navbar';

interface FooterSectionProps {
  onOpenApply: (defaultTier?: string) => void;
}

export function FooterSection({ onOpenApply }: FooterSectionProps) {
  const [briefEmail, setBriefEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!briefEmail.trim()) return;
    setSubscribed(true);
    setBriefEmail('');
  };

  return (
    <footer className="bg-[#041D14] text-white">
      {/* Pre-Footer Institutional CTA Band */}
      <div className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-300">
              Next Cohort Enrollment
            </div>
            <h2 className="mt-3 font-serif text-[34px] sm:text-[46px] leading-[1.08] text-white">
              Trade with structure, patience, and mathematical clarity.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenApply('cohort')}
              className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-[#041D14] font-medium text-[14px] px-6 py-3.5 rounded-[3px] transition-colors cursor-pointer"
            >
              Submit Cohort Application
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 border border-white/25 hover:border-white/50 text-white text-[14px] font-medium px-6 py-3.5 rounded-[3px] transition-colors"
            >
              Review Syllabus
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-5">
          <BrandMark dark />
          <p className="text-[13.5px] leading-relaxed text-white/65 max-w-sm">
            Institutional-grade foreign exchange and Spot Gold education built around market
            structure, macroeconomic literacy, and strict capital preservation.
          </p>
          <div className="text-[12px] font-mono text-white/50 space-y-1">
            <div>{SITE_CONFIG.deskHours}</div>
            <div>{SITE_CONFIG.location}</div>
          </div>
        </div>

        {/* Navigation */}
        <div className="lg:col-span-2 space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-emerald-300">
            Academy
          </div>
          <ul className="space-y-2.5 text-[13.5px] text-white/70">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/courses" className="hover:text-white transition-colors">Course Syllabus</Link></li>
            <li><Link to="/methodology" className="hover:text-white transition-colors">Methodology</Link></li>
            <li><Link to="/risk-desk" className="hover:text-white transition-colors">Risk Calculator</Link></li>
            <li><Link to="/mentorship" className="hover:text-white transition-colors">Mentorship Tiers</Link></li>
            <li><Link to="/results" className="hover:text-white transition-colors">Alumni Reports & FAQ</Link></li>
          </ul>
        </div>

        {/* Channels */}
        <div className="lg:col-span-2 space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-emerald-300">
            Official Channels
          </div>
          <ul className="space-y-2.5 text-[13.5px] text-white/70">
            <li><a href={SITE_CONFIG.socials.telegram} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Telegram Desk</a></li>
            <li><a href={SITE_CONFIG.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Instagram</a></li>
            <li><a href={SITE_CONFIG.socials.youtube} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">YouTube Analysis</a></li>
            <li><a href={SITE_CONFIG.socials.x} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">X (Twitter)</a></li>
          </ul>
        </div>

        {/* Weekly Macro Brief Signup */}
        <div className="lg:col-span-4 space-y-3.5">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-emerald-300">
            Sunday Institutional Brief
          </div>
          <p className="text-[13.5px] text-white/65 leading-relaxed">
            Receive our weekly macro calendar, DXY directional bias, and key liquidity zones
            for EUR/USD and XAU/USD before the London open.
          </p>
          {subscribed ? (
            <div className="flex items-center gap-2.5 p-3.5 bg-emerald-400/10 border border-emerald-400/30 rounded-[3px] text-[13px] text-emerald-300">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Confirmed. You’re on the list for Sunday’s desk brief.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                value={briefEmail}
                onChange={(e) => setBriefEmail(e.target.value)}
                placeholder="you@domain.com"
                aria-label="Email address for weekly market brief"
                className="flex-1 bg-white/[0.06] border border-white/15 rounded-[3px] px-3.5 py-2.5 text-[13.5px] text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
              />
              <button
                type="submit"
                className="bg-emerald-400 hover:bg-emerald-300 text-[#041D14] font-semibold text-[13px] px-4 py-2.5 rounded-[3px] transition-colors cursor-pointer shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Institutional Risk Disclosure */}
      <div className="border-t border-white/10 bg-[#03150E]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-3">
          <p className="text-[11.5px] leading-relaxed text-white/45">
            <strong className="text-white/65 font-mono uppercase tracking-wider mr-1.5">
              Risk Disclosure:
            </strong>
            Trading foreign exchange, commodities, and leveraged financial instruments carries a
            high level of risk and may not be suitable for all investors. Past performance is not
            indicative of future results. All content, live desk sessions, and tools provided by{' '}
            {SITE_CONFIG.brandName} are strictly for educational and informational purposes and do
            not constitute personalized financial or investment advice.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11.5px] font-mono text-white/40 pt-2 border-t border-white/5">
            <span>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</span>
            <span>Institutional Forex Education & Mentorship</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
