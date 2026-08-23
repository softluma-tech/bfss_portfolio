"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { MARKETS } from "@/constants/data";
import { SectionTitle } from "@/components/ui/section-title";
import { Badge } from "@/components/ui/badge";
import { Section, Container } from "@/components/ui/layout";
import { GlowEffect } from "@/components/ui/glow-effect";

const riskColors = {
  Low: "success" as const,
  Medium: "warning" as const,
  High: "danger" as const,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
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

export function MarketsSection() {
  return (
    <Section id="markets" className="relative bg-bg-secondary overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <GlowEffect color="rgba(212, 175, 55, 0.04)" size={600} top="20%" left="-5%" />
      </div>

      <Container className="relative z-10">
        <SectionTitle
          subtitle="What We Trade"
          title="Markets & Instruments"
          description="We analyze and trade across multiple markets, focusing on high-probability setups backed by disciplined price action analysis."
        />

        {/* 1 col mobile, 2 col md+ */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 lg:gap-8"
        >
          {MARKETS.map((market) => {
            const Icon =
              (LucideIcons as unknown as Record<string, React.ElementType>)[
                market.icon
              ] || LucideIcons.BarChart3;

            return (
              <motion.div
                key={market.title}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="glass rounded-[20px] p-5 md:p-6 lg:p-8 gold-border group hover:shadow-gold hover:border-gold/30 transition-all duration-500 h-full"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4 md:mb-6 gap-3">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold/15 transition-colors duration-300">
                    <Icon className="w-6 h-6 md:w-7 md:h-7 text-gold" />
                  </div>
                  <Badge variant={riskColors[market.riskLevel]}>
                    {market.riskLevel} Risk
                  </Badge>
                </div>

                {/* Content */}
                <h3 className="font-heading text-[22px] md:text-[26px] lg:text-[30px] font-bold mb-2 md:mb-3">
                  {market.title}
                </h3>
                <p className="text-text-secondary text-sm md:text-base leading-[1.7] mb-4 md:mb-6">
                  {market.description}
                </p>

                {/* Schedule */}
                <div className="flex items-center gap-2 mb-4 md:mb-6 text-xs md:text-sm text-text-muted">
                  <LucideIcons.Clock className="w-3.5 h-3.5 text-gold/70 shrink-0" />
                  {market.schedule}
                </div>

                {/* Opportunities */}
                <div className="space-y-2 md:space-y-2.5">
                  {market.opportunities.map((opp) => (
                    <div
                      key={opp}
                      className="flex items-center gap-3 text-sm md:text-base text-text-secondary"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gold/50 shrink-0" />
                      {opp}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </Section>
  );
}
