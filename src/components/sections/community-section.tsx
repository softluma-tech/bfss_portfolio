"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import type { IconType } from "react-icons";
import {
  FaBookOpen,
  FaInstagram,
  FaTelegramPlane,
  FaUsers,
  FaYoutube,
} from "react-icons/fa";
import { COMMUNITY_PLATFORMS } from "@/constants/data";
import { SectionTitle } from "@/components/ui/section-title";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Section, Container } from "@/components/ui/layout";
import { GlowEffect } from "@/components/ui/glow-effect";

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

const socialIconMap: Record<string, IconType> = {
  Telegram: FaTelegramPlane,
  YouTube: FaYoutube,
  Instagram: FaInstagram,
  "Learning Hub": FaBookOpen,
};

export function CommunitySection() {
  return (
    <Section id="community" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <GlowEffect color="rgba(212, 175, 55, 0.04)" size={700} top="30%" left="-10%" />
      </div>

      <Container className="relative z-10">
        <SectionTitle
          subtitle="Join Us"
          title="Our Community"
          description="Connect with thousands of traders across multiple platforms. Share ideas, learn strategies, and grow together."
        />

        {/* Stats Bar — 2 col mobile, 4 col md+ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-[20px] p-5 md:p-6 lg:p-8 gold-border mb-6 md:mb-8 lg:mb-10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
            {[
              { value: 29900, suffix: "+", label: "Total Members" },
              { value: 4, suffix: "+", label: "Platforms" },
              { value: 24, suffix: "/7", label: "Active Support" },
              { value: 50, suffix: "+", label: "Countries" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-xl sm:text-2xl md:text-[30px] font-bold font-heading gold-gradient">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-text-muted text-xs md:text-sm mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Platform Cards — 1 col mobile, 2 col md+ */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 lg:gap-8"
        >
          {COMMUNITY_PLATFORMS.map((platform) => {
            const Icon = socialIconMap[platform.name] || FaUsers;

            return (
              <motion.div
                key={platform.name}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="glass rounded-[20px] p-5 md:p-6 lg:p-8 gold-border group hover:shadow-gold hover:border-gold/30 transition-all duration-500 h-full flex flex-col"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4 md:mb-6 gap-3">
                  <div
                    className="w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${platform.color}15` }}
                  >
                    <Icon
                      className="w-6 h-6 md:w-7 md:h-7"
                      style={{ color: platform.color }}
                    />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 md:px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] md:text-xs text-text-muted whitespace-nowrap">
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ backgroundColor: platform.color }}
                    />
                    {platform.activity}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-heading text-lg md:text-xl font-bold mb-2 md:mb-3">
                  {platform.name}
                </h3>
                <p className="text-sm font-semibold mb-2 md:mb-3" style={{ color: platform.color }}>
                  {platform.memberCount} members
                </p>
                <p className="text-text-secondary text-sm md:text-base leading-[1.7] mb-4 md:mb-6">
                  {platform.description}
                </p>

                {/* Benefits */}
                <div className="space-y-2 md:space-y-2.5 mb-6 md:mb-8 flex-1">
                  {platform.benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-center gap-3 text-sm md:text-base text-text-secondary"
                    >
                      <Check
                        className="w-4 h-4 shrink-0"
                        style={{ color: platform.color }}
                      />
                      {benefit}
                    </div>
                  ))}
                </div>

                {/* Join Button — full width */}
                <a
                  href={platform.joinUrl}
                  target={platform.joinUrl.startsWith("http") ? "_blank" : undefined}
                  rel={platform.joinUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center justify-center gap-2 w-full py-3 min-h-[44px] lg:min-h-[48px] rounded-full text-sm font-semibold transition-all duration-300 border"
                  style={{
                    borderColor: `${platform.color}30`,
                    color: platform.color,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = `${platform.color}15`;
                    e.currentTarget.style.borderColor = `${platform.color}50`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.borderColor = `${platform.color}30`;
                  }}
                >
                  Join {platform.name}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </Section>
  );
}
