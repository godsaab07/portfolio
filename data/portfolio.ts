export type PortfolioCategory =
  | "All Brands"
  | "Hospitality"
  | "D2C & Retail"
  | "Apps & Lead Gen"
  | "Brand Awareness"
  | "Agency Pilots";

export interface BrandPortfolioItem {
  id: string;
  name: string;
  subtitle?: string;
  subBrands?: string[];
  category: Exclude<PortfolioCategory, "All Brands">;
  platforms: string[];
  scope: string;
  accent: "emerald" | "blue";
}

export interface StackCapabilityCard {
  id: string;
  title: string;
  subtitle: string;
  iconName: "megaphone" | "activity" | "barChart" | "compass";
  accent: "emerald" | "blue";
  items: {
    label: string;
    detail?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  badge: string;
  highlights: string[];
}

export const PROFILE = {
  name: "Bhagwan Singh",
  initials: "BS",
  title: "Assistant Manager – Digital & Performance Marketing",
  shortTitle: "Assistant Manager – Digital Marketing",
  statusBadge: "Open to Senior Performance Marketing Opportunities",
  summary:
    "Performance marketing specialist with 2.5+ years of agency experience managing ₹80L–₹1.3Cr in monthly ad spend across global luxury hospitality, D2C e-commerce, consumer apps, and high-intent lead generation brands.",
  location: "Gurugram, Haryana, India",
  locationShort: "Gurugram, India",
  languages: ["English", "Hindi", "Punjabi"],
  email: "singh.god97@gmail.com",
  phoneDisplay: "+91 9050559838",
  phoneHref: "tel:+919050559838",
  whatsappHref: "https://wa.me/919050559838",
  linkedinUrl: "https://www.linkedin.com/in/bhagwan-singh-performancemarketing/",
  linkedinDisplay: "linkedin.com/in/bhagwan-singh-performancemarketing",
  photoPath: "/images/bhagwan-singh.jpg",
  education: {
    degree: "Master of Commerce (M.Com)",
    year: "Completed 2023",
  },
} as const;

export const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Brand Portfolio", href: "#portfolio" },
  { label: "Platforms & Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_HIGHLIGHTS = [
  {
    value: "₹80L – ₹1.3Cr",
    label: "Monthly Ad Spend Managed",
    accent: "emerald" as const,
  },
  {
    value: "2.5+ Years",
    label: "Agency Performance Experience",
    accent: "blue" as const,
  },
  {
    value: "10+ Brands",
    label: "Global Hospitality, D2C & Lead Gen",
    accent: "emerald" as const,
  },
] as const;

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All Brands",
  "Hospitality",
  "D2C & Retail",
  "Apps & Lead Gen",
  "Brand Awareness",
  "Agency Pilots",
];

export const BRAND_PORTFOLIO: BrandPortfolioItem[] = [
  {
    id: "azumi-group",
    name: "Azumi Group",
    subtitle: "Global Luxury Hospitality",
    subBrands: ["Zuma", "ROKA", "Oblix", "Inko Nito", "Etaru"],
    category: "Hospitality",
    platforms: ["Google Ads", "Meta Ads", "TikTok Ads"],
    scope:
      "Managed multi-market paid search and social campaigns across Google, Meta, and TikTok for international dining destinations (Zuma, ROKA, Oblix, Inko Nito, Etaru). Handled cross-regional budget allocation, ongoing campaign optimization, creative alignment, and weekly data-driven performance reporting.",
    accent: "emerald",
  },
  {
    id: "dragonhill",
    name: "Dragonhill.in",
    category: "D2C & Retail",
    platforms: [
      "Meta Ads",
      "Google Ads (Shopping & Performance Max)",
      "Google Merchant Center",
      "Shopify",
    ],
    scope:
      "Executed full-funnel D2C e-commerce acquisition campaigns, product catalog synchronization, and conversion-focused audience scaling.",
    accent: "blue",
  },
  {
    id: "livewell",
    name: "LiveWell",
    category: "Apps & Lead Gen",
    platforms: ["Meta Ads", "Google Ads"],
    scope:
      "Oversaw paid acquisition performance, campaign optimization, and structured performance reporting for a wellness and lifestyle mobile application.",
    accent: "emerald",
  },
  {
    id: "aquabrim",
    name: "Aquabrim",
    category: "Apps & Lead Gen",
    platforms: ["Meta Ads (Lead Generation)"],
    scope:
      "Built and optimized Meta lead generation campaigns for a smart water management brand, targeting homeowners and sustainability-focused audiences with installation and water-saving value propositions to improve lead quality.",
    accent: "blue",
  },
  {
    id: "rupa",
    name: "Rupa",
    category: "D2C & Retail",
    platforms: ["Google Ads", "Meta Ads", "YouTube Ads"],
    scope:
      'Managed end-to-end multi-channel campaigns, including high-reach YouTube video view initiatives and direct-response "Call Now" campaigns to drive customer engagement.',
    accent: "emerald",
  },
  {
    id: "practin",
    name: "Practin",
    category: "Brand Awareness",
    platforms: ["Meta Ads"],
    scope:
      "Launched brand awareness and reach campaigns utilizing refined interest-based audience targeting to expand brand visibility and engagement.",
    accent: "blue",
  },
  {
    id: "healdesire",
    name: "Healdesire",
    category: "Brand Awareness",
    platforms: ["Meta Ads"],
    scope:
      "Executed upper-funnel Meta awareness campaigns engineered to maximize brand reach, visibility, and target audience engagement.",
    accent: "emerald",
  },
  {
    id: "moksha-chatgpt-pilot",
    name: "Moksha Media Group",
    subtitle: "ChatGPT Ads Pilot",
    category: "Agency Pilots",
    platforms: ["ChatGPT Ads", "OpenAI Ads Manager"],
    scope:
      "Executed a structured 1-week agency pilot campaign on OpenAI's ChatGPT Ads Manager to test conversational intent targeting, ad placement formats, and early-stage acquisition performance for Moksha Media Group.",
    accent: "blue",
  },
];

export const STACK_CAPABILITIES: StackCapabilityCard[] = [
  {
    id: "paid-media",
    title: "Paid Media Platforms",
    subtitle: "Multi-channel execution across search, social & video",
    iconName: "megaphone",
    accent: "emerald",
    items: [
      {
        label: "Google Ads",
        detail: "Search, Performance Max, Shopping, YouTube, Demand Gen",
      },
      {
        label: "Meta Ads",
        detail: "Conversions, Lead Generation, Awareness, Collaborative Ads / CPAS",
      },
      {
        label: "TikTok Ads",
        detail: "Short-form video acquisition & reach campaigns",
      },
      {
        label: "ChatGPT Ads (OpenAI Ads Manager)",
        detail: "Conversational intent targeting & ad format pilots",
      },
    ],
  },
  {
    id: "tracking-attribution",
    title: "Tracking, Attribution & E-Commerce",
    subtitle: "Server-side signals, catalog feeds & tag governance",
    iconName: "activity",
    accent: "blue",
    items: [
      { label: "Google Analytics 4 (GA4)" },
      { label: "Google Tag Manager (GTM)" },
      { label: "Meta Pixel & Conversions API (CAPI)" },
      { label: "Google Merchant Center & Shopify" },
    ],
  },
  {
    id: "analytics-ai",
    title: "Analytics, Reporting & AI Workflows",
    subtitle: "Executive visibility & workflow automation",
    iconName: "barChart",
    accent: "emerald",
    items: [
      { label: "Looker Studio & Supermetrics" },
      {
        label: "Google Sheets",
        detail: "Automated Multi-Brand Reporting & Budget Tracking",
      },
      {
        label: "AI Workflow Acceleration",
        detail: "ChatGPT, Gemini, DeepSeek",
      },
    ],
  },
  {
    id: "strategic-competencies",
    title: "Core Strategic Competencies",
    subtitle: "Agency leadership & cross-functional alignment",
    iconName: "compass",
    accent: "blue",
    items: [
      {
        label: "Media Planning & Budget Allocation",
        detail: "₹80L–₹1.3Cr/mo scale",
      },
      { label: "Keyword Research & Audience Architecture" },
      { label: "Cross-Functional Creative & Strategy Alignment" },
      { label: "Weekly Actionable Performance Insights" },
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "assistant-manager",
    role: "Assistant Manager – Digital Marketing",
    company: "Moksha Media Group",
    location: "Gurugram",
    badge: "Current Role • Promoted",
    highlights: [
      "Promoted from Performance Marketing Executive based on multi-brand execution and client ownership.",
      "Spearhead media planning, budget pacing (₹80L–₹1.3Cr monthly spend), and cross-platform optimization across international hospitality, D2C, and lead-gen accounts.",
      "Collaborate directly with creative and strategy teams to align ad messaging with brand objectives and deliver executive weekly reporting.",
    ],
  },
  {
    id: "performance-executive",
    role: "Performance Marketing Executive",
    company: "Moksha Media Group",
    location: "Gurugram",
    badge: "Foundation & Growth",
    highlights: [
      "Managed day-to-day campaign execution and optimization across Google Ads and Meta Ads for Azumi Group's restaurant portfolio (Zuma, ROKA, Oblix, Inko Nito, Etaru) and LiveWell.",
      "Monitored core pacing metrics, conducted keyword and audience research, and built weekly performance reports.",
    ],
  },
];
