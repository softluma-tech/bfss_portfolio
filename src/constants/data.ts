// ═══════════════════════════════════════════
// Data Constants — BFSS Tamil
// ═══════════════════════════════════════════

import type {
  Statistic,
  MarketCard,
  StrategyItem,
  ServiceCard,
  CommunityPlatform,
  Testimonial,
  FAQItem,
  TimelineEvent,
} from "@/types";

// ── Hero Statistics ──────────────────────
export const HERO_STATS: Statistic[] = [
  { value: 7, suffix: "+", label: "Years Experience" },
  { value: 15, suffix: "K+", label: "Community Members" },
  { value: 92, suffix: "%", label: "Win Rate" },
  { value: 500, suffix: "+", label: "Students Mentored" },
];

// ── About — Timeline ──────────────────────
export const TIMELINE: TimelineEvent[] = [
  {
    year: "2017",
    title: "The Beginning",
    description:
      "Started exploring financial markets with a deep curiosity for price action and market structure. Committed to understanding the fundamentals of risk and reward.",
  },
  {
    year: "2019",
    title: "Strategy Refinement",
    description:
      "Developed a proprietary trading methodology combining price action, supply & demand zones, and disciplined risk management. Began achieving consistent results.",
  },
  {
    year: "2021",
    title: "Community Launch",
    description:
      "Founded the BFSS Tamil community to share insights, strategies, and education with aspiring traders worldwide. Grew to thousands of active members.",
  },
  {
    year: "2023",
    title: "Premium Mentorship",
    description:
      "Launched comprehensive mentorship programs and live trading sessions, helping hundreds of students develop their own profitable trading systems.",
  },
  {
    year: "2025",
    title: "Global Recognition",
    description:
      "Expanded into a full-scale trading education brand with courses, VIP signals, and a thriving international community of disciplined traders.",
  },
];

// ── Markets ──────────────────────
export const MARKETS: MarketCard[] = [
  {
    title: "Currency Pairs",
    description:
      "Trade major, minor, and exotic currency pairs with precise entry and exit strategies. We focus on high-liquidity pairs for consistent opportunities.",
    icon: "DollarSign",
    schedule: "24/5 — Sunday 5 PM to Friday 5 PM EST",
    riskLevel: "Medium",
    opportunities: [
      "EUR/USD, GBP/USD, USD/JPY",
      "High liquidity & tight spreads",
      "Clear technical patterns",
      "Multiple session opportunities",
    ],
  },
  {
    title: "Commodities",
    description:
      "Capitalize on gold, silver, and oil movements using supply & demand analysis. Commodities offer excellent volatility for binary options trading.",
    icon: "Gem",
    schedule: "Market hours vary by commodity",
    riskLevel: "Medium",
    opportunities: [
      "Gold (XAU/USD), Silver, Oil",
      "Safe-haven volatility",
      "Macro-driven trends",
      "Strong technical setups",
    ],
  },
  {
    title: "Indices",
    description:
      "Trade major global indices including S&P 500, NASDAQ, and DAX. Indices provide broad market exposure and predictable session-based patterns.",
    icon: "BarChart3",
    schedule: "Exchange hours — pre/post-market available",
    riskLevel: "Medium",
    opportunities: [
      "S&P 500, NASDAQ, DAX",
      "Session open/close setups",
      "News-driven momentum",
      "Trend continuation plays",
    ],
  },
  {
    title: "OTC Markets",
    description:
      "Over-the-counter binary options available during weekends and off-market hours. A unique edge for traders who want to stay active around the clock.",
    icon: "Clock",
    schedule: "24/7 — Including weekends",
    riskLevel: "High",
    opportunities: [
      "Weekend trading access",
      "Synthetic instruments",
      "Continuous opportunities",
      "Pattern-based entries",
    ],
  },
];

// ── Trading Strategies ──────────────────────
export const STRATEGIES: StrategyItem[] = [
  {
    title: "Price Action Analysis",
    description:
      "Read raw price movements without relying on lagging indicators. Understand candlestick patterns, market structure, and momentum shifts to make informed decisions.",
    icon: "TrendingUp",
  },
  {
    title: "Support & Resistance",
    description:
      "Identify key price levels where the market has historically reacted. Use these zones to plan high-probability entries and manage risk with precision.",
    icon: "Layers",
  },
  {
    title: "Supply & Demand Zones",
    description:
      "Locate institutional order flow areas where significant buying or selling pressure exists. These zones offer the highest probability trade setups.",
    icon: "Target",
  },
  {
    title: "Trend Analysis",
    description:
      "Determine the dominant market direction using higher timeframe analysis. Trade with the trend to increase win rates and capture larger moves.",
    icon: "Activity",
  },
  {
    title: "Breakout Strategy",
    description:
      "Identify consolidation ranges and trade the breakout with confirmation. Combine volume analysis with price action for validated breakout entries.",
    icon: "Zap",
  },
  {
    title: "Risk Management",
    description:
      "The cornerstone of consistent profitability. Apply strict position sizing, risk-reward ratios, and capital preservation rules to every single trade.",
    icon: "Shield",
  },
  {
    title: "Entry Rules",
    description:
      "Precise entry criteria combining multiple confirmations — candlestick patterns, zone reactions, and momentum alignment — before executing any trade.",
    icon: "Crosshair",
  },
  {
    title: "Exit Strategy",
    description:
      "Disciplined exit protocols based on predetermined targets and stop-loss levels. Includes trailing techniques and partial profit-taking strategies.",
    icon: "LogOut",
  },
  {
    title: "Trade Confirmation",
    description:
      "Multi-factor confirmation process ensuring alignment across timeframes, price action signals, and market context before committing capital.",
    icon: "CheckCircle",
  },
];

// ── Services ──────────────────────
export const SERVICES: ServiceCard[] = [
  {
    title: "Premium Signals",
    description:
      "Receive high-probability trade signals with detailed entry, exit, and risk parameters. Delivered in real-time through our VIP Telegram channel.",
    icon: "Signal",
    features: [
      "Real-time entry & exit alerts",
      "Risk-reward analysis included",
      "Multiple markets covered",
      "Daily market commentary",
    ],
    cta: "Get Signals",
    popular: true,
  },
  {
    title: "Live Trading Sessions",
    description:
      "Watch and learn as we trade the markets in real-time. Understand the decision-making process behind every trade setup.",
    icon: "Monitor",
    features: [
      "Live screen sharing",
      "Real-time commentary",
      "Q&A interaction",
      "Session recordings",
    ],
    cta: "Join Live",
  },
  {
    title: "Market Analysis",
    description:
      "Daily and weekly market analysis covering key levels, upcoming catalysts, and actionable trade ideas across all major markets.",
    icon: "LineChart",
    features: [
      "Daily technical analysis",
      "Weekly market outlook",
      "Key level identification",
      "Economic calendar review",
    ],
    cta: "Subscribe",
  },
  {
    title: "Trade Reviews",
    description:
      "Submit your trades for professional review. Receive detailed feedback on entries, exits, risk management, and areas for improvement.",
    icon: "FileSearch",
    features: [
      "Detailed trade breakdown",
      "Improvement suggestions",
      "Pattern recognition tips",
      "Psychology coaching",
    ],
    cta: "Submit Trade",
  },
  {
    title: "Risk Management Coaching",
    description:
      "Master the art of capital preservation with dedicated risk management training. Learn position sizing, portfolio allocation, and drawdown control.",
    icon: "ShieldCheck",
    features: [
      "Position sizing formulas",
      "Risk-reward optimization",
      "Drawdown recovery plans",
      "Capital allocation strategy",
    ],
    cta: "Learn More",
  },
  {
    title: "VIP Community",
    description:
      "Join an exclusive community of serious traders. Share ideas, discuss setups, and grow alongside like-minded professionals.",
    icon: "Crown",
    features: [
      "Private Telegram group",
      "Exclusive market insights",
      "Networking opportunities",
      "Priority support",
    ],
    cta: "Join VIP",
  },
];

// ── Community Platforms ──────────────────────
export const COMMUNITY_PLATFORMS: CommunityPlatform[] = [
  {
    name: "Telegram",
    description:
      "Our primary hub for real-time signals, market analysis, and community discussion. Join thousands of active traders.",
    icon: "Send",
    memberCount: "12,500+",
    activity: "Active 24/7",
    benefits: [
      "Real-time trade signals",
      "Daily market analysis",
      "Community discussion",
      "Educational content",
    ],
    joinUrl: "https://t.me/BFSS Tamil",
    color: "#229ED9",
  },
  {
    name: "YouTube",
    description:
      "Free educational content, market analysis videos, and live trading recordings. Subscribe to level up your trading knowledge.",
    icon: "Youtube",
    memberCount: "8,200+",
    activity: "3 videos/week",
    benefits: [
      "Free trading tutorials",
      "Weekly market analysis",
      "Strategy breakdowns",
      "Live session replays",
    ],
    joinUrl: "https://youtube.com/@BFSS Tamil",
    color: "#FF0000",
  },
  {
    name: "Instagram",
    description:
      "Follow BFSS Tamil for trading reels, market updates, educational posts, and community highlights.",
    icon: "Instagram",
    memberCount: "5,800+",
    activity: "New posts weekly",
    benefits: [
      "Trading reels",
      "Market updates",
      "Educational posts",
      "Community highlights",
    ],
    joinUrl: "https://www.instagram.com/bfsstamil",
    color: "#E1306C",
  },
  {
    name: "Learning Hub",
    description:
      "Access our curated library of educational resources, e-books, trading templates, and strategy guides.",
    icon: "BookOpen",
    memberCount: "3,400+",
    activity: "Updated weekly",
    benefits: [
      "Trading e-books",
      "Strategy templates",
      "Risk calculators",
      "Cheat sheets",
    ],
    joinUrl: "#services",
    color: "#D4AF37",
  },
];

// ── Testimonials ──────────────────────
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Michael R.",
    role: "Full-Time Trader",
    content:
      "BFSS Tamil transformed my approach to trading. The risk management framework alone was worth the investment. I went from inconsistent results to steady, disciplined profits.",
    rating: 5,
    achievement: "Consistently profitable for 18 months",
    avatar: "MR",
  },
  {
    name: "Sarah K.",
    role: "Part-Time Trader",
    content:
      "The mentorship program exceeded my expectations. Having direct access to experienced traders who genuinely care about your growth is invaluable. My confidence in reading charts has skyrocketed.",
    rating: 5,
    achievement: "Grew account by 40% in 6 months",
    avatar: "SK",
  },
  {
    name: "David L.",
    role: "Beginner Trader",
    content:
      "I joined as a complete beginner and the course material made complex concepts incredibly accessible. The step-by-step approach and live sessions were exactly what I needed.",
    rating: 5,
    achievement: "Completed full course in 3 months",
    avatar: "DL",
  },
  {
    name: "Emma T.",
    role: "Swing Trader",
    content:
      "The signal quality is outstanding. Clear entries, well-defined risk, and transparent results. The community support makes all the difference — you never feel like you are trading alone.",
    rating: 5,
    achievement: "85% signal accuracy over 4 months",
    avatar: "ET",
  },
  {
    name: "James W.",
    role: "Day Trader",
    content:
      "What sets BFSS Tamil apart is the emphasis on education over dependency. They do not just give you fish — they teach you to fish. My win rate improved dramatically after the strategy masterclass.",
    rating: 5,
    achievement: "Developed own profitable strategy",
    avatar: "JW",
  },
  {
    name: "Priya M.",
    role: "Aspiring Trader",
    content:
      "The community is incredibly supportive and the educational resources are top-notch. From risk management workshops to live trade breakdowns, every aspect is thoughtfully designed.",
    rating: 5,
    achievement: "Built solid trading foundation",
    avatar: "PM",
  },
];

// ── FAQ ──────────────────────
export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What markets do you trade?",
    answer:
      "We primarily focus on binary options across currency pairs (EUR/USD, GBP/USD, USD/JPY), commodities (Gold, Silver), major indices (S&P 500, NASDAQ), and OTC markets. Our strategies are designed to work across multiple market conditions and timeframes.",
  },
  {
    question: "How do your premium signals work?",
    answer:
      "Our premium signals are delivered in real-time through our VIP Telegram channel. Each signal includes the asset, direction (Call/Put), entry zone, expiry time, and risk level. We provide detailed reasoning behind each setup so you can learn while you trade. Signals are generated using our proprietary price action methodology.",
  },
  {
    question: "What is your trading strategy based on?",
    answer:
      "Our strategy is built on pure price action analysis, combining support & resistance levels, supply & demand zones, trend analysis, and breakout patterns. We do not rely on lagging indicators. Instead, we focus on understanding market structure and institutional order flow to identify high-probability setups.",
  },
  {
    question: "Can complete beginners join?",
    answer:
      "Absolutely. Our trading course is designed to take you from zero to competent trader. We start with the fundamentals — what are binary options, how markets work, understanding risk — and progressively build up to advanced strategies. Many of our most successful members started with zero trading experience.",
  },
  {
    question: "How do you manage risk?",
    answer:
      "Risk management is the foundation of everything we teach. We advocate strict position sizing (never risking more than 1-2% of capital per trade), maintaining proper risk-reward ratios, and following a daily loss limit. Our risk management coaching module covers drawdown recovery, capital allocation, and emotional discipline.",
  },
  {
    question: "What is included in the Premium membership?",
    answer:
      "Premium membership includes access to real-time trading signals, daily market analysis, the complete trading course library, live trading sessions, VIP community access, priority support, trade review submissions, and exclusive webinars. It is our most comprehensive offering for serious traders.",
  },
  {
    question: "How can I join the community?",
    answer:
      "You can join our free Telegram community for market discussions and basic analysis. For premium access including signals, courses, and mentorship, click the 'Join Premium' button on this page or reach out through our contact form. We will guide you through the onboarding process.",
  },
  {
    question: "Do you offer one-on-one mentorship?",
    answer:
      "Yes, we offer personalized one-on-one mentorship programs. These include weekly private sessions, custom learning paths tailored to your goals, detailed trade reviews, and direct chat access to your mentor. Spots are limited to ensure quality — apply through the mentorship section above.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept major credit/debit cards, bank transfers, PayPal, and select cryptocurrency payments. All transactions are processed securely. We also offer flexible payment plans for our comprehensive programs. Contact us for more details on available options.",
  },
  {
    question: "Is there a risk disclosure I should be aware of?",
    answer:
      "Yes. Trading binary options involves substantial risk and may not be suitable for every investor. Past performance is not indicative of future results. We strongly encourage all members to trade only with capital they can afford to lose, follow strict risk management rules, and consider seeking independent financial advice before trading.",
  },
];
