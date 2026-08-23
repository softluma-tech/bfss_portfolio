"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { STRATEGIES } from "@/constants/data";
import { SectionTitle } from "@/components/ui/section-title";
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function StrategySection() {
  return (
    <Section id="strategy" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <GlowEffect color="rgba(212, 175, 55, 0.04)" size={700} bottom="0%" right="-10%" />
      </div>

      <Container className="relative z-10">
        <SectionTitle
          subtitle="Our Approach"
          title="Trading Strategy"
          description="A systematic, rule-based methodology combining multiple analysis techniques to identify high-probability trade setups with controlled risk."
        />

        {/* 1 col mobile, 2 col md, 3 col lg — equal height */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8"
        >
          {STRATEGIES.map((strategy, i) => {
            const Icon =
              (LucideIcons as unknown as Record<string, React.ElementType>)[
                strategy.icon
              ] || LucideIcons.Target;

            return (
              <motion.div
                key={strategy.title}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="glass rounded-[20px] p-5 md:p-6 lg:p-8 gold-border group hover:shadow-gold hover:border-gold/30 transition-all duration-500 cursor-default h-full flex flex-col"
              >
                {/* Number + Icon */}
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-2xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/15 transition-colors duration-300">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-gold group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-2xl md:text-3xl font-heading font-bold text-white/5 group-hover:text-gold/10 transition-colors duration-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-heading text-lg md:text-xl font-bold mb-2 md:mb-3">
                  {strategy.title}
                </h3>
                <p className="text-text-muted text-sm md:text-base leading-[1.7] flex-1">
                  {strategy.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </Section>
  );
}
