import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface Candle {
  o: number;
  h: number;
  l: number;
  c: number;
}

interface SetupScenario {
  id: 'xauusd' | 'eurusd';
  pair: string;
  timeframe: string;
  session: string;
  bias: 'LONG' | 'SHORT';
  entry: string;
  stopLoss: string;
  takeProfit: string;
  rr: string;
  riskPct: string;
  note: string;
  candles: Candle[];
  // Normalized 0..100 vertical positions for annotations
  sweepY: number;
  obTopY: number;
  obBottomY: number;
  entryY: number;
  tpY: number;
  slY: number;
}

const SCENARIOS: Record<'xauusd' | 'eurusd', SetupScenario> = {
  xauusd: {
    id: 'xauusd',
    pair: 'XAU/USD',
    timeframe: 'H1 · London Open',
    session: 'Spot Gold',
    bias: 'LONG',
    entry: '2,632.50',
    stopLoss: '2,624.00',
    takeProfit: '2,661.40',
    rr: '1 : 3.4',
    riskPct: '0.75%',
    note: 'Asian low liquidity sweep into H4 bullish order block followed by M15 displacement.',
    candles: [
      { o: 58, h: 64, l: 54, c: 56 },
      { o: 56, h: 60, l: 49, c: 51 },
      { o: 51, h: 55, l: 46, c: 48 },
      { o: 48, h: 50, l: 41, c: 43 },
      { o: 43, h: 46, l: 38, c: 44 },
      { o: 44, h: 49, l: 40, c: 42 },
      { o: 42, h: 44, l: 32, c: 35 }, // Liquidity sweep
      { o: 35, h: 48, l: 34, c: 47 }, // Displacement up
      { o: 47, h: 56, l: 45, c: 54 }, // BOS
      { o: 54, h: 55, l: 45, c: 46 }, // Pullback
      { o: 46, h: 48, l: 39, c: 41 }, // Mitigation of OB
      { o: 41, h: 53, l: 40, c: 52 },
      { o: 52, h: 63, l: 50, c: 61 },
      { o: 61, h: 68, l: 58, c: 66 },
      { o: 66, h: 75, l: 64, c: 73 },
      { o: 73, h: 77, l: 69, c: 71 },
      { o: 71, h: 83, l: 70, c: 82 },
      { o: 82, h: 88, l: 79, c: 86 },
    ],
    sweepY: 32,
    obTopY: 43,
    obBottomY: 36,
    entryY: 41,
    tpY: 85,
    slY: 30,
  },
  eurusd: {
    id: 'eurusd',
    pair: 'EUR/USD',
    timeframe: 'M15 · New York Overlap',
    session: 'FX Major',
    bias: 'LONG',
    entry: '1.0818',
    stopLoss: '1.0804',
    takeProfit: '1.0862',
    rr: '1 : 3.1',
    riskPct: '1.00%',
    note: 'DXY rejection at Daily supply; EUR/USD sweeps Frankfurt low and reclaims structure.',
    candles: [
      { o: 48, h: 54, l: 45, c: 52 },
      { o: 52, h: 56, l: 47, c: 49 },
      { o: 49, h: 51, l: 42, c: 44 },
      { o: 44, h: 47, l: 39, c: 41 },
      { o: 41, h: 43, l: 34, c: 36 },
      { o: 36, h: 39, l: 27, c: 34 }, // Sweep
      { o: 34, h: 45, l: 33, c: 44 },
      { o: 44, h: 53, l: 42, c: 51 },
      { o: 51, h: 58, l: 49, c: 56 },
      { o: 56, h: 57, l: 48, c: 49 },
      { o: 49, h: 50, l: 40, c: 42 },
      { o: 42, h: 45, l: 38, c: 44 }, // Entry mitigation
      { o: 44, h: 55, l: 43, c: 54 },
      { o: 54, h: 61, l: 52, c: 59 },
      { o: 59, h: 67, l: 57, c: 65 },
      { o: 65, h: 72, l: 62, c: 70 },
      { o: 70, h: 79, l: 68, c: 78 },
      { o: 78, h: 84, l: 75, c: 82 },
    ],
    sweepY: 27,
    obTopY: 43,
    obBottomY: 36,
    entryY: 40,
    tpY: 82,
    slY: 29,
  },
};

export function InstitutionalChart() {
  const [selected, setSelected] = useState<'xauusd' | 'eurusd'>('xauusd');
  const [showAnnotations, setShowAnnotations] = useState(true);
  const scenario = SCENARIOS[selected];

  // SVG coordinate space
  const width = 560;
  const height = 310;
  const padX = 28;
  const padY = 24;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const yToPx = (val: number) => padY + plotH - (val / 100) * plotH;
  const candleStep = plotW / scenario.candles.length;

  return (
    <div className="bg-white border border-[#DCE4DE] rounded-[4px] shadow-[0_20px_50px_-24px_rgba(6,44,30,0.16)] overflow-hidden">
      {/* Top Institutional Chart Header */}
      <div className="px-4 sm:px-5 py-3.5 border-b border-[#DCE4DE] bg-[#F7F9F7] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSelected('xauusd')}
            className={`px-2.5 py-1 text-[11px] font-mono font-semibold rounded-[2px] transition-colors cursor-pointer ${
              selected === 'xauusd'
                ? 'bg-[#062C1E] text-white'
                : 'bg-white text-[#4A5D54] border border-[#DCE4DE] hover:border-[#062C1E]/40'
            }`}
          >
            XAU/USD
          </button>
          <button
            type="button"
            onClick={() => setSelected('eurusd')}
            className={`px-2.5 py-1 text-[11px] font-mono font-semibold rounded-[2px] transition-colors cursor-pointer ${
              selected === 'eurusd'
                ? 'bg-[#062C1E] text-white'
                : 'bg-white text-[#4A5D54] border border-[#DCE4DE] hover:border-[#062C1E]/40'
            }`}
          >
            EUR/USD
          </button>
          <span className="hidden sm:inline-block text-[11px] font-mono text-[#4A5D54] ml-1">
            {scenario.timeframe}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowAnnotations((v) => !v)}
          className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#062C1E] hover:text-[#0F5239] px-2 py-1 rounded-[2px] border border-[#DCE4DE] bg-white cursor-pointer"
        >
          {showAnnotations ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          {showAnnotations ? 'Markup On' : 'Clean Chart'}
        </button>
      </div>

      {/* Main SVG Chart Canvas */}
      <div className="relative bg-[#FAFBF9] px-2 pt-3 pb-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto block"
          role="img"
          aria-label={`Institutional trade anatomy for ${scenario.pair}`}
        >
          {/* Subtle Horizontal Grid */}
          {[20, 40, 60, 80].map((level) => (
            <line
              key={level}
              x1={padX}
              x2={width - padX}
              y1={yToPx(level)}
              y2={yToPx(level)}
              stroke="#E3EAE5"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
          ))}

          {/* Institutional Markup Layers */}
          {showAnnotations && (
            <g>
              {/* Order Block Zone */}
              <rect
                x={padX + candleStep * 6.2}
                y={yToPx(scenario.obTopY)}
                width={plotW - candleStep * 6.2}
                height={yToPx(scenario.obBottomY) - yToPx(scenario.obTopY)}
                fill="#0D6B48"
                fillOpacity="0.10"
                stroke="#0D6B48"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <text
                x={width - padX - 6}
                y={yToPx(scenario.obTopY) + 12}
                textAnchor="end"
                className="fill-[#062C1E] font-mono text-[9px] font-semibold"
              >
                INSTITUTIONAL POI / OB
              </text>

              {/* Profit Target Band */}
              <rect
                x={padX + candleStep * 10.6}
                y={yToPx(scenario.tpY)}
                width={candleStep * 7.2}
                height={yToPx(scenario.entryY) - yToPx(scenario.tpY)}
                fill="#10B981"
                fillOpacity="0.11"
              />
              {/* Stop Loss Risk Band */}
              <rect
                x={padX + candleStep * 10.6}
                y={yToPx(scenario.entryY)}
                width={candleStep * 7.2}
                height={yToPx(scenario.slY) - yToPx(scenario.entryY)}
                fill="#BE123C"
                fillOpacity="0.09"
              />

              {/* Take Profit Line */}
              <line
                x1={padX + candleStep * 10.6}
                x2={width - padX}
                y1={yToPx(scenario.tpY)}
                y2={yToPx(scenario.tpY)}
                stroke="#0D6B48"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text
                x={padX + candleStep * 10.8}
                y={yToPx(scenario.tpY) - 5}
                className="fill-[#0D6B48] font-mono text-[9px] font-semibold"
              >
                TP · {scenario.takeProfit} ({scenario.rr})
              </text>

              {/* Liquidity Sweep Marker */}
              <line
                x1={padX + candleStep * 3}
                x2={padX + candleStep * 7.5}
                y1={yToPx(scenario.sweepY)}
                y2={yToPx(scenario.sweepY)}
                stroke="#062C1E"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <text
                x={padX + candleStep * 3}
                y={yToPx(scenario.sweepY) + 12}
                className="fill-[#4A5D54] font-mono text-[9px]"
              >
                SSL SWEEP (INDUCEMENT)
              </text>
            </g>
          )}

          {/* Candlesticks */}
          {scenario.candles.map((c, idx) => {
            const xCenter = padX + idx * candleStep + candleStep / 2;
            const isBull = c.c >= c.o;
            const bodyTop = yToPx(Math.max(c.o, c.c));
            const bodyBottom = yToPx(Math.min(c.o, c.c));
            const bodyH = Math.max(2, bodyBottom - bodyTop);
            const wickTop = yToPx(c.h);
            const wickBottom = yToPx(c.l);
            const candleW = Math.min(12, candleStep * 0.56);

            return (
              <g key={idx}>
                <line
                  x1={xCenter}
                  x2={xCenter}
                  y1={wickTop}
                  y2={wickBottom}
                  stroke={isBull ? '#0B5D3E' : '#1E2924'}
                  strokeWidth="1.3"
                />
                <rect
                  x={xCenter - candleW / 2}
                  y={bodyTop}
                  width={candleW}
                  height={bodyH}
                  fill={isBull ? '#0D6B48' : '#FFFFFF'}
                  stroke={isBull ? '#062C1E' : '#1E2924'}
                  strokeWidth="1.2"
                  rx="0.5"
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Trade Desk Execution Readout */}
      <div className="border-t border-[#DCE4DE] bg-white">
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DCE4DE]">
          <div className="p-3.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#4A5D54]">
              Entry Model
            </div>
            <div className="mt-1 font-mono text-sm font-semibold text-[#062C1E]">
              {scenario.entry}
            </div>
          </div>
          <div className="p-3.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#4A5D54]">
              Invalidation (SL)
            </div>
            <div className="mt-1 font-mono text-sm font-semibold text-[#0B1712]">
              {scenario.stopLoss}
            </div>
          </div>
          <div className="p-3.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#4A5D54]">
              Risk Allocation
            </div>
            <div className="mt-1 font-mono text-sm font-semibold text-[#0B1712]">
              {scenario.riskPct} Equity
            </div>
          </div>
          <div className="p-3.5 bg-[#F2F7F4]">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#0D6B48]">
              Asymmetric R:R
            </div>
            <div className="mt-1 font-mono text-sm font-bold text-[#062C1E]">
              {scenario.rr}
            </div>
          </div>
        </div>
        <div className="px-4 py-2.5 border-t border-[#DCE4DE] bg-[#F7F9F7] flex items-center justify-between gap-3">
          <p className="text-[11px] text-[#4A5D54] leading-snug">
            <span className="font-mono font-semibold text-[#062C1E] uppercase mr-1.5">
              Desk Brief:
            </span>
            {scenario.note}
          </p>
        </div>
      </div>
    </div>
  );
}
