// ═══════════════════════════════════════════
// Types — BFSS Tamil
// ═══════════════════════════════════════════

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface Statistic {
  value: number;
  suffix: string;
  label: string;
}

export interface MarketCard {
  title: string;
  description: string;
  icon: string;
  schedule: string;
  riskLevel: "Low" | "Medium" | "High";
  opportunities: string[];
}

export interface StrategyItem {
  title: string;
  description: string;
  icon: string;
}

export interface ServiceCard {
  title: string;
  description: string;
  icon: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export interface CommunityPlatform {
  name: string;
  description: string;
  icon: string;
  memberCount: string;
  activity: string;
  benefits: string[];
  joinUrl: string;
  color: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
  achievement: string;
  avatar: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface ContactInfo {
  email: string;
  telegram: string;
  instagram: string;
  youtube: string;
}
