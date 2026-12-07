import {
  Crosshair,
  ShieldAlert,
  TrendingUp,
  Scale,
  Check,
  ArrowRight,
  Activity,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { RECENT_SIGNALS, SIGNAL_PLANS } from '../data/platformData';
import { usePlatform } from '../context/PlatformContext';

const SIGNAL_COMPONENTS = [
  {
    icon: Crosshair,
    label: '01 / ENTRY',
    title: 'Precision Entry Price',
    detail:
      'Exact market or limit entry zones aligned with higher-timeframe institutional order flow during London and New York sessions.',
  },
  {
    icon: ShieldAlert,
    label: '02 / STOP LOSS',
    title: 'Structural Stop Loss',
    detail:
      'Every single trade alert includes a hard, non-negotiable structural invalidation stop-loss level before you enter.',
  },
  {
    icon: TrendingUp,
    label: '03 / TAKE PROFIT',
    title: 'Multi-Tier Take Profits',
    detail:
      'Clear TP1, TP2, and TP3 targets mapped to opposing liquidity pools so you can scale out methodically.',
  },
  {
    icon: Scale,
    label: '04 / RISK MANAGEMENT',
    title: 'Risk Management Guidance',
    detail:
      'Recommended risk percentage (0.5%–1.0%), breakeven triggers, and live trade updates via VIP Telegram.',
  },
];

export function SignalsPage() {
  const { openCheckout } = usePlatform();

  return (
    <>
      <PageHeader
        variant="dark-desk"
        chapterCode="04"
        eyebrow="Hezii_P Institutional Signals Desk"
        title="High-Conviction FX & Gold Trade Alerts"
        description="Structured institutional setups delivered directly to VIP Telegram—complete with exact Entry, Stop Loss, multi-tier Take Profit levels, and disciplined Risk Management notes."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Signals' }]}
        actions={
          <button
            type="button"
            onClick={() =>
              openCheckout({
                title: 'Quarterly Institutional Pass',
                category: 'Signals',
                amountUsd: 149,
              })
            }
            className="inline-flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-[#041D14] font-semibold text-[13.5px] px-5 py-3 rounded-[3px] transition-colors cursor-pointer"
          >
            Subscribe to VIP Signals
            <ArrowRight className="w-4 h-4" />
          </button>
        }
        aside={
          <div className="bg-white/[0.06] border border-white/15 rounded-[4px] p-5 grid grid-cols-3 gap-4 min-w-[290px]">
            <div>
              <div className="font-serif text-[28px] leading-none text-white">74%</div>
              <div className="text-[10px] font-mono uppercase text-white/60 mt-1">
                90-Day Win Rate
              </div>
            </div>
            <div>
              <div className="font-serif text-[28px] leading-none text-emerald-300">1:2.7</div>
              <div className="text-[10px] font-mono uppercase text-white/60 mt-1">
                Avg R:R Ratio
              </div>
            </div>
            <div>
              <div className="font-serif text-[28px] leading-none text-white">+1,420</div>
              <div className="text-[10px] font-mono uppercase text-white/60 mt-1">
                Net Pips (Q4)
              </div>
            </div>
          </div>
        }
      />

      {/* What Signal Service Includes */}
      <section className="py-16 lg:py-20 border-b border-[#DCE4DE] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              What Every Signal Includes
            </div>
            <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] text-[#062C1E]">
              Complete trade execution parameters—never vague guesses.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SIGNAL_COMPONENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#0D6B48] font-semibold">
                      {item.label}
                    </span>
                    <Icon className="w-4 h-4 text-[#062C1E]" />
                  </div>
                  <h3 className="text-[17px] font-semibold text-[#062C1E]">{item.title}</h3>
                  <p className="text-[13.5px] text-[#4A5D54] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transparent Performance Ledger */}
      <section className="py-16 lg:py-20 border-b border-[#DCE4DE] bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold inline-flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" />
                Audited Signal Performance
              </div>
              <h2 className="mt-2 font-serif text-[32px] sm:text-[40px] text-[#062C1E]">
                Recent VIP Desk Trade Ledger
              </h2>
            </div>
            <p className="text-[12.5px] font-mono text-[#4A5D54]">
              Includes both winners & stop-loss hits for full transparency.
            </p>
          </div>

          <div className="bg-white border border-[#DCE4DE] rounded-[4px] overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13.5px]">
              <thead>
                <tr className="bg-[#062C1E] text-white font-mono text-[11px] uppercase tracking-wider">
                  <th className="py-3.5 px-5">Instrument</th>
                  <th className="py-3.5 px-5">Bias</th>
                  <th className="py-3.5 px-5">Entry</th>
                  <th className="py-3.5 px-5">Stop Loss</th>
                  <th className="py-3.5 px-5">Take Profit</th>
                  <th className="py-3.5 px-5">R:R</th>
                  <th className="py-3.5 px-5">Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF2EE]">
                {RECENT_SIGNALS.map((sig, i) => (
                  <tr key={`${sig.pair}-${i}`} className="hover:bg-[#FAFBF9]">
                    <td className="py-3.5 px-5 font-mono font-semibold text-[#062C1E]">
                      {sig.pair}
                    </td>
                    <td className="py-3.5 px-5">
                      <span
                        className={`px-2 py-0.5 rounded-[2px] text-[11px] font-mono font-semibold ${
                          sig.direction === 'BUY'
                            ? 'bg-[#EDF5F0] text-[#0D6B48]'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {sig.direction}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 font-mono">{sig.entry}</td>
                    <td className="py-3.5 px-5 font-mono text-rose-700">{sig.sl}</td>
                    <td className="py-3.5 px-5 font-mono text-[#0D6B48]">{sig.tp}</td>
                    <td className="py-3.5 px-5 font-mono">{sig.rr}</td>
                    <td className="py-3.5 px-5 font-mono font-semibold">
                      <span
                        className={
                          sig.status === 'TP Hit' ? 'text-[#0D6B48]' : 'text-rose-700'
                        }
                      >
                        {sig.result} ({sig.status})
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Signal Pricing Plans */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              VIP Telegram Subscription
            </div>
            <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] text-[#062C1E]">
              Simple, transparent signal pricing.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SIGNAL_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-[4px] border p-7 flex flex-col justify-between ${
                  plan.highlight
                    ? 'bg-[#062C1E] text-white border-[#062C1E] shadow-xl'
                    : 'bg-[#FAFBF9] text-[#0B1712] border-[#DCE4DE]'
                }`}
              >
                <div>
                  <h3 className="font-serif text-[26px]">{plan.name}</h3>
                  <div
                    className={`text-[12px] font-mono mt-1 ${
                      plan.highlight ? 'text-emerald-300' : 'text-[#4A5D54]'
                    }`}
                  >
                    {plan.cadence}
                  </div>
                  <div className="mt-5 pb-5 border-b border-current/15 font-serif text-[42px] leading-none">
                    {plan.price}
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-[13.5px]">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            plan.highlight ? 'text-emerald-300' : 'text-[#0D6B48]'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openCheckout({
                      title: plan.name,
                      category: 'Signals',
                      amountUsd: plan.priceUsd,
                    })
                  }
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[3px] text-[13.5px] font-semibold transition-colors cursor-pointer ${
                    plan.highlight
                      ? 'bg-emerald-400 hover:bg-emerald-300 text-[#041D14]'
                      : 'bg-[#062C1E] hover:bg-[#0B3D2A] text-white'
                  }`}
                >
                  Subscribe Now
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
