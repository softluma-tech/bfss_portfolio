"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/constants/data";
import { SectionTitle } from "@/components/ui/section-title";
import { Section, Container } from "@/components/ui/layout";
import { GlowEffect } from "@/components/ui/glow-effect";

function FAQAccordionItem({
  item,
  isOpen,
  onToggle,
  index,
}: {
  item: (typeof FAQ_ITEMS)[number];
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`glass rounded-2xl gold-border overflow-hidden transition-all duration-500 ${
        isOpen ? "shadow-gold border-gold/30" : "hover:border-gold/20"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-6 sm:p-7 lg:p-8 text-left cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="font-heading text-base sm:text-lg font-semibold pr-4">
          {item.question}
        </span>
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
            isOpen
              ? "gold-gradient-bg rotate-0"
              : "bg-white/5 border border-white/10"
          }`}
        >
          {isOpen ? (
            <Minus className="w-4 h-4 text-bg-primary" />
          ) : (
            <Plus className="w-4 h-4 text-text-muted" />
          )}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-6 sm:px-7 lg:px-8 pb-6 sm:pb-7 lg:pb-8 pt-0">
              <div className="h-px bg-gradient-to-r from-gold/20 via-gold/10 to-transparent mb-5" />
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <GlowEffect
          color="rgba(212, 175, 55, 0.04)"
          size={600}
          top="30%"
          left="-10%"
        />
      </div>

      <div className="relative z-10">
        <Container>
          <SectionTitle
            subtitle="Questions & Answers"
            title="Frequently Asked Questions"
            description="Everything you need to know about our services, strategies, and community. Can't find what you're looking for? Reach out through our contact form."
          />
        </Container>

        <div className="max-w-[900px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="space-y-3 md:space-y-4">
            {FAQ_ITEMS.map((item, i) => (
              <FAQAccordionItem
                key={item.question}
                item={item}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
