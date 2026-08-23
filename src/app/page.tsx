"use client";

import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { Navbar } from "@/components/common/navbar";
import { Footer } from "@/components/common/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { MarketsSection } from "@/components/sections/markets-section";
import { StrategySection } from "@/components/sections/strategy-section";
import { ServicesSection } from "@/components/sections/services-section";
import { CommunitySection } from "@/components/sections/community-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FAQSection } from "@/components/sections/faq-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  useSmoothScroll();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <MarketsSection />
        <StrategySection />
        <ServicesSection />
        <CommunitySection />
        <TestimonialsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
