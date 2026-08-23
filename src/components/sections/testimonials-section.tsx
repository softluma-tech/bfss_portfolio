"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/constants/data";
import { SectionTitle } from "@/components/ui/section-title";
import { Section, Container } from "@/components/ui/layout";
import { GlowEffect } from "@/components/ui/glow-effect";

function TestimonialCardContent({
  testimonial,
}: {
  testimonial: (typeof TESTIMONIALS)[number];
}) {
  return (
    <div className="glass rounded-3xl p-5 md:p-6 lg:p-8 gold-border hover:shadow-gold hover:border-gold/30 transition-all duration-500 w-full flex flex-col min-h-[380px]">
      {/* Quote icon */}
      <Quote className="w-6 md:w-7 lg:w-8 h-6 md:h-7 lg:h-8 text-gold/30 mb-3 md:mb-4" />

      {/* Stars */}
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-gold text-gold" />
        ))}
      </div>

      {/* Content */}
      <p className="text-text-secondary text-sm leading-relaxed mb-6 flex-1">
        &ldquo;{testimonial.content}&rdquo;
      </p>

      {/* Achievement */}
      <div className="px-3 py-2 rounded-xl bg-gold/5 border border-gold/10 mb-6">
        <p className="text-xs text-gold font-medium">
          {testimonial.achievement}
        </p>
      </div>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-white/5">
        <div className="w-10 h-10 rounded-full gold-gradient-bg flex items-center justify-center text-bg-primary text-xs font-bold shrink-0">
          {testimonial.avatar}
        </div>
        <div>
          <p className="text-sm font-semibold">{testimonial.name}</p>
          <p className="text-xs text-text-muted">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    );
  };

  useEffect(() => {
    if (isHovered) {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    } else {
      autoPlayRef.current = setInterval(handleNext, 6000);
    }

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isHovered, activeIndex]);

  const prevIndex =
    (activeIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
  const nextIndex = (activeIndex + 1) % TESTIMONIALS.length;

  const getCardStyle = (index: number) => {
    let diff = index - activeIndex;
    const len = TESTIMONIALS.length;

    // Adjust for circular wrap
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;

    // On mobile, hide anything that is not center
    if (isMobile) {
      if (diff === 0) {
        return {
          x: "0%",
          scale: 1,
          opacity: 1,
          zIndex: 10,
          blur: "0px",
          pointerEvents: "auto" as const,
        };
      }
      return {
        x: diff > 0 ? "150%" : "-150%",
        scale: 0.8,
        opacity: 0,
        zIndex: 0,
        blur: "0px",
        pointerEvents: "none" as const,
      };
    }

    // Desktop Deck layout styling
    if (diff === 0) {
      return {
        x: "0%",
        scale: 1,
        opacity: 1,
        zIndex: 10,
        blur: "0px",
        pointerEvents: "auto" as const,
      };
    } else if (diff === -1) {
      return {
        x: "calc(-100% - 24px)",
        scale: 0.9,
        opacity: 0.35,
        zIndex: 5,
        blur: "0.5px",
        pointerEvents: "auto" as const,
      };
    } else if (diff === 1) {
      return {
        x: "calc(100% + 24px)",
        scale: 0.9,
        opacity: 0.35,
        zIndex: 5,
        blur: "0.5px",
        pointerEvents: "auto" as const,
      };
    } else {
      return {
        x: diff > 0 ? "200%" : "-200%",
        scale: 0.8,
        opacity: 0,
        zIndex: 0,
        blur: "2px",
        pointerEvents: "none" as const,
      };
    }
  };

  return (
    <Section
      id="testimonials"
      className="relative bg-bg-secondary overflow-hidden"
    >
      <div className="absolute inset-0">
        <GlowEffect
          color="rgba(212, 175, 55, 0.04)"
          size={600}
          top="20%"
          right="-5%"
        />
      </div>

      <div className="relative z-10">
        <Container>
          <SectionTitle
            subtitle="Success Stories"
            title="What Our Members Say"
            description="Real feedback from real traders. Hear how BFSS Tamil has helped transform their approach to the markets."
          />
        </Container>

        <div className="w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 mt-8 md:mt-12">
          {/* Deck Container (Centered single track for active, left and right) */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative w-full max-w-5xl mx-auto h-[440px] xs:h-[420px] sm:h-[400px] md:h-[420px] lg:h-[440px] overflow-hidden py-4"
          >
            {TESTIMONIALS.map((testimonial, index) => {
              const cardStyle = getCardStyle(index);
              const isCenter = index === activeIndex;

              return (
                <div
                  key={index}
                  className="absolute left-1/2 top-4 -translate-x-1/2 w-full max-w-[320px] xs:max-w-[340px] sm:max-w-[380px] md:max-w-[400px]"
                  style={{
                    zIndex: cardStyle.zIndex,
                    pointerEvents: cardStyle.pointerEvents,
                  }}
                >
                  <motion.div
                    initial={false}
                    animate={{
                      x: cardStyle.x,
                      scale: cardStyle.scale,
                      opacity: cardStyle.opacity,
                    }}
                    transition={{
                      x: { type: "spring", stiffness: 220, damping: 26 },
                      scale: { duration: 0.4 },
                      opacity: { duration: 0.4 },
                    }}
                    style={{ filter: `blur(${cardStyle.blur})` }}
                    className="w-full origin-center"
                  >
                    <div
                      onClick={() => {
                        if (index === prevIndex) handlePrev();
                        if (index === nextIndex) handleNext();
                      }}
                      className={`w-full ${!isCenter ? "cursor-pointer select-none" : ""}`}
                    >
                      <TestimonialCardContent testimonial={testimonial} />
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Navigation Controls Bar: < ..... > */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={handlePrev}
              className="w-9 h-9 rounded-xl gold-border glass flex items-center justify-center text-text-muted hover:text-gold hover:border-gold/40 hover:bg-gold/5 transition-all duration-300 cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > activeIndex ? 1 : -1);
                    setActiveIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    index === activeIndex
                      ? "w-5 bg-gold"
                      : "bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-9 h-9 rounded-xl gold-border glass flex items-center justify-center text-text-muted hover:text-gold hover:border-gold/40 hover:bg-gold/5 transition-all duration-300 cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
