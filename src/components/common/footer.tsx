"use client";

import Image from "next/image";
import type { IconType } from "react-icons";
import {
  FaInstagram,
  FaTelegramPlane,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import {
  SITE_NAME,
  SOCIAL_LINKS,
  RISK_DISCLAIMER,
} from "@/constants/site";
import { Container } from "@/components/ui/layout";

const iconMap: Record<string, IconType> = {
  Send: FaTelegramPlane,
  Youtube: FaYoutube,
  Instagram: FaInstagram,
  MessageCircle: FaWhatsapp,
};

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Markets", href: "#markets" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  { label: "Premium Signals", href: "#services" },
  { label: "Trading Course", href: "#services" },
  { label: "Mentorship", href: "#services" },
  { label: "Live Sessions", href: "#services" },
  { label: "VIP Community", href: "#services" },
];

export function Footer() {
  return (
    <footer className="relative bg-bg-secondary border-t border-gold/10">
      {/* Gold accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <Container>
        {/* Risk Disclaimer */}
        <div className="pt-12 md:pt-16">
          <div className="bg-surface/50 rounded-2xl p-6 gold-border">
            <h4 className="text-xs font-semibold text-warning uppercase tracking-wider mb-3">
              Risk Disclaimer
            </h4>
            <p className="text-xs text-text-muted leading-relaxed">
              {RISK_DISCLAIMER}
            </p>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12 pt-12 md:pt-16 pb-16 md:pb-20 lg:pb-24 border-t border-white/5 mt-12 md:mt-16">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2 flex flex-col items-start">
            <a href="#home" className="flex items-center gap-2 mb-6 group">
              <div className="relative w-10 h-10 overflow-hidden rounded-full border border-gold/50 shadow-[0_0_18px_rgba(197,160,89,0.18)] transition-all duration-300 group-hover:border-gold group-hover:shadow-[0_0_24px_rgba(197,160,89,0.35)] shrink-0">
                <Image
                  src="/logo/logo.jpg"
                  alt={`${SITE_NAME} logo`}
                  width={40}
                  height={40}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="text-xl font-heading font-bold gold-gradient">
                {SITE_NAME}
              </span>
            </a>
            <p className="text-text-muted text-sm leading-relaxed mb-6 text-left">
              Professional binary trading education, market analysis, and
              premium mentorship. Master the markets with disciplined
              strategies.
            </p>
            {/* Social Icons */}
            <div className="flex items-center justify-start gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = iconMap[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-10 h-10 rounded-xl gold-border flex items-center justify-center text-text-muted hover:text-gold hover:border-gold/40 hover:bg-gold/5 transition-all duration-300"
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 text-left">
            <h3 className="text-sm font-semibold text-text-primary tracking-wider uppercase mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3 inline-flex flex-col items-start">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-muted hover:text-gold transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="h-px w-3 bg-gold/30 group-hover:w-5 group-hover:bg-gold transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-1 text-left">
            <h3 className="text-sm font-semibold text-text-primary tracking-wider uppercase mb-6">
              Services
            </h3>
            <ul className="space-y-3 inline-flex flex-col items-start">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-muted hover:text-gold transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="h-px w-3 bg-gold/30 group-hover:w-5 group-hover:bg-gold transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-text-muted hover:text-gold transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-text-muted hover:text-gold transition-colors"
            >
              Terms & Conditions
            </a>
          </div>
          <div className="flex items-center">
            <span className="text-xs text-text-muted">
              Designed by{" "}
              <a
                href="https://softluma.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:text-gold-light hover:underline transition-colors font-medium"
              >
                Softluma
              </a>
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
