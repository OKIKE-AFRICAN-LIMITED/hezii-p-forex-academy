import { useEffect, useState } from 'react';
import { INITIAL_INSTRUMENTS, type MarketInstrument } from '../data/academy';

interface SessionInfo {
  name: string;
  openUtc: number;
  closeUtc: number;
}

const SESSIONS: SessionInfo[] = [
  { name: 'LDN', openUtc: 7, closeUtc: 16 },
  { name: 'NYC', openUtc: 12, closeUtc: 21 },
  { name: 'TYO', openUtc: 0, closeUtc: 9 },
  { name: 'SYD', openUtc: 22, closeUtc: 7 },
];

function isSessionOpen(hourUtc: number, session: SessionInfo): boolean {
  if (session.openUtc < session.closeUtc) {
    return hourUtc >= session.openUtc && hourUtc < session.closeUtc;
  }
  return hourUtc >= session.openUtc || hourUtc < session.closeUtc;
}

export function MarketSessionBar() {
  const [instruments, setInstruments] = useState<MarketInstrument[]>(INITIAL_INSTRUMENTS);
  const [utcNow, setUtcNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const clockTimer = setInterval(() => {
      setUtcNow(new Date());
    }, 1000);

    // Subtle, realistic micro-ticks on indicative quotes
    const tickTimer = setInterval(() => {
      setInstruments((prev) =>
        prev.map((item) => {
          const step = item.decimals === 2 ? 0.05 : 0.0002;
          const delta = (Math.random() - 0.49) * step;
          const nextBid = Math.max(0.1, item.bid + delta);
          const pctShift = (delta / item.bid) * 100;
          return {
            ...item,
            bid: nextBid,
            changePct: Number((item.changePct + pctShift).toFixed(2)),
          };
        })
      );
    }, 2800);

    return () => {
      clearInterval(clockTimer);
      clearInterval(tickTimer);
    };
  }, []);

  const utcHour = utcNow.getUTCHours();
  const utcFormatted = utcNow.toISOString().slice(11, 19) + ' UTC';
  const tickerItems = [...instruments, ...instruments];

  return (
    <div className="bg-[#041D14] text-white border-b border-white/10 text-[11px] font-mono tracking-tight">
      <div className="max-w-[1400px] mx-auto flex items-center">
        {/* Session Status Pill Cluster (Desktop & Tablet) */}
        <div className="hidden md:flex items-center gap-3 px-4 lg:px-6 py-2 border-r border-white/10 shrink-0 bg-[#062C1E]">
          <span className="text-white/50 uppercase tracking-widest text-[10px]">Desks</span>
          <div className="flex items-center gap-2.5">
            {SESSIONS.map((s) => {
              const active = isSessionOpen(utcHour, s);
              return (
                <span key={s.name} className="inline-flex items-center gap-1.5">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      active ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]' : 'bg-white/20'
                    }`}
                  />
                  <span className={active ? 'text-white font-medium' : 'text-white/40'}>
                    {s.name}
                  </span>
                </span>
              );
            })}
          </div>
          <span className="text-white/30">|</span>
          <span className="text-emerald-300/90 tabular-nums">{utcFormatted}</span>
        </div>

        {/* Scrolling Indicative Market Strip */}
        <div className="relative flex-1 overflow-hidden py-2">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#041D14] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#041D14] to-transparent z-10" />
          <div className="flex items-center gap-8 whitespace-nowrap animate-ticker w-max pl-6">
            {tickerItems.map((item, idx) => {
              const isPos = item.changePct >= 0;
              return (
                <div key={`${item.symbol}-${idx}`} className="inline-flex items-center gap-2">
                  <span className="text-white/75 font-semibold">{item.symbol}</span>
                  <span className="text-white tabular-nums">
                    {item.bid.toFixed(item.decimals)}
                  </span>
                  <span
                    className={`tabular-nums ${
                      isPos ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {isPos ? '+' : ''}
                    {item.changePct.toFixed(2)}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
