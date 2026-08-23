"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/constants/data";
import { SectionTitle } from "@/components/ui/section-title";
import { Badge } from "@/components/ui/badge";
import { Section, Container } from "@/components/ui/layout";
import { GlowEffect } from "@/components/ui/glow-effect";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function ServicesSection() {
  return (
    <Section id="services" className="relative bg-bg-secondary overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <GlowEffect color="rgba(212, 175, 55, 0.05)" size={700} top="10%" right="-10%" />
        <GlowEffect color="rgba(212, 175, 55, 0.03)" size={500} bottom="10%" left="-5%" />
      </div>

      <Container className="relative z-10">
        <SectionTitle
          subtitle="What We Offer"
          title="Premium Services"
          description="Comprehensive trading services designed to accelerate your growth. From real-time signals to personalized mentorship, we have everything you need."
        />

        {/* 1 col mobile, 2 col md, 3 col lg */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8"
        >
          {SERVICES.map((service) => {
            const Icon =
              (LucideIcons as unknown as Record<string, React.ElementType>)[
                service.icon
              ] || LucideIcons.Star;

            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className={`relative glass rounded-[20px] p-5 md:p-6 lg:p-8 gold-border group hover:shadow-gold hover:border-gold/30 transition-all duration-500 flex flex-col h-full ${
                  service.popular
                    ? "ring-1 ring-gold/20 shadow-[0_0_30px_rgba(212,175,55,0.06)]"
                    : ""
                }`}
              >
                {/* Popular Badge */}
                {service.popular && (
                  <div className="absolute -top-3 right-5 md:right-6">
                    <Badge variant="gold">Popular</Badge>
                  </div>
                )}

                {/* Icon */}
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gold/10 flex items-center justify-center mb-4 md:mb-6 group-hover:bg-gold/15 transition-colors duration-300">
                  <Icon className="w-6 h-6 md:w-7 md:h-7 text-gold group-hover:scale-110 transition-transform duration-300" />
                </div>

                {/* Content */}
                <h3 className="font-heading text-lg md:text-xl font-bold mb-2 md:mb-3">
                  {service.title}
                </h3>
                <p className="text-text-secondary text-sm md:text-base leading-[1.7] mb-4 md:mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2 md:space-y-2.5 mb-6 md:mb-8 flex-1">
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-sm md:text-base text-text-secondary"
                    >
                      <LucideIcons.Check className="w-4 h-4 text-gold shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* CTA — full width on mobile */}
                <a
                  href="#contact"
                  className="flex items-center justify-center gap-2 w-full py-3 min-h-[44px] lg:min-h-[48px] rounded-full gold-border text-sm font-semibold text-gold hover:bg-gold/10 hover:border-gold/40 transition-all duration-300 group/btn"
                >
                  {service.cta}
                  <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </Section>
  );
}
