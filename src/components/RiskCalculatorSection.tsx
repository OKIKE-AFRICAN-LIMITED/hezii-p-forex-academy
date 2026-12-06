import { useMemo, useState } from 'react';
import { Calculator, AlertTriangle, ShieldCheck } from 'lucide-react';

interface PairSpec {
  symbol: string;
  label: string;
  pipValuePerStdLot: number; // Approximate USD per pip for 1.00 standard lot
  unitLabel: string;
  defaultStop: number;
}

const PAIR_SPECS: PairSpec[] = [
  { symbol: 'EUR/USD', label: 'EUR/USD (FX Major)', pipValuePerStdLot: 10, unitLabel: 'Pips', defaultStop: 15 },
  { symbol: 'GBP/USD', label: 'GBP/USD (FX Major)', pipValuePerStdLot: 10, unitLabel: 'Pips', defaultStop: 20 },
  { symbol: 'XAU/USD', label: 'XAU/USD (Spot Gold)', pipValuePerStdLot: 10, unitLabel: 'Pips (0.10)', defaultStop: 35 },
  { symbol: 'USD/JPY', label: 'USD/JPY (FX Major)', pipValuePerStdLot: 6.56, unitLabel: 'Pips', defaultStop: 18 },
  { symbol: 'GBP/JPY', label: 'GBP/JPY (Cross)', pipValuePerStdLot: 6.56, unitLabel: 'Pips', defaultStop: 25 },
];

const ACCOUNT_PRESETS = [5000, 10000, 50000, 100000];
const RR_OPTIONS = [2, 2.5, 3, 4];

export function RiskCalculatorSection() {
  const [pairSymbol, setPairSymbol] = useState<string>('EUR/USD');
  const [balance, setBalance] = useState<number>(50000);
  const [riskPct, setRiskPct] = useState<number>(1.0);
  const [stopLossPips, setStopLossPips] = useState<number>(15);
  const [targetRR, setTargetRR] = useState<number>(3);

  const pairSpec = PAIR_SPECS.find((p) => p.symbol === pairSymbol) ?? PAIR_SPECS[0];

  const handlePairChange = (symbol: string) => {
    setPairSymbol(symbol);
    const next = PAIR_SPECS.find((p) => p.symbol === symbol);
    if (next) setStopLossPips(next.defaultStop);
  };

  const calc = useMemo(() => {
    const safeBalance = Math.max(100, balance || 0);
    const safeStop = Math.max(1, stopLossPips || 1);
    const dollarRisk = (safeBalance * riskPct) / 100;
    const stdLots = dollarRisk / (safeStop * pairSpec.pipValuePerStdLot);
    const miniLots = stdLots * 10;
    const microLots = stdLots * 100;
    const targetProfit = dollarRisk * targetRR;
    const pipValuePosition = stdLots * pairSpec.pipValuePerStdLot;
    const lossesToTenPctDrawdown = Math.floor(10 / Math.max(0.1, riskPct));

    return {
      dollarRisk,
      stdLots,
      miniLots,
      microLots,
      targetProfit,
      pipValuePosition,
      lossesToTenPctDrawdown,
      isElevatedRisk: riskPct > 1.5,
    };
  }, [balance, riskPct, stopLossPips, targetRR, pairSpec]);

  return (
    <section
      id="risk-calculator"
      className="py-20 lg:py-28 bg-[#062C1E] text-white bg-arch-grid-dark border-b border-[#0F4732]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Framing */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-300">
              <Calculator className="w-3.5 h-3.5" />
              03 — Institutional Risk Desk
            </div>

            <h2 className="font-serif text-[36px] sm:text-[46px] leading-[1.07] text-white">
              Precision lot sizing before every execution.
            </h2>

            <p className="text-[15px] leading-[1.75] text-white/75">
              A core pillar of the Hezii P curriculum is mathematical capital preservation.
              Use our interactive desk calculator to size standard, mini, and micro lots
              accurately across FX majors and Spot Gold—keeping every trade anchored to
              institutional drawdown limits.
            </p>

            {/* Institutional Protocol Note */}
            <div className="p-5 bg-white/[0.04] border border-white/12 rounded-[3px] space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-emerald-300">
                Hezii P Desk Rulebook
              </div>
              <div className="grid grid-cols-2 gap-4 text-[13px]">
                <div>
                  <div className="text-white/50 text-[11px] font-mono">MAX RISK / TRADE</div>
                  <div className="mt-0.5 font-mono font-semibold text-white">0.50% – 1.00%</div>
                </div>
                <div>
                  <div className="text-white/50 text-[11px] font-mono">DAILY LOSS CAP</div>
                  <div className="mt-0.5 font-mono font-semibold text-white">2.00% Hard Lock</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Calculator Terminal */}
          <div className="lg:col-span-7 bg-[#041D14] border border-white/15 rounded-[4px] overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]">
            <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-white/[0.02]">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">
                Position Size & Expectancy Engine
              </span>
              <span className="font-mono text-[11px] text-emerald-300">
                Account Currency: USD
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Row 1: Pair & Account Equity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="calc-pair"
                    className="block text-[11px] font-mono uppercase tracking-[0.14em] text-white/65 mb-2"
                  >
                    Instrument
                  </label>
                  <select
                    id="calc-pair"
                    value={pairSymbol}
                    onChange={(e) => handlePairChange(e.target.value)}
                    className="w-full bg-[#062C1E] border border-white/20 rounded-[3px] px-3.5 py-2.5 text-[14px] font-mono text-white focus:outline-none focus:border-emerald-400"
                  >
                    {PAIR_SPECS.map((p) => (
                      <option key={p.symbol} value={p.symbol}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="calc-balance"
                    className="block text-[11px] font-mono uppercase tracking-[0.14em] text-white/65 mb-2"
                  >
                    Account Balance (USD)
                  </label>
                  <input
                    id="calc-balance"
                    type="number"
                    min={100}
                    step={500}
                    value={balance}
                    onChange={(e) => setBalance(Number(e.target.value))}
                    className="w-full bg-[#062C1E] border border-white/20 rounded-[3px] px-3.5 py-2.5 text-[14px] font-mono text-white focus:outline-none focus:border-emerald-400"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {ACCOUNT_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setBalance(preset)}
                        className={`px-2 py-0.5 text-[10px] font-mono rounded-[2px] border cursor-pointer transition-colors ${
                          balance === preset
                            ? 'bg-emerald-400/20 border-emerald-400 text-emerald-300'
                            : 'border-white/15 text-white/55 hover:text-white'
                        }`}
                      >
                        ${preset / 1000}K
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Row 2: Risk % Slider & Stop Loss */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="calc-risk"
                      className="text-[11px] font-mono uppercase tracking-[0.14em] text-white/65"
                    >
                      Risk Per Trade
                    </label>
                    <span
                      className={`font-mono text-[13px] font-semibold ${
                        calc.isElevatedRisk ? 'text-amber-300' : 'text-emerald-300'
                      }`}
                    >
                      {riskPct.toFixed(2)}%
                    </span>
                  </div>
                  <input
                    id="calc-risk"
                    type="range"
                    min={0.25}
                    max={3.0}
                    step={0.25}
                    value={riskPct}
                    onChange={(e) => setRiskPct(Number(e.target.value))}
                    className="w-full hezii-range mt-2"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-white/40 mt-1.5">
                    <span>0.25%</span>
                    <span>1.00% (Std)</span>
                    <span>3.00%</span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="calc-sl"
                    className="block text-[11px] font-mono uppercase tracking-[0.14em] text-white/65 mb-2"
                  >
                    Stop Loss ({pairSpec.unitLabel})
                  </label>
                  <input
                    id="calc-sl"
                    type="number"
                    min={1}
                    max={500}
                    value={stopLossPips}
                    onChange={(e) => setStopLossPips(Number(e.target.value))}
                    className="w-full bg-[#062C1E] border border-white/20 rounded-[3px] px-3.5 py-2.5 text-[14px] font-mono text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>
              </div>

              {/* Row 3: Target R:R Selector */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-white/65">
                  Target Reward : Risk
                </span>
                <div className="flex items-center gap-2">
                  {RR_OPTIONS.map((rr) => (
                    <button
                      key={rr}
                      type="button"
                      onClick={() => setTargetRR(rr)}
                      className={`px-3 py-1 text-[12px] font-mono rounded-[2px] border cursor-pointer transition-colors ${
                        targetRR === rr
                          ? 'bg-emerald-400 text-[#041D14] border-emerald-400 font-semibold'
                          : 'border-white/20 text-white/75 hover:border-white/40'
                      }`}
                    >
                      1:{rr}
                    </button>
                  ))}
                </div>
              </div>

              {/* Output Readout Panel */}
              <div className="border border-white/15 rounded-[3px] bg-[#062C1E] divide-y divide-white/10">
                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                  <div className="p-4 sm:p-5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300">
                      Recommended Size
                    </div>
                    <div className="mt-1.5 font-mono text-[28px] font-semibold text-white leading-none tabular-nums">
                      {calc.stdLots.toFixed(2)}
                      <span className="text-[13px] font-normal text-white/60 ml-1">Lots</span>
                    </div>
                    <div className="mt-2 text-[11px] font-mono text-white/55">
                      {calc.miniLots.toFixed(1)} Mini · {calc.microLots.toFixed(0)} Micro
                    </div>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-white/60">
                      Capital At Risk
                    </div>
                    <div className="mt-1.5 font-mono text-[24px] font-semibold text-white leading-none tabular-nums">
                      -${calc.dollarRisk.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </div>
                    <div className="mt-2 text-[11px] font-mono text-white/55">
                      ${calc.pipValuePosition.toFixed(2)} / pip
                    </div>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300">
                      Target Return (1:{targetRR})
                    </div>
                    <div className="mt-1.5 font-mono text-[24px] font-semibold text-emerald-300 leading-none tabular-nums">
                      +${calc.targetProfit.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </div>
                    <div className="mt-2 text-[11px] font-mono text-white/55">
                      +{(riskPct * targetRR).toFixed(2)}% Equity
                    </div>
                  </div>
                </div>

                {/* Risk Health Footer */}
                <div className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[12px]">
                  {calc.isElevatedRisk ? (
                    <div className="flex items-center gap-2 text-amber-300">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>
                        Elevated risk: exceeds Hezii P institutional standard (≤ 1.0% per trade).
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-emerald-300">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span>
                        Institutional compliance: absorbs {calc.lossesToTenPctDrawdown} consecutive
                        full stops within a 10% drawdown cap.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
