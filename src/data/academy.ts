export const SITE_CONFIG = {
  brandName: 'Hezii P Forex Academy',
  shortName: 'HEZII P',
  tagline: 'Institutional Currency & Gold Trading Education',
  cohortLabel: 'Q1 / Q2 Cohort Intake Open',
  email: 'admissions@heziipforex.com',
  deskHours: 'London & New York Sessions (07:00 – 17:00 UTC)',
  location: 'Global Online Desk · Physical Workshops by Cohort',
  socials: {
    telegram: 'https://t.me/heziipforexacademy',
    instagram: 'https://instagram.com/heziipforex',
    youtube: 'https://youtube.com/@heziipforex',
    x: 'https://x.com/heziipforex',
  },
} as const;

export interface MarketInstrument {
  symbol: string;
  name: string;
  bid: number;
  decimals: number;
  changePct: number;
  spreadPips: number;
}

export const INITIAL_INSTRUMENTS: MarketInstrument[] = [
  { symbol: 'EUR/USD', name: 'Euro / US Dollar', bid: 1.0842, decimals: 4, changePct: 0.24, spreadPips: 0.2 },
  { symbol: 'GBP/USD', name: 'British Pound / USD', bid: 1.2685, decimals: 4, changePct: 0.31, spreadPips: 0.4 },
  { symbol: 'XAU/USD', name: 'Spot Gold / USD', bid: 2648.40, decimals: 2, changePct: 0.68, spreadPips: 1.2 },
  { symbol: 'USD/JPY', name: 'US Dollar / Yen', bid: 152.34, decimals: 2, changePct: -0.19, spreadPips: 0.3 },
  { symbol: 'GBP/JPY', name: 'Pound / Japanese Yen', bid: 193.24, decimals: 2, changePct: 0.12, spreadPips: 0.9 },
  { symbol: 'USD/CHF', name: 'US Dollar / Franc', bid: 0.8816, decimals: 4, changePct: -0.14, spreadPips: 0.4 },
  { symbol: 'DXY', name: 'US Dollar Index', bid: 104.28, decimals: 2, changePct: -0.21, spreadPips: 0.1 },
];

export interface MethodologyPillar {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  principles: string[];
  metricLabel: string;
  metricValue: string;
}

export const METHODOLOGY_PILLARS: MethodologyPillar[] = [
  {
    id: 'structure',
    code: '01 / STRUCTURE',
    title: 'Institutional Market Structure & Liquidity',
    subtitle: 'Reading order flow beyond retail indicators.',
    description:
      'Markets do not move randomly—they seek liquidity. We train traders to map multi-timeframe market structure, identify resting buy-side and sell-side liquidity pools, and align execution with institutional order blocks rather than lagging retail signals.',
    principles: [
      'Higher-timeframe narrative framing (Weekly, Daily, H4 bias)',
      'Liquidity sweeps, inducement zones, and structural break validation',
      'Premium vs. discount pricing arrays for asymmetric entries',
    ],
    metricLabel: 'Primary Focus Pairs',
    metricValue: 'EUR/USD · GBP/USD · XAU/USD',
  },
  {
    id: 'macro',
    code: '02 / MACRO',
    title: 'Macroeconomic & Fundamental Alignment',
    subtitle: 'Understanding why capital reprices.',
    description:
      'Technical setups fail when they collide with central bank policy shifts. Our framework integrates interest rate differentials, CPI/NFP inflation prints, central bank guidance, and yield curves so you trade with the dominant macro current.',
    principles: [
      'Central bank monetary policy divergence (Fed, ECB, BoE, BoJ)',
      'High-impact calendar navigation and volatility risk windows',
      'Intermarket correlation across DXY, US10Y yields, and Spot Gold',
    ],
    metricLabel: 'Weekly Desk Briefings',
    metricValue: 'Pre-London & NY Open',
  },
  {
    id: 'risk',
    code: '03 / CAPITAL',
    title: 'Quantitative Position Sizing & Risk Architecture',
    subtitle: 'Survival is the prerequisite to compounding.',
    description:
      'Consistent profitability is engineered through strict mathematical risk controls. Every student masters lot size calibration across standard, mini, and micro contracts, dynamic drawdown protocols, and expectancy modeling before scaling capital.',
    principles: [
      'Fixed fractional risk (0.5%–1.0% per position) with hard daily loss limits',
      'Exact pip-value and lot-size computation across FX majors & Gold',
      'Asymmetric R-multiple management and structured partial scaling',
    ],
    metricLabel: 'Target Risk Protocol',
    metricValue: '≤ 1.0% Risk · Min 1:2.5 R:R',
  },
  {
    id: 'execution',
    code: '04 / PSYCHOLOGY',
    title: 'Execution Discipline & Performance Auditing',
    subtitle: 'Removing discretion through repeatable checklists.',
    description:
      'Even a positive-expectancy edge collapses under impulsive execution. We enforce institutional trade journaling, pre-session checklists, and post-session equity reviews to build calm, process-driven operators ready for funded accounts.',
    principles: [
      'Rule-based pre-trade verification and invalidation criteria',
      'Statistical trade journaling (MAE/MFE, session win rates, rule adherence)',
      'Prop-firm evaluation pacing and live capital transition frameworks',
    ],
    metricLabel: 'Audit Cadence',
    metricValue: 'Weekly Desk Review',
  },
];

export interface CurriculumPhase {
  phase: string;
  duration: string;
  title: string;
  level: string;
  summary: string;
  modules: {
    code: string;
    name: string;
    topics: string[];
  }[];
}

export const CURRICULUM_PHASES: CurriculumPhase[] = [
  {
    phase: 'Phase 01',
    duration: 'Weeks 1 – 2',
    title: 'Market Mechanics & Capital Foundations',
    level: 'Foundational',
    summary:
      'Eliminate misconceptions and establish professional operational literacy across currency pairs, market sessions, broker execution mechanics, and precise lot sizing.',
    modules: [
      {
        code: 'M1.1',
        name: 'Foreign Exchange Architecture',
        topics: ['Interbank liquidity & market participants', 'Major, minor & Gold (XAU/USD) characteristics', 'Session overlaps: Asia, London, New York'],
      },
      {
        code: 'M1.2',
        name: 'Lot Sizing, Pips & Margin Mechanics',
        topics: ['Standard, mini, micro & nano lot precision', 'Calculating exact pip value across quote currencies', 'Leverage, margin calls & swap management'],
      },
      {
        code: 'M1.3',
        name: 'Execution Infrastructure',
        topics: ['Order types: market, limit, stop & OCO brackets', 'Spreads, slippage & institutional broker selection', 'Charting workspace & TradingView configuration'],
      },
    ],
  },
  {
    phase: 'Phase 02',
    duration: 'Weeks 3 – 5',
    title: 'Institutional Technical Analysis & Price Action',
    level: 'Intermediate',
    summary:
      'Build a clean, uncluttered price-action lens rooted in market structure, liquidity engineering, key supply/demand zones, and multi-timeframe alignment.',
    modules: [
      {
        code: 'M2.1',
        name: 'Multi-Timeframe Market Structure',
        topics: ['Swing structure vs. internal structure mapping', 'Break of Structure (BOS) & Change of Character', 'Top-down narrative from Weekly down to M15'],
      },
      {
        code: 'M2.2',
        name: 'Liquidity & Price Delivery',
        topics: ['External vs. internal liquidity pools', 'Stop hunts, inducement traps & session sweeps', 'Imbalances, Fair Value Gaps & high-probability POIs'],
      },
      {
        code: 'M2.3',
        name: 'Candlestick Anatomy & Entry Confirmation',
        topics: ['Institutional displacement vs. retail noise', 'Refined entry triggers on LTF without over-optimizing', 'Dynamic invalidation & structural stop placement'],
      },
    ],
  },
  {
    phase: 'Phase 03',
    duration: 'Weeks 6 – 8',
    title: 'Macro Catalysts, Risk Engineering & Strategy',
    level: 'Advanced',
    summary:
      'Synthesize fundamental drivers with quantitative risk management to assemble a documented, backtested trading playbook tailored to your schedule.',
    modules: [
      {
        code: 'M3.1',
        name: 'Macroeconomic Drivers & News Risk',
        topics: ['Reading CPI, NFP, GDP & central bank rate decisions', 'DXY & bond yield correlation with EUR/USD & Gold', 'Navigating high-impact volatility windows safely'],
      },
      {
        code: 'M3.2',
        name: 'Institutional Risk & Drawdown Control',
        topics: ['Position sizing models & expectancy math', 'Drawdown recovery tiers & daily equity locks', 'Trade management: breakeven rules & scaling out'],
      },
      {
        code: 'M3.3',
        name: 'Playbook Construction & Backtesting',
        topics: ['Defining 2–3 A+ setups with strict entry checklists', '100-trade statistical backtesting protocol', 'Building a personal operational trading plan'],
      },
    ],
  },
  {
    phase: 'Phase 04',
    duration: 'Weeks 9 – 12',
    title: 'Live Desk Execution & Funded Readiness',
    level: 'Mastery',
    summary:
      'Transition from theory to live execution alongside Hezii P mentors during London and New York sessions, culminating in rigorous journal audits and capital scaling.',
    modules: [
      {
        code: 'M4.1',
        name: 'Live Market Breakdown & Execution',
        topics: ['Weekly Sunday institutional market outlook', 'Live London & New York killzone sessions', 'Real-time case studies on EUR/USD, GBP/USD & XAU/USD'],
      },
      {
        code: 'M4.2',
        name: 'Psychology & Behavioral Auditing',
        topics: ['Eliminating FOMO, revenge trading & hesitation', 'Weekly mentor review of student trade journals', 'Consistency scorecards & equity curve analysis'],
      },
      {
        code: 'M4.3',
        name: 'Scaling Capital & Prop Firm Protocols',
        topics: ['Passing funded evaluations without over-leveraging', 'Managing live personal & funded accounts long-term', 'Compounding & payout withdrawal discipline'],
      },
    ],
  },
];

export interface MentorshipTier {
  id: string;
  code: string;
  name: string;
  audience: string;
  price: string;
  cadence: string;
  highlight?: boolean;
  description: string;
  deliverables: string[];
  ctaLabel: string;
}

export const MENTORSHIP_TIERS: MentorshipTier[] = [
  {
    id: 'foundations',
    code: 'TIER 01',
    name: 'Academy Curriculum',
    audience: 'Self-Directed Traders',
    price: '$249',
    cadence: 'One-time enrollment · Lifetime access',
    description:
      'The complete Hezii P institutional syllabus, structured workbooks, and quantitative risk templates for disciplined independent study.',
    deliverables: [
      'Full 4-Phase HD curriculum (48+ structured lessons)',
      'Downloadable Hezii P Institutional Playbook & PDFs',
      'Lot-size, risk & journal spreadsheets',
      'Recorded trade breakdown archive (FX & XAU/USD)',
      'Private student community forum access',
    ],
    ctaLabel: 'Enroll in Curriculum',
  },
  {
    id: 'cohort',
    code: 'TIER 02 · MOST SELECTED',
    name: 'Executive Cohort Mentorship',
    audience: 'Active Traders Seeking Consistency',
    price: '$599',
    cadence: '12-Week Live Cohort · Capped at 35 seats',
    highlight: true,
    description:
      'Direct structured mentorship combining the complete syllabus with live London/NY trading sessions, weekly macro outlooks, and graded journal audits.',
    deliverables: [
      'Everything in Academy Curriculum',
      '3× weekly live market analysis & execution sessions',
      'Direct mentor feedback on your weekly trade journal',
      'Real-time institutional desk watchlists & setup alerts',
      'Prop-firm evaluation risk blueprint & accountability',
      'Certificate of Completion upon playbook audit',
    ],
    ctaLabel: 'Apply for Next Cohort',
  },
  {
    id: 'private-desk',
    code: 'TIER 03 · BY APPLICATION',
    name: 'Private Desk 1-on-1',
    audience: 'Dedicated Operators & High-Capital Traders',
    price: '$1,450',
    cadence: '16-Week Private Mentorship · Limited intake',
    description:
      'Bespoke one-on-one instruction directly with Hezii P. Tailored strategy architecture, private live execution calls, and direct desk communication.',
    deliverables: [
      'Everything in Executive Cohort Mentorship',
      'Weekly private 1-on-1 coaching & chart audit calls',
      'Custom trading plan built around your schedule & capital',
      'Direct private Telegram/WhatsApp desk access',
      '6-month extended post-mentorship performance check-ins',
    ],
    ctaLabel: 'Request Private Interview',
  },
];

export interface StudentCase {
  id: string;
  name: string;
  role: string;
  location: string;
  cohort: string;
  focus: string;
  quote: string;
  outcomeLabel: string;
  outcomeValue: string;
}

export const STUDENT_CASES: StudentCase[] = [
  {
    id: 'case-01',
    name: 'Tunde A.',
    role: 'Independent FX Trader',
    location: 'Lagos, NG',
    cohort: 'Cohort IV Graduate',
    focus: 'EUR/USD & GBP/USD',
    quote:
      'Before Hezii P, I jumped between five indicator strategies and blew two accounts over-leveraging Gold. The Phase 1 lot-sizing framework and top-down structure completely slowed my decision-making down. I now take 3–4 planned trades a week with calm execution.',
    outcomeLabel: 'Milestone Achieved',
    outcomeValue: '$100K Funded Account · 0.75% Risk',
  },
  {
    id: 'case-02',
    name: 'Daniel K.',
    role: 'Software Engineer & Swing Trader',
    location: 'London, UK',
    cohort: 'Cohort V Graduate',
    focus: 'XAU/USD & Major Crosses',
    quote:
      'What separates Hezii P Forex Academy is honesty. There is zero get-rich-quick hype—just clean market structure, macro awareness, and ruthless journaling. Fitting trading around my full-time job finally became realistic once I learned H4/M15 alignment.',
    outcomeLabel: 'Milestone Achieved',
    outcomeValue: '4 Consecutive Green Months',
  },
  {
    id: 'case-03',
    name: 'Amara O.',
    role: 'Full-Time Currency Trader',
    location: 'Johannesburg, ZA',
    cohort: 'Private Desk Alumna',
    focus: 'London Session Majors',
    quote:
      'The weekly journal audits exposed every psychological leak in my trading. Having a mentor point out exactly where I entered early before liquidity was swept saved me years of trial and error. Truly institutional standards.',
    outcomeLabel: 'Milestone Achieved',
    outcomeValue: '2.8R Average Winner · Audited',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do I need prior trading experience before enrolling?',
    answer:
      'No. Phase 01 starts from first principles—covering currency market mechanics, lot sizes, pip calculations, and order execution—before progressing into institutional market structure, macroeconomic drivers, and live session execution.',
  },
  {
    question: 'Is Hezii P Forex Academy a signal group or an education platform?',
    answer:
      'We are strictly an education and mentorship academy. While Executive Cohort and Private Desk members receive weekly institutional watchlists and live desk breakdowns, our mission is to make you an independent, self-sufficient trader who never relies blindly on third-party signals.',
  },
  {
    question: 'Which markets and pairs does the curriculum focus on?',
    answer:
      'The methodology applies to any liquid financial market, with primary live-desk focus on major FX pairs (EUR/USD, GBP/USD, USD/JPY, GBP/JPY) and Spot Gold (XAU/USD) during the London and New York sessions.',
  },
  {
    question: 'How much time per week is required during the Executive Cohort?',
    answer:
      'Plan for 5 to 7 hours per week: 2–3 hours for structured curriculum study and backtesting, plus 3 live desk sessions (all recorded in HD if you work full-time or live in a different time zone).',
  },
  {
    question: 'Does the academy prepare students for proprietary trading firm evaluations?',
    answer:
      'Yes. Phase 03 and Phase 04 specifically address drawdown math, consistency rules, and risk-per-trade pacing designed to help traders navigate modern prop-firm evaluations responsibly without gambling.',
  },
  {
    question: 'Can I upgrade from the Academy Curriculum to Live Mentorship later?',
    answer:
      'Yes. Enrolled Academy Curriculum students may apply their full tuition toward the next open Executive Cohort seat within 6 months of enrollment.',
  },
];
