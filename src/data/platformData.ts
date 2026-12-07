export interface TeamMember {
  id: string;
  role: string;
  department: 'CEO' | 'Manager' | 'Secretary' | 'Personal Assistant' | 'Instructors' | 'Media Team';
  name: string;
  bio: string;
  initials: string;
  accent: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-ceo',
    role: 'Founder & Chief Executive Officer',
    department: 'CEO',
    name: 'Hezii_P',
    bio: 'Lead institutional currency strategist and founder of Hezii_P Forex Academy. Established the academy in 2022 to replace retail trading noise with structured, risk-first market education.',
    initials: 'HP',
    accent: 'from-[#062C1E] to-[#0D6B48]',
  },
  {
    id: 'tm-mgr',
    role: 'Academy Operations Manager',
    department: 'Manager',
    name: 'Chinedu Okafor',
    bio: 'Oversees cohort logistics, global student onboarding, campus tour execution, and strategic institutional partnerships.',
    initials: 'CO',
    accent: 'from-[#0B3D2A] to-[#136B4A]',
  },
  {
    id: 'tm-sec',
    role: 'Executive Secretary & Admissions Lead',
    department: 'Secretary',
    name: 'Aisha Bello',
    bio: 'Coordinates student admissions, certificate issuance, scheduling, and official academy correspondence across all cohorts.',
    initials: 'AB',
    accent: 'from-[#0F5239] to-[#10B981]',
  },
  {
    id: 'tm-pa',
    role: 'Personal Assistant to the CEO',
    department: 'Personal Assistant',
    name: 'Tobiloba Adeyemi',
    bio: 'Manages executive desk briefings, private 1-on-1 mentorship scheduling, and high-level partner engagements.',
    initials: 'TA',
    accent: 'from-[#062C1E] to-[#1A5E43]',
  },
  {
    id: 'tm-inst-1',
    role: 'Senior Technical & Price Action Instructor',
    department: 'Instructors',
    name: 'David Mensah',
    bio: 'Leads live London session chart breakdowns, multi-timeframe structure labs, and Module 04–07 practical chart audits.',
    initials: 'DM',
    accent: 'from-[#093424] to-[#0D6B48]',
  },
  {
    id: 'tm-inst-2',
    role: 'Risk Architecture & Prop-Firm Instructor',
    department: 'Instructors',
    name: 'Favour Eze',
    bio: 'Specializes in quantitative position sizing, trading psychology audits, and guiding students through funded account evaluations.',
    initials: 'FE',
    accent: 'from-[#0D4430] to-[#147A54]',
  },
  {
    id: 'tm-media-1',
    role: 'Head of Media & Creative Direction',
    department: 'Media Team',
    name: 'Samuel Osei',
    bio: 'Directs studio course production, campus tour documentaries, live stream engineering, and visual brand storytelling.',
    initials: 'SO',
    accent: 'from-[#062C1E] to-[#235D47]',
  },
  {
    id: 'tm-media-2',
    role: 'Digital Content & Community Producer',
    department: 'Media Team',
    name: 'Zainab Musa',
    bio: 'Produces daily market recap reels, student spotlight interviews, and manages community media across Instagram and Telegram.',
    initials: 'ZM',
    accent: 'from-[#0A3827] to-[#136B4A]',
  },
];

export const COMPANY_MILESTONES = [
  {
    year: '2022',
    title: 'Foundation of Hezii_P Forex Academy',
    detail:
      'Launched with a focused mission: equip everyday African and global traders with disciplined, institutional-grade Forex education free from get-rich-quick hype.',
  },
  {
    year: '2023',
    title: 'Structured 3-Level Syllabus & Live Desk',
    detail:
      'Formalized the 10-module, 43-lesson curriculum from Beginners to Advanced Mastery and introduced weekly London/New York live trading sessions.',
  },
  {
    year: '2024',
    title: 'University Campus Tour Movement Begins',
    detail:
      'Took financial literacy directly to university campuses—hosting packed physical workshops, live chart labs, and student mentorship scholarships.',
  },
  {
    year: '2025 – 2026',
    title: 'Full Digital Ecosystem & Funded Alumni Network',
    detail:
      'Expanded into a complete multi-page educational & fintech platform with signals, QR-verified certificates, risk tools, and a thriving international trading community.',
  },
];

export const CORE_VALUES = [
  {
    code: '01',
    title: 'Capital Preservation First',
    description: 'We teach survival and mathematical risk control before chasing returns.',
  },
  {
    code: '02',
    title: 'Radical Transparency',
    description: 'No doctored screenshots or overnight riches—only verifiable process and honest audits.',
  },
  {
    code: '03',
    title: 'Practical Mentorship',
    description: 'Theory alone fails in live markets. Every student practices with journals, reviews, and live desks.',
  },
  {
    code: '04',
    title: 'Community Elevation',
    description: 'From university campuses to funded desks, we build disciplined, supportive operators.',
  },
];

export interface SignalPlan {
  id: string;
  name: string;
  cadence: string;
  price: string;
  priceUsd: number;
  highlight?: boolean;
  features: string[];
}

export const SIGNAL_PLANS: SignalPlan[] = [
  {
    id: 'sig-monthly',
    name: 'Monthly Desk Signals',
    cadence: 'Billed Monthly · Cancel Anytime',
    price: '$59',
    priceUsd: 59,
    features: [
      '3–5 high-conviction setups weekly (FX Majors & XAU/USD)',
      'Exact Entry price, Stop Loss & multi-tier Take Profit (TP1/TP2/TP3)',
      'Suggested risk-per-trade % & invalidation notes',
      'Instant Telegram VIP channel alerts',
    ],
  },
  {
    id: 'sig-quarterly',
    name: 'Quarterly Institutional Pass',
    cadence: 'Every 3 Months · Best Value',
    price: '$149',
    priceUsd: 149,
    highlight: true,
    features: [
      'Everything in Monthly Desk Signals',
      'Weekly Sunday macro & DXY directional outlook PDF',
      'Live trade management updates (breakeven & partials)',
      'Annotated before-and-after chart breakdowns',
      'Priority Telegram Q&A access',
    ],
  },
  {
    id: 'sig-annual',
    name: 'Annual Pro Desk',
    cadence: 'Full 12 Months · Save 35%',
    price: '$449',
    priceUsd: 449,
    features: [
      'Everything in Quarterly Institutional Pass',
      'Monthly live performance review & Q&A webinar',
      'Complimentary access to Hezii_P Risk Calculator templates',
      'VIP discount on physical summits & seminars',
    ],
  },
];

export const RECENT_SIGNALS = [
  { pair: 'EUR/USD', direction: 'BUY', entry: '1.0815', sl: '1.0785', tp: '1.0905', rr: '1:3.0', result: '+90 pips', status: 'TP Hit' },
  { pair: 'XAU/USD', direction: 'BUY', entry: '2632.00', sl: '2622.00', tp: '2662.00', rr: '1:3.0', result: '+300 pips', status: 'TP Hit' },
  { pair: 'GBP/USD', direction: 'SELL', entry: '1.2740', sl: '1.2770', tp: '1.2650', rr: '1:3.0', result: '+90 pips', status: 'TP Hit' },
  { pair: 'USD/JPY', direction: 'SELL', entry: '153.10', sl: '153.50', tp: '152.10', rr: '1:2.5', result: '-40 pips', status: 'SL Hit' },
  { pair: 'GBP/JPY', direction: 'BUY', entry: '192.20', sl: '191.60', tp: '193.70', rr: '1:2.5', result: '+150 pips', status: 'TP Hit' },
];

export interface AcademyEvent {
  id: string;
  title: string;
  date: string;
  isoDate: string;
  location: string;
  category: 'Summit' | 'Workshop' | 'Webinar' | 'Campus Tour';
  status: 'upcoming' | 'past';
  price: string;
  priceUsd: number;
  seatsTotal: number;
  seatsRemaining: number;
  summary: string;
}

export const INITIAL_EVENTS: AcademyEvent[] = [
  {
    id: 'evt-lagos-summit',
    title: 'Hezii_P Institutional Trading Summit 2027',
    date: 'January 24, 2027 · 10:00 AM WAT',
    isoDate: '2027-01-24T09:00:00Z',
    location: 'Landmark Event Centre, Victoria Island, Lagos + Live Stream',
    category: 'Summit',
    status: 'upcoming',
    price: '$45',
    priceUsd: 45,
    seatsTotal: 500,
    seatsRemaining: 112,
    summary:
      'A full-day physical conference covering 2027 macroeconomic outlooks, live Gold & EUR/USD execution breakdowns, prop-firm risk frameworks, and networking.',
  },
  {
    id: 'evt-prop-workshop',
    title: 'Prop-Firm Passing & Risk Control Live Workshop',
    date: 'February 14, 2027 · 4:00 PM WAT',
    isoDate: '2027-02-14T15:00:00Z',
    location: 'Online Zoom Desk (Interactive Lab)',
    category: 'Workshop',
    status: 'upcoming',
    price: 'Free',
    priceUsd: 0,
    seatsTotal: 300,
    seatsRemaining: 84,
    summary:
      'Live breakdown of drawdown math, daily loss locks, and psychological pacing required to pass modern funded trader evaluations.',
  },
  {
    id: 'evt-abuja-bootcamp',
    title: 'Abuja Executive Price Action Bootcamp',
    date: 'October 18, 2026',
    isoDate: '2026-10-18T09:00:00Z',
    location: 'Transcorp Hilton, Abuja',
    category: 'Workshop',
    status: 'past',
    price: '$35',
    priceUsd: 35,
    seatsTotal: 250,
    seatsRemaining: 0,
    summary:
      'Over 240 traders joined our 2-day intensive covering multi-timeframe structure, liquidity sweeps, and live trade journaling audits.',
  },
  {
    id: 'evt-london-mixer',
    title: 'Hezii_P Global Traders Annual Meetup',
    date: 'July 11, 2026',
    isoDate: '2026-07-11T10:00:00Z',
    location: 'Lagos & Virtual Hybrid',
    category: 'Summit',
    status: 'past',
    price: '$25',
    priceUsd: 25,
    seatsTotal: 400,
    seatsRemaining: 0,
    summary:
      'Celebrated funded alumni milestones, hosted Q&A panels with senior instructors, and awarded 15 full mentorship scholarships.',
  },
];

export const CAMPUS_TOURS = {
  upcoming: [
    {
      id: 'ct-unilag',
      university: 'University of Lagos (UNILAG)',
      city: 'Lagos State',
      date: 'February 6, 2027',
      venue: 'J.F. Ade Ajayi Auditorium',
      expectedAttendees: '1,200+ Students',
      topic: 'Financial Literacy, Risk Management & Digital Career Skills',
    },
    {
      id: 'ct-oau',
      university: 'Obafemi Awolowo University (OAU)',
      city: 'Ile-Ife, Osun State',
      date: 'March 12, 2027',
      venue: 'Oduduwa Hall Amphitheatre',
      expectedAttendees: '950+ Students',
      topic: 'Building Disciplined Income Streams Beyond Graduation',
    },
    {
      id: 'ct-uniben',
      university: 'University of Benin (UNIBEN)',
      city: 'Benin City, Edo State',
      date: 'April 9, 2027',
      venue: 'Akin Deko Main Auditorium',
      expectedAttendees: '1,000+ Students',
      topic: 'Introduction to Global Financial Markets & Trading Psychology',
    },
  ],
  past: [
    {
      id: 'ct-ui',
      university: 'University of Ibadan (UI)',
      date: 'September 2026',
      attendees: '880 Students',
      scholarships: '12 Full Course Scholarships Awarded',
      highlight: 'Packed hall session with live MT5 chart demonstration and risk-sizing Q&A.',
    },
    {
      id: 'ct-covenant',
      university: 'Covenant University',
      date: 'June 2026',
      attendees: '640 Students',
      scholarships: '8 Full Course Scholarships Awarded',
      highlight: 'Interactive finance & FX workshop co-hosted with the Student Finance Society.',
    },
    {
      id: 'ct-lasu',
      university: 'Lagos State University (LASU)',
      date: 'March 2026',
      attendees: '1,050 Students',
      scholarships: '15 Full Course Scholarships Awarded',
      highlight: 'Our largest campus tour kickoff with live student trading plan reviews.',
    },
  ],
  videos: [
    {
      id: 'vid-ct-1',
      title: 'UNILAG & LASU Campus Tour Official Aftermovie',
      duration: '06:42',
      views: '14.2K views',
      summary: 'Highlights from student Q&A, live chart breakdowns, and scholarship presentations.',
    },
    {
      id: 'vid-ct-2',
      title: 'Keynote: Why Financial Literacy Starts in University',
      duration: '18:15',
      views: '9.8K views',
      summary: 'Hezii_P addresses 880 undergraduates at University of Ibadan on risk discipline.',
    },
    {
      id: 'vid-ct-3',
      title: 'Student Interviews: From Campus Tour to Funded Trader',
      duration: '09:30',
      views: '7.4K views',
      summary: 'Three undergraduate alumni share how they balanced lectures with disciplined swing trading.',
    },
  ],
  testimonials: [
    {
      name: 'Ibrahim S.',
      school: '400L Economics, University of Ibadan',
      quote:
        'Before the Hezii_P Campus Tour came to UI, I thought Forex was gambling. The live risk-management demonstration completely shifted my mindset.',
    },
    {
      name: 'Chisom N.',
      school: '300L Accounting, LASU',
      quote:
        'Winning a Beginner Level scholarship at the LASU tour changed my year. I finished all 43 lessons and now journal every single trade calmly.',
    },
    {
      name: 'Emmanuel O.',
      school: 'Final Year Computer Science, Covenant University',
      quote:
        'The professionalism of the Hezii_P team stood out immediately. Real market structure, zero hype, and genuine mentorship.',
    },
  ],
  sponsors: [
    'Hezii_P Capital Foundation',
    'Apex FinTech Africa',
    'Campus Finance Network',
    'Meridian Student Desk',
    'TradeSafe Liquidity Partners',
  ],
};

export interface BlogPost {
  id: string;
  title: string;
  category:
    | 'Educational Articles'
    | 'Trading Psychology'
    | 'Market Updates'
    | 'Forex Tips'
    | 'News'
    | 'Investment Articles';
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
}

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Understanding Supply & Demand Zones vs. Retail Support and Resistance',
    category: 'Educational Articles',
    author: 'Hezii_P Research Desk',
    date: 'December 2, 2026',
    readTime: '6 min read',
    excerpt:
      'Why institutional orders cluster in specific origin zones—and how to stop getting swept out on obvious retail trendlines.',
    content: [
      'Retail traders are commonly taught to draw thin horizontal lines at every historical swing high and swing low. While those levels can react, institutional liquidity frequently sweeps just beyond obvious lines before repricing in the true direction.',
      'Supply and demand zones focus on the origin of aggressive displacement—the last opposing candle before a sharp break of market structure. These zones represent unfilled institutional resting orders.',
      'To apply this cleanly: start on the Daily or H4 chart, mark only fresh zones that caused a clear Break of Structure, and wait for lower-timeframe confirmation before committing 0.5% to 1.0% risk.',
    ],
  },
  {
    id: 'blog-2',
    title: 'How to Eliminate Revenge Trading After a Stop-Loss Hit',
    category: 'Trading Psychology',
    author: 'Favour Eze',
    date: 'November 26, 2026',
    readTime: '5 min read',
    excerpt:
      'A practical 3-step cooldown protocol to protect your equity curve when the market takes you out at stop loss.',
    content: [
      'A single stop-loss rarely blows an account. What destroys trading capital is the emotional sequence that follows: doubling lot size, abandoning the checklist, and forcing an unplanned setup to win money back.',
      'At Hezii_P Forex Academy, every student enforces a mandatory hard daily loss limit (maximum 2R per day) and a 30-minute screen walk-away rule after any losing trade.',
      'Treat every stop-loss as an operating expense of running a trading business. When risk is fixed at 1% or less, a loss is statistically normal and emotionally neutral.',
    ],
  },
  {
    id: 'blog-3',
    title: 'Weekly Macro Outlook: DXY Yield Drivers, EUR/USD & Spot Gold (XAU/USD)',
    category: 'Market Updates',
    author: 'Hezii_P Research Desk',
    date: 'December 5, 2026',
    readTime: '4 min read',
    excerpt:
      'Key liquidity pools and central bank rate expectations heading into the London and New York trading sessions.',
    content: [
      'The US Dollar Index (DXY) enters the week hovering near a key H4 institutional supply zone ahead of upcoming CPI inflation data. Bond yields remain the primary catalyst for intraday USD direction.',
      'On EUR/USD, watch for a clean sweep of Asian session lows before seeking bullish continuation setups toward 1.0920 during the London-New York overlap.',
      'Spot Gold (XAU/USD) continues to respect higher-timeframe bullish order flow, with key demand resting near 2,625. Maintain strict lot sizing due to elevated ATR volatility.',
    ],
  },
  {
    id: 'blog-4',
    title: '5 Position Sizing Mistakes That Fail Prop-Firm Evaluations',
    category: 'Forex Tips',
    author: 'David Mensah',
    date: 'November 19, 2026',
    readTime: '5 min read',
    excerpt:
      'Why risking 2% per trade on a 5% daily drawdown account sets you up for mathematical failure—and how to calibrate properly.',
    content: [
      'Most traders approach a $100,000 funded challenge thinking they have $100,000 to lose. In reality, a 10% maximum drawdown means your true working capital is $10,000.',
      'Risking 0.5% per trade gives you a 20-trade buffer and keeps daily drawdown safely within limits even during normal losing streaks.',
      'Always calculate your exact lot size using stop-loss distance in pips before clicking buy or sell—never trade fixed lot sizes across pairs with different pip values.',
    ],
  },
  {
    id: 'blog-5',
    title: 'Hezii_P Announces 2027 University Campus Tour Across 3 Major Campuses',
    category: 'News',
    author: 'Hezii_P Media Team',
    date: 'December 1, 2026',
    readTime: '3 min read',
    excerpt:
      'Registration is now open for upcoming physical financial literacy workshops at UNILAG, OAU, and UNIBEN.',
    content: [
      'Following packed sessions at University of Ibadan, Covenant University, and LASU in 2026, Hezii_P Forex Academy is expanding our university movement in Q1 2027.',
      'Students attending will experience live market structure workshops, career and financial discipline panels, and have the opportunity to win full Academy Curriculum scholarships.',
      'Seats are free for verified undergraduates with online registration and QR ticket check-in.',
    ],
  },
  {
    id: 'blog-6',
    title: 'Compounding vs. Withdrawing: Building Long-Term Wealth From Trading Profits',
    category: 'Investment Articles',
    author: 'Hezii_P',
    date: 'November 10, 2026',
    readTime: '7 min read',
    excerpt:
      'How professional traders allocate monthly FX payouts into lower-volatility income assets and long-term capital reserves.',
    content: [
      'Active currency trading is a high-skill cash-flow engine, not a place to park 100% of your net worth forever. Disciplined operators separate trading capital from long-term wealth reserves.',
      'A proven institutional framework is the 50/30/20 payout split: 50% reinvested into diversified lower-volatility instruments, 30% retained to scale trading equity, and 20% for personal living expenses.',
      'This structure removes psychological pressure from individual trades because your financial stability is no longer tied to a single week in the markets.',
    ],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus Tour' | 'Summit' | 'Live Desk' | 'Graduation';
  date: string;
  caption: string;
  gradient: string;
}

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'LASU Campus Tour Main Hall',
    category: 'Campus Tour',
    date: 'March 2026',
    caption: 'Over 1,050 undergraduates packed the auditorium for live Forex literacy & risk management.',
    gradient: 'from-[#062C1E] via-[#0B4631] to-[#10B981]',
  },
  {
    id: 'gal-2',
    title: 'Abuja Executive Bootcamp',
    category: 'Summit',
    date: 'October 2026',
    caption: 'Live H4/M15 chart markups and Q&A during the 2-day intensive at Transcorp Hilton.',
    gradient: 'from-[#041D14] via-[#0F5239] to-[#34D399]',
  },
  {
    id: 'gal-3',
    title: 'University of Ibadan Scholarship Awards',
    category: 'Campus Tour',
    date: 'September 2026',
    caption: '12 undergraduate attendees awarded full Hezii_P Academy scholarships on stage.',
    gradient: 'from-[#093424] via-[#136B4A] to-[#6EE7B7]',
  },
  {
    id: 'gal-4',
    title: 'London Session Live Trading Desk',
    category: 'Live Desk',
    date: 'November 2026',
    caption: 'Executive Cohort students auditing EUR/USD & XAU/USD entries in real time.',
    gradient: 'from-[#062C1E] via-[#0D3B2B] to-[#059669]',
  },
  {
    id: 'gal-5',
    title: 'Cohort V Graduation & Certificate Ceremony',
    category: 'Graduation',
    date: 'August 2026',
    caption: 'Graduating operators receiving QR-verified Hezii_P Master Trader certificates.',
    gradient: 'from-[#041D14] via-[#0B3D2A] to-[#10B981]',
  },
  {
    id: 'gal-6',
    title: 'Covenant University Finance Workshop',
    category: 'Campus Tour',
    date: 'June 2026',
    caption: 'Interactive panel on trading psychology and building disciplined financial habits.',
    gradient: 'from-[#072B1E] via-[#115E42] to-[#34D399]',
  },
];

export interface CourseVideo {
  id: string;
  levelId: string;
  title: string;
  module: string;
  duration: string;
  instructor: string;
}

export const INITIAL_VIDEOS: CourseVideo[] = [
  { id: 'v-1', levelId: 'beginner', title: 'Lesson 01: Introduction to Forex Trading & Market Participants', module: 'Module 01', duration: '24:10', instructor: 'Hezii_P' },
  { id: 'v-2', levelId: 'beginner', title: 'Lesson 07: Exact Lot Size & Position Sizing Formula', module: 'Module 02', duration: '31:45', instructor: 'Favour Eze' },
  { id: 'v-3', levelId: 'beginner', title: 'Lesson 10: Complete MT4 & MT5 Execution Walkthrough', module: 'Module 03', duration: '28:20', instructor: 'David Mensah' },
  { id: 'v-4', levelId: 'beginner', title: 'Lesson 16: Mapping Institutional Supply & Demand Levels', module: 'Module 04', duration: '36:05', instructor: 'Hezii_P' },
  { id: 'v-5', levelId: 'intermediate', title: 'Lesson 21: High-Probability Trend Following Strategies', module: 'Module 05', duration: '41:15', instructor: 'David Mensah' },
  { id: 'v-6', levelId: 'intermediate', title: 'Lesson 27: Risk-Reward Ratios & Expectancy Math', module: 'Module 06', duration: '29:50', instructor: 'Favour Eze' },
  { id: 'v-7', levelId: 'advanced', title: 'Lesson 35: Emotional Control & Execution Discipline', module: 'Module 08', duration: '34:00', instructor: 'Hezii_P' },
  { id: 'v-8', levelId: 'advanced', title: 'Lesson 42: How to Pass & Scale Prop Firm Accounts', module: 'Module 09', duration: '46:30', instructor: 'Hezii_P' },
];

export const DOWNLOAD_MATERIALS = [
  { id: 'dl-1', title: 'Hezii_P Complete 43-Lesson Syllabus & Study Roadmap', format: 'PDF · 2.4 MB', category: 'Curriculum' },
  { id: 'dl-2', title: 'Institutional Lot Size & Risk Management Calculator', format: 'XLSX · 420 KB', category: 'Tools' },
  { id: 'dl-3', title: 'Professional Trade Journal & Equity Tracker Template', format: 'XLSX · 680 KB', category: 'Journal' },
  { id: 'dl-4', title: 'Candlestick & Chart Patterns Visual Field Guide', format: 'PDF · 5.1 MB', category: 'Playbook' },
  { id: 'dl-5', title: 'Prop-Firm Evaluation Risk & Drawdown Blueprint', format: 'PDF · 1.8 MB', category: 'Advanced' },
  { id: 'dl-6', title: 'Module 10 Final Project: Trading Plan Template', format: 'DOCX · 310 KB', category: 'Capstone' },
];

export const LIVE_CLASSES = [
  { id: 'lc-1', title: 'Sunday Institutional Macro & Weekly Outlook', schedule: 'Sundays · 7:00 PM WAT', host: 'Hezii_P', status: 'Live Weekly' },
  { id: 'lc-2', title: 'London Session Live Execution & Liquidity Breakdown', schedule: 'Tuesdays · 8:00 AM WAT', host: 'David Mensah', status: 'Upcoming' },
  { id: 'lc-3', title: 'New York Session Live Chart & Journal Audit', schedule: 'Thursdays · 1:30 PM WAT', host: 'Favour Eze', status: 'Upcoming' },
];

export interface CertificateRecord {
  id: string;
  studentName: string;
  courseTitle: string;
  issueDate: string;
  grade: string;
  status: 'Verified' | 'Revoked';
}

export const INITIAL_CERTIFICATES: CertificateRecord[] = [
  {
    id: 'HZP-2026-8841',
    studentName: 'Tunde Adeyemi',
    courseTitle: 'Hezii_P Master Trader Program (Levels 01 – 03)',
    issueDate: 'November 14, 2026',
    grade: 'Distinction (96%)',
    status: 'Verified',
  },
  {
    id: 'HZP-2026-7420',
    studentName: 'Amara Okafor',
    courseTitle: 'Executive Cohort Mentorship & Risk Architecture',
    issueDate: 'September 28, 2026',
    grade: 'Distinction (94%)',
    status: 'Verified',
  },
  {
    id: 'HZP-2026-5109',
    studentName: 'Daniel K. Mensah',
    courseTitle: 'Intermediate Level Courses (Modules 05 – 07)',
    issueDate: 'August 05, 2026',
    grade: 'Merit (89%)',
    status: 'Verified',
  },
];
