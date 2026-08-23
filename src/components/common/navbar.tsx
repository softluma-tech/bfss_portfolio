"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE_NAME } from "@/constants/site";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "glass-strong shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center h-16 md:h-20">
            {/* Logo — left */}
            <div className="flex-1 flex justify-start">
              <a href="#home" className="flex items-center gap-2 group shrink-0">
                <div className="relative w-9 h-9 md:w-10 md:h-10 overflow-hidden rounded-full border border-gold/50 shadow-[0_0_18px_rgba(197,160,89,0.18)] transition-all duration-300 group-hover:border-gold group-hover:shadow-[0_0_24px_rgba(197,160,89,0.35)]">
                  <Image
                    src="/logo/logo.jpg"
                    alt={`${SITE_NAME} logo`}
                    width={40}
                    height={40}
                    priority
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="text-lg md:text-xl font-heading font-bold tracking-tight hidden sm:block">
                  <span className="gold-gradient">{SITE_NAME}</span>
                </span>
              </a>
            </div>

            {/* Desktop Navigation — center (lg+) */}
            <div className="hidden lg:flex items-center justify-center gap-4 lg:gap-5 flex-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative px-2 py-2 text-[13px] text-text-secondary hover:text-text-primary transition-colors duration-300 group whitespace-nowrap"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 gold-gradient-bg rounded-full transition-all duration-300 group-hover:w-3/4" />
                </a>
              ))}
            </div>

            {/* CTA — right (lg+) + Hamburger (below lg) */}
            <div className="flex-1 flex justify-end items-center gap-3">
              <div className="hidden lg:block">
                <MagneticButton href="#contact" variant="primary" size="sm">
                  Join Premium
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </div>

              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden relative w-10 h-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl gold-border hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Toggle menu"
              >
                {isMobileOpen ? (
                  <X className="w-5 h-5 text-gold" />
                ) : (
                  <Menu className="w-5 h-5 text-gold" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer — full height, slide from right */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMobileOpen(false)}
            />

            {/* Drawer — full height */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 bottom-0 w-[min(85vw,360px)] bg-bg-secondary/95 backdrop-blur-xl border-l border-gold/10 flex flex-col h-full"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-5 md:p-6 border-b border-white/5">
                <span className="font-heading text-lg font-bold gold-gradient">
                  {SITE_NAME}
                </span>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="w-10 h-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl gold-border hover:bg-white/5 transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5 text-gold" />
                </button>
              </div>

              {/* Drawer Links — vertically stacked */}
              <nav className="flex-1 overflow-y-auto py-4 md:py-6 px-3 md:px-4">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    className="flex items-center gap-3 px-4 py-3.5 text-text-secondary hover:text-text-primary hover:bg-white/5 rounded-xl transition-all duration-300 group min-h-[44px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gold/50 group-hover:bg-gold transition-colors shrink-0" />
                    <span className="text-base font-medium">{link.label}</span>
                  </motion.a>
                ))}
              </nav>

              {/* Drawer CTA */}
              <div className="p-5 md:p-6 border-t border-white/5">
                <a
                  href="#contact"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 min-h-[44px] gold-gradient-bg text-bg-primary font-semibold rounded-full hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all"
                >
                  Join Premium
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
