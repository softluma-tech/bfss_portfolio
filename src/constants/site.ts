// ═══════════════════════════════════════════
// Site Constants — BFSS Tamil
// ═══════════════════════════════════════════

import type { NavLink, ContactInfo, SocialLink } from "@/types";

export const SITE_NAME = "BFSS Tamil";
export const SITE_DESCRIPTION =
  "Professional binary trading education, market analysis, and premium mentorship. Master the markets with disciplined strategies and expert guidance.";
export const SITE_URL = "https://bfss.website";
export const TRADER_NAME = "BFSS Tamil";

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Strategy", href: "#strategy" },
  { label: "Services", href: "#services" },
  { label: "Community", href: "#community" },
  { label: "Contact", href: "#contact" },
];

export const CONTACT_INFO: ContactInfo = {
  email: "contact@bfss.website",
  telegram: "https://t.me/bfss_website",
  instagram: "https://instagram.com/bfss_website",
  youtube: "https://youtube.com/@bfss_website",
};

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "Telegram", url: CONTACT_INFO.telegram, icon: "Send" },
  { name: "YouTube", url: CONTACT_INFO.youtube, icon: "Youtube" },
  { name: "Instagram", url: CONTACT_INFO.instagram, icon: "Instagram" },
];

export const RISK_DISCLAIMER =
  "Trading binary options involves substantial risk and may not be suitable for every investor. The high degree of leverage can work against you as well as for you. Before deciding to trade, you should carefully consider your investment objectives, level of experience, and risk appetite. The possibility exists that you could sustain a loss of some or all of your initial investment. You should be aware of all the risks associated with trading and seek advice from an independent financial advisor if you have any doubts. Past performance is not indicative of future results.";
