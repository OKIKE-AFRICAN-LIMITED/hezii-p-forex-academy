export const SITE_CONFIG = {
  brandName: 'Hezii_P Forex Academy',
  shortName: 'HEZII_P',
  foundedYear: 2022,
  tagline: 'Institutional Currency, Mentorship & Trading Education Ecosystem',
  cohortLabel: 'Q1 / Q2 Cohort Intake Open',
  email: 'admissions@heziipforex.com',
  phone: '09122788888',
  phoneHref: 'tel:+2349122788888',
  whatsappUrl: 'https://wa.me/2349122788888',
  whatsappLabel: 'Message Hezii_P Forex Academy on WhatsApp',
  officeAddress: 'Suite 402, Institutional Trading Plaza, Victoria Island, Lagos, Nigeria',
  deskHours: 'Mon – Fri: 08:00 – 18:00 WAT · London & NY Live Desk',
  location: 'Global Online Desk · Physical Workshops & Campus Tours',
  socials: {
    telegram: 'https://t.me/hezii_pfxcommunity',
    instagram: 'https://www.instagram.com/iamhezii_p?igsh=MTE3djczazR0MG8zdQ==',
    whatsapp: 'https://wa.me/2349122788888',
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

export interface CurriculumLesson {
  number: number;
  title: string;
}

export interface CurriculumModule {
  code: string;
  name: string;
  lessons: CurriculumLesson[];
}

export interface CurriculumLevel {
  id: string;
  code: string;
  title: string;
  moduleRange: string;
  lessonRange: string;
  lessonCount: number;
  duration: string;
  price: string;
  priceUsd: number;
  summary: string;
  overview: string;
  requirements: string[];
  benefits: string[];
  modules: CurriculumModule[];
}

export const CURRICULUM_LEVELS: CurriculumLevel[] = [
  {
    id: 'beginner',
    code: 'Level 01',
    title: 'Beginners Level Courses',
    moduleRange: 'Modules 1 – 4',
    lessonRange: 'Lessons 01 – 19',
    lessonCount: 19,
    duration: '4 Weeks (Self-Paced or Cohort)',
    price: '$149',
    priceUsd: 149,
    summary:
      'Build rock-solid market literacy from first principles—covering Forex market structure, pips, lot sizing, leverage, MT4/MT5 execution, and core technical analysis.',
    overview:
      'Designed for complete newcomers and self-taught traders who want to eliminate guesswork. You will master currency mechanics, broker platforms (MT4/MT5), and institutional chart reading from the ground up.',
    requirements: [
      'No prior trading or finance background required',
      'Laptop, tablet, or smartphone with internet access',
      'Willingness to dedicate 4–5 hours per week to practice',
    ],
    benefits: [
      'Lifetime access to all 19 structured HD video lessons',
      'MT4/MT5 setup templates & TradingView workspace presets',
      'Downloadable Pips, Lot Size & Margin cheat sheets',
      'Access to Hezii_P Beginner Student Community & Q&A',
      'Verified Level 01 Certificate of Completion',
    ],
    modules: [
      {
        code: 'Module 01',
        name: 'Introduction to Forex',
        lessons: [
          { number: 1, title: 'Introduction to Forex Trading' },
          { number: 2, title: 'History of Forex' },
          { number: 3, title: 'Types of Forex Markets' },
          { number: 4, title: 'Forex Market Structure' },
        ],
      },
      {
        code: 'Module 02',
        name: 'Trading Basics',
        lessons: [
          { number: 5, title: 'Currency Pairs' },
          { number: 6, title: 'Pips and Pipettes' },
          { number: 7, title: 'Lot Size and Position Sizing' },
          { number: 8, title: 'Margin and Leverage' },
        ],
      },
      {
        code: 'Module 03',
        name: 'Trading Platforms and Tools',
        lessons: [
          { number: 9, title: 'Introduction to MetaTrader 4 (MT4) and MetaTrader 5 (MT5)' },
          { number: 10, title: 'How to Use MT4 and MT5' },
          { number: 11, title: 'Other Trading Platforms and Tools' },
        ],
      },
      {
        code: 'Module 04',
        name: 'Technical Analysis',
        lessons: [
          { number: 12, title: 'Introduction to Technical Analysis' },
          { number: 13, title: 'Chart Types and Time Frames' },
          { number: 14, title: 'Trend Lines and Trend Channels' },
          { number: 15, title: 'Support and Resistance Levels' },
          { number: 16, title: 'Supply and Demand Levels' },
          { number: 17, title: 'Candlesticks' },
          { number: 18, title: 'Zones' },
          { number: 19, title: 'Breakout / Pullbacks' },
        ],
      },
    ],
  },
  {
    id: 'intermediate',
    code: 'Level 02',
    title: 'Intermediate Level Courses',
    moduleRange: 'Modules 5 – 7',
    lessonRange: 'Lessons 20 – 33',
    lessonCount: 14,
    duration: '4 Weeks (Strategy & Risk Lab)',
    price: '$249',
    priceUsd: 249,
    summary:
      'Transition from foundational chart reading into structured trading strategies, disciplined risk management, and high-probability price patterns and key levels.',
    overview:
      'Built for traders who understand the basics yet struggle with consistency. Learn trend-following, range, scalping, day, and swing strategies backed by institutional risk-reward engineering.',
    requirements: [
      'Completion of Level 01 or basic knowledge of MT4/MT5 & candlesticks',
      'Demo trading account for guided strategy execution drills',
      'Commitment to journaling every practice trade',
    ],
    benefits: [
      'Complete 14-lesson Intermediate Strategy & Risk curriculum',
      'Hezii_P Institutional Risk & Position Sizing Excel workbook',
      'Annotated Candlestick & Chart Pattern visual playbook (PDF)',
      'Weekly recorded London & New York chart breakdown sessions',
      'Verified Level 02 Certificate of Completion',
    ],
    modules: [
      {
        code: 'Module 05',
        name: 'Trading Strategies',
        lessons: [
          { number: 20, title: 'Introduction to Trading Strategies' },
          { number: 21, title: 'Trend Following Strategies' },
          { number: 22, title: 'Range Trading Strategies' },
          { number: 23, title: 'Scalping Strategies' },
          { number: 24, title: 'Day Trading Strategies' },
          { number: 25, title: 'Swing Trading Strategies' },
        ],
      },
      {
        code: 'Module 06',
        name: 'Risk Management',
        lessons: [
          { number: 26, title: 'Introduction to Risk Management' },
          { number: 27, title: 'Position Sizing and Risk-Reward Ratios' },
          { number: 28, title: 'Stop-Loss and Take-Profit Orders' },
          { number: 29, title: 'Risk Management Strategies' },
        ],
      },
      {
        code: 'Module 07',
        name: 'Advanced Trading Topics',
        lessons: [
          { number: 30, title: 'Candlestick Patterns' },
          { number: 31, title: 'Chart Patterns' },
          { number: 32, title: 'Psychology Levels' },
          { number: 33, title: 'Key Levels' },
        ],
      },
    ],
  },
  {
    id: 'advanced',
    code: 'Level 03',
    title: 'Advanced Level Courses',
    moduleRange: 'Modules 8 – 10',
    lessonRange: 'Lessons 34 – 43',
    lessonCount: 10,
    duration: '4 Weeks + Capstone Playbook Review',
    price: '$399',
    priceUsd: 399,
    summary:
      'Master trading psychology, advanced risk architecture, account scaling, investor and prop-firm trading protocols, and graduate with a complete personal trading plan.',
    overview:
      'Our flagship mastery track preparing serious operators for live capital scaling, prop-firm evaluations, and managing investor funds—culminating in a mentor-graded Final Project.',
    requirements: [
      'Completion of Level 02 or minimum 3 months active chart experience',
      'Trading journal with at least 20 historical demo or live trades',
      'Readiness to complete and defend the Module 10 Final Project',
    ],
    benefits: [
      'All 10 Advanced Mastery lessons + Prop Firm Blueprint',
      'Small-account scaling roadmap & investor capital pitch templates',
      'Direct instructor audit on your Module 10 Trading Plan',
      'Priority access to Hezii_P Live Execution Desk & Alumni Network',
      'Verified Hezii_P Master Trader Certificate (QR-Verifiable)',
    ],
    modules: [
      {
        code: 'Module 08',
        name: 'Trading Psychology',
        lessons: [
          { number: 34, title: 'Introduction to Trading Psychology' },
          { number: 35, title: 'Emotional Control and Discipline' },
          { number: 36, title: 'Risk Tolerance and Confidence' },
          { number: 37, title: 'Mindset and Motivation' },
        ],
      },
      {
        code: 'Module 09',
        name: 'Advanced Risk Management & Trading Strategies',
        lessons: [
          { number: 38, title: 'Advanced Risk Management Strategies' },
          { number: 39, title: 'Advanced Trading Strategies' },
          { number: 40, title: 'How to Scale Up Small Accounts' },
          { number: 41, title: 'How to Trade for Investors and Firms' },
          { number: 42, title: 'How to Trade Prop Firms' },
        ],
      },
      {
        code: 'Module 10',
        name: 'Final Project',
        lessons: [
          { number: 43, title: 'Final Project: Develop a Trading Plan and Strategy' },
        ],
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
      'Full 3-Level HD curriculum (10 modules · 43 lessons)',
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
      'Before Hezii P, I jumped between five indicator strategies and blew two accounts over-leveraging Gold. The Module 2 lot-sizing framework and top-down structure completely slowed my decision-making down. I now take 3–4 planned trades a week with calm execution.',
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
      'No. The Beginners Level (Modules 1–4) starts from first principles—covering Forex market structure, currency pairs, pips, lot sizing, leverage, MT4/MT5 platforms, and core technical analysis—before progressing through Intermediate strategies and Advanced mastery.',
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
      'Yes. The Advanced Level (Modules 8–10) specifically covers trading psychology, scaling small accounts, trading for investors and firms, prop-firm protocols, and a final project where you build your own complete trading plan and strategy.',
  },
  {
    question: 'Can I upgrade from the Academy Curriculum to Live Mentorship later?',
    answer:
      'Yes. Enrolled Academy Curriculum students may apply their full tuition toward the next open Executive Cohort seat within 6 months of enrollment.',
  },
];
