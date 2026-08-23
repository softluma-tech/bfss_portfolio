"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface SectionTitleProps {
  subtitle: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionTitle({
  subtitle,
  title,
  description,
  align = "center",
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "mb-10 md:mb-14 lg:mb-16",
        align === "center" ? "text-center" : "text-left"
      )}
    >
      {/* Subtitle */}
      <span className="inline-block gold-gradient text-[11px] sm:text-xs md:text-sm font-semibold tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-3 md:mb-4">
        {subtitle}
      </span>

      {/* Title — 32px mobile → 42px tablet → 56px desktop */}
      <h2 className="font-heading text-[32px] md:text-[42px] lg:text-[48px] xl:text-[56px] font-bold leading-tight tracking-tight mb-3 md:mb-4">
        {title}
      </h2>

      {/* Divider */}
      <div
        className={cn(
          "flex mt-3 mb-5 md:mt-4 md:mb-6",
          align === "center" ? "justify-center" : "justify-start"
        )}
      >
        <div className="h-[2px] w-12 md:w-16 gold-gradient-bg rounded-full" />
      </div>

      {/* Description — 16px mobile → 17px tablet → 18px desktop */}
      {description && (
        <p className="text-text-secondary text-base md:text-[17px] lg:text-lg leading-[1.7] max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </motion.div>
  );
}
