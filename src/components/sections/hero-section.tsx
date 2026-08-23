"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Play, TrendingUp, Shield, Users } from "lucide-react";
import { Container } from "@/components/ui/layout";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
} from "recharts";
import { HERO_STATS } from "@/constants/data";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { ParticleField } from "@/components/ui/particle-field";
import { GlowEffect } from "@/components/ui/glow-effect";

const chartData = [
  { v: 42 }, { v: 48 }, { v: 45 }, { v: 52 }, { v: 49 }, { v: 58 },
  { v: 55 }, { v: 62 }, { v: 58 }, { v: 68 }, { v: 65 }, { v: 72 },
  { v: 69 }, { v: 75 }, { v: 71 }, { v: 78 }, { v: 82 }, { v: 79 },
  { v: 85 }, { v: 88 }, { v: 84 }, { v: 90 }, { v: 87 }, { v: 92 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Layers */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern" />
        <ParticleField />
        <GlowEffect
          color="rgba(212, 175, 55, 0.08)"
          size={800}
          top="-20%"
          left="-10%"
        />
        <GlowEffect
          color="rgba(212, 175, 55, 0.05)"
          size={600}
          bottom="-10%"
          right="-5%"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/50 via-transparent to-bg-primary" />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="w-full relative z-10 pt-24 pb-10 md:pt-28 md:pb-14 lg:pt-32 lg:pb-16"
      >
        <Container>
        {/* 2-column on lg+, single column below */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left — Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center md:text-left lg:pl-6 xl:pl-10"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-gold/10 border border-gold/20 text-gold text-[10px] sm:text-xs font-semibold tracking-wider uppercase mb-4 md:mb-6">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gold animate-pulse-gold" />
                Professional Binary Trader
              </span>
            </motion.div>

            {/* Title — 32→38→52→64→72px */}
            <motion.h1
              variants={itemVariants}
              className="font-heading text-[32px] leading-[1.15] sm:text-[38px] md:text-[52px] lg:text-[64px] xl:text-[72px] font-bold md:leading-[1.1] tracking-tight mb-4 md:mb-6"
            >
              Master the Markets{" "}
              <span className="gold-gradient">with Discipline</span>{" "}
              <span className="text-text-secondary">&</span>{" "}
              <span className="gold-gradient">Precision</span>
            </motion.h1>

            {/* Description — 16→17→18px */}
            <motion.p
              variants={itemVariants}
              className="text-text-secondary text-base md:text-[17px] lg:text-lg leading-[1.7] max-w-lg mx-auto md:mx-0 mb-6 md:mb-8"
            >
              Professional trading education, real-time market analysis, and
              premium mentorship. Build consistent results through disciplined
              strategies and expert guidance.
            </motion.p>

            {/* CTAs — stacked on mobile, row on sm+ */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row sm:flex-wrap gap-3 md:gap-4 mb-8 md:mb-10 sm:justify-start justify-center"
            >
              <MagneticButton href="#services" variant="primary" size="lg">
                Start Your Journey
                <ArrowUpRight className="w-5 h-5" />
              </MagneticButton>
              <MagneticButton href="#about" variant="secondary" size="lg">
                <Play className="w-4 h-4" />
                Learn More
              </MagneticButton>
            </motion.div>

            {/* Stats — 2 cols on mobile, 4 cols on sm+ */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6"
            >
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <div className="text-xl sm:text-2xl md:text-[30px] font-bold font-heading gold-gradient">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-text-muted text-[11px] sm:text-xs md:text-sm mt-1 leading-[1.7]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Dashboard (visible md+, positioned as 2nd column on xl) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden md:block"
          >
            {/* Main Chart Card */}
            <div className="relative glass rounded-[20px] p-5 md:p-6 lg:p-8 shadow-gold">
              <div className="flex items-center justify-between mb-3 md:mb-4">
                <div>
                  <p className="text-text-muted text-[10px] md:text-xs uppercase tracking-wider">
                    Portfolio Growth
                  </p>
                  <p className="text-xl md:text-2xl font-bold font-heading gold-gradient">
                    +34.7%
                  </p>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success/10 border border-success/20">
                  <TrendingUp className="w-3 h-3 md:w-3.5 md:h-3.5 text-success" />
                  <span className="text-success text-[10px] md:text-xs font-semibold">
                    Trending
                  </span>
                </div>
              </div>

              <div className="h-32 md:h-40 lg:h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="heroGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#D4AF37" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#D4AF37" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area
                      type="monotone"
                      dataKey="v"
                      stroke="#D4AF37"
                      strokeWidth={2}
                      fill="url(#heroGradient)"
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Mini data row */}
              <div className="grid grid-cols-3 gap-3 md:gap-4 mt-3 md:mt-4 pt-3 md:pt-4 border-t border-white/5">
                {[
                  { label: "Win Rate", value: "92%", color: "text-success" },
                  { label: "Avg R:R", value: "1:2.4", color: "text-gold" },
                  { label: "Drawdown", value: "3.2%", color: "text-warning" },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <p className={`text-xs md:text-sm font-bold ${item.color}`}>
                      {item.value}
                    </p>
                    <p className="text-text-muted text-[9px] md:text-[10px] uppercase tracking-wider mt-0.5">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Card — Top Right */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 lg:-top-6 right-2 lg:-right-4 glass rounded-xl md:rounded-2xl px-3 md:px-4 py-2 md:py-3 shadow-gold"
            >
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-7 h-7 md:w-9 md:h-9 rounded-lg md:rounded-xl bg-success/10 flex items-center justify-center">
                  <TrendingUp className="w-3.5 h-3.5 md:w-4 md:h-4 text-success" />
                </div>
                <div>
                  <p className="text-[10px] md:text-xs text-text-muted">Profit Today</p>
                  <p className="text-xs md:text-sm font-bold text-success">+$1,240</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Card — Bottom Left */}
            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-2 lg:-bottom-4 left-2 lg:-left-6 glass rounded-xl md:rounded-2xl px-3 md:px-4 py-2 md:py-3 shadow-gold"
            >
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-7 h-7 md:w-9 md:h-9 rounded-lg md:rounded-xl bg-gold/10 flex items-center justify-center">
                  <Users className="w-3.5 h-3.5 md:w-4 md:h-4 text-gold" />
                </div>
                <div>
                  <p className="text-[10px] md:text-xs text-text-muted">Active Members</p>
                  <p className="text-xs md:text-sm font-bold text-text-primary">15,200+</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Card — Mid Left (lg+ only) */}
            <motion.div
              animate={{ y: [-3, 7, -3] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-1/2 -left-10 glass rounded-2xl px-4 py-3 shadow-gold hidden lg:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gold/10 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <p className="text-xs text-text-muted">Risk Managed</p>
                  <p className="text-sm font-bold text-gold">1-2% / Trade</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
      </motion.div>

      {/* Scroll indicator — hidden on mobile */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-text-muted text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-gold/30 flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 rounded-full bg-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
