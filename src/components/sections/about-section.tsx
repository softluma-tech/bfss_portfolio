"use client";

import { motion } from "framer-motion";
import { Target, Eye, Heart, Award, Lightbulb, BarChart3 } from "lucide-react";
import { TIMELINE } from "@/constants/data";
import { SectionTitle } from "@/components/ui/section-title";
import { Section, Container } from "@/components/ui/layout";
import { GlowEffect } from "@/components/ui/glow-effect";

const coreValues = [
  {
    icon: Target,
    title: "Discipline",
    description: "Every trade follows a strict plan — no emotions, no impulse.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description:
      "Real results, honest education, no exaggerated profit claims.",
  },
  {
    icon: Heart,
    title: "Community",
    description: "Growing together with a supportive network of traders.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Continuously refining strategies for peak performance.",
  },
  {
    icon: Lightbulb,
    title: "Education",
    description: "Empowering traders with knowledge, not dependency.",
  },
  {
    icon: BarChart3,
    title: "Consistency",
    description: "Focus on repeatable processes over one-time wins.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function AboutSection() {
  return (
    <Section id="about" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <GlowEffect
          color="rgba(212, 175, 55, 0.04)"
          size={800}
          top="10%"
          right="-10%"
        />
      </div>

      <Container className="relative z-10">
        <SectionTitle
          subtitle="Who We Are"
          title="About BFSS Tamil"
          description="A dedicated team of professional traders committed to empowering the next generation of market participants through education, mentorship, and disciplined strategies."
        />

        {/* Bio + Mission/Vision — story left, mission/vision right on lg */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 mb-16 md:mb-20 lg:mb-24">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="font-heading text-[22px] md:text-[26px] lg:text-[30px] font-bold mb-4 md:mb-6">
              Our <span className="gold-gradient">Story</span>
            </h3>
            <div className="space-y-4 text-text-secondary text-base md:text-[17px] lg:text-lg leading-[1.7]">
              <p>
                BFSS Tamil was born from a simple belief: that anyone can learn
                to trade the markets profitably with the right education, tools,
                and mindset. What started as a small group of passionate traders
                sharing ideas has grown into a thriving global community.
              </p>
              <p>
                With over 7 years of active trading experience, we have
                weathered every market condition — from explosive rallies to
                sharp corrections. This battle-tested experience is the
                foundation of our teaching methodology.
              </p>
              <p>
                We don&apos;t promise overnight riches. Instead, we focus on
                building sustainable skills: disciplined risk management,
                pattern recognition, and psychological resilience. Our approach
                has helped hundreds of students develop their own profitable
                trading systems.
              </p>
            </div>
          </motion.div>

          {/* Mission & Vision Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 md:gap-6"
          >
            <div className="glass rounded-[20px] p-5 md:p-6 lg:p-8 gold-border group hover:shadow-gold hover:border-gold/30 transition-all duration-500 h-full flex flex-col">
              <div className="w-11 h-11 md:w-12 md:h-12 rounded-2xl gold-gradient-bg flex items-center justify-center mb-3 md:mb-4 group-hover:scale-105 transition-all duration-300">
                <Target className="w-5 h-5 md:w-6 md:h-6 text-bg-primary group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h4 className="font-heading text-lg md:text-xl font-bold mb-2 md:mb-3">
                Our Mission
              </h4>
              <p className="text-text-secondary text-sm md:text-base leading-[1.7]">
                To democratize professional-grade trading education and provide
                every aspiring trader with the tools, knowledge, and community
                support needed to navigate the markets with confidence and
                discipline.
              </p>
            </div>

            <div className="glass rounded-[20px] p-5 md:p-6 lg:p-8 gold-border group hover:shadow-gold hover:border-gold/30 transition-all duration-500 h-full flex flex-col">
              <div className="w-11 h-11 md:w-12 md:h-12 rounded-2xl gold-gradient-bg flex items-center justify-center mb-3 md:mb-4 group-hover:scale-105 transition-all duration-300">
                <Eye className="w-5 h-5 md:w-6 md:h-6 text-bg-primary group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h4 className="font-heading text-lg md:text-xl font-bold mb-2 md:mb-3">
                Our Vision
              </h4>
              <p className="text-text-secondary text-sm md:text-base leading-[1.7]">
                To become the most trusted name in binary options education —
                recognized not for unrealistic promises, but for producing
                consistently disciplined, well-educated traders worldwide.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Core Values — 1 col mobile, 2 col md, 3 col lg */}
        <div className="mb-16 md:mb-20 lg:mb-24">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-[22px] md:text-[26px] lg:text-[30px] font-bold text-center mb-8 md:mb-12"
          >
            Core <span className="gold-gradient">Values</span>
          </motion.h3>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8"
          >
            {coreValues.map((value) => (
              <motion.div
                key={value.title}
                variants={itemVariants}
                className="glass rounded-[20px] p-5 md:p-6 lg:p-8 gold-border group hover:shadow-gold hover:border-gold/30 transition-all duration-500 cursor-default h-full"
              >
                <value.icon className="w-7 h-7 md:w-8 md:h-8 text-gold mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h4 className="font-heading text-lg md:text-xl font-bold mb-2">
                  {value.title}
                </h4>
                <p className="text-text-muted text-sm md:text-base leading-[1.7]">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Timeline — vertical on mobile, alternating on md+ */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-[22px] md:text-[26px] lg:text-[30px] font-bold text-center mb-8 md:mb-12"
          >
            Our <span className="gold-gradient">Journey</span>
          </motion.h3>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/0 via-gold/30 to-gold/0 md:-translate-x-px" />

            <div className="space-y-8 md:space-y-12">
              {TIMELINE.map((event, i) => (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-12 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`flex-1 pl-12 md:pl-0 w-full ${
                      i % 2 === 0 ? "md:text-right" : "md:text-left"
                    }`}
                  >
                    <div
                      className={`glass rounded-[20px] p-5 md:p-6 gold-border hover:shadow-gold transition-all duration-500 inline-block w-full md:w-auto ${
                        i % 2 === 0 ? "md:ml-auto" : ""
                      }`}
                    >
                      {/* Year visible on mobile only */}
                      <p className="text-lg font-heading font-bold gold-gradient mb-1 md:hidden">
                        {event.year}
                      </p>
                      <h4 className="font-heading text-base md:text-lg font-bold mb-2">
                        {event.title}
                      </h4>
                      <p className="text-text-secondary text-sm md:text-base leading-[1.7]">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 md:top-auto w-8 h-8 rounded-full gold-gradient-bg flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                    <span className="text-bg-primary text-xs font-bold">
                      {event.year.slice(-2)}
                    </span>
                  </div>

                  {/* Year — hidden on mobile, shown on md+ */}
                  <div className="flex-1 hidden md:block">
                    <p
                      className={`text-2xl lg:text-3xl font-heading font-bold gold-gradient ${
                        i % 2 === 0 ? "text-left" : "text-right"
                      }`}
                    >
                      {event.year}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
