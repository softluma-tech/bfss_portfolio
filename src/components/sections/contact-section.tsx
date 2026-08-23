"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod/v4";
import {
  Send,
  Mail,
  Phone,
  ArrowUpRight,
  CheckCircle,
} from "lucide-react";
import {
  FaInstagram,
  FaTelegramPlane,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { CONTACT_INFO } from "@/constants/site";
import { SectionTitle } from "@/components/ui/section-title";
import { Section, Container } from "@/components/ui/layout";
import { GlowEffect } from "@/components/ui/glow-effect";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  country: z.string().min(2, "Please enter your country"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const contactCards = [
  {
    icon: FaTelegramPlane,
    label: "Telegram",
    value: "@BFSS Tamil",
    href: CONTACT_INFO.telegram,
    color: "#229ED9",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    value: "@BFSS Tamil",
    href: CONTACT_INFO.instagram,
    color: "#E1306C",
  },
  {
    icon: FaYoutube,
    label: "YouTube",
    value: "BFSS Tamil",
    href: CONTACT_INFO.youtube,
    color: "#FF0000",
  },
];

export function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <Section id="contact" className="relative bg-bg-secondary overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <GlowEffect
          color="rgba(212, 175, 55, 0.05)"
          size={700}
          top="0%"
          right="-10%"
        />
        <GlowEffect
          color="rgba(212, 175, 55, 0.03)"
          size={500}
          bottom="0%"
          left="-5%"
        />
      </div>

      <div className="relative z-10">
        <Container>
          <SectionTitle
            subtitle="Get in Touch"
            title="Contact Us"
            description="Ready to start your trading journey? Have a question about our services? Reach out and we'll get back to you within 24 hours."
          />

          <div className="grid lg:grid-cols-5 gap-8 md:gap-10 lg:gap-12">
            {/* Form — takes 3 columns */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-3"
            >
              <div className="glass rounded-[20px] p-5 md:p-6 lg:p-8 gold-border">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mb-6">
                      <CheckCircle className="w-10 h-10 text-success" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold mb-3">
                      Message Sent!
                    </h3>
                    <p className="text-text-secondary text-sm max-w-sm">
                      Thank you for reaching out. We&apos;ll review your message
                      and get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-text-secondary mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          {...register("name", {
                            required: "Name is required",
                            minLength: {
                              value: 2,
                              message: "Name must be at least 2 characters",
                            },
                          })}
                          id="name"
                          type="text"
                          placeholder="John Doe"
                          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-text-primary placeholder-text-muted/50 text-sm focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all duration-300"
                        />
                        {errors.name && (
                          <p className="text-danger text-xs mt-1.5">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-text-secondary mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          {...register("email", {
                            required: "Email is required",
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: "Please enter a valid email",
                            },
                          })}
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-text-primary placeholder-text-muted/50 text-sm focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all duration-300"
                        />
                        {errors.email && (
                          <p className="text-danger text-xs mt-1.5">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-text-secondary mb-2"
                        >
                          Phone Number
                        </label>
                        <input
                          {...register("phone")}
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 000-1234"
                          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-text-primary placeholder-text-muted/50 text-sm focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all duration-300"
                        />
                      </div>

                      {/* Country */}
                      <div>
                        <label
                          htmlFor="country"
                          className="block text-sm font-medium text-text-secondary mb-2"
                        >
                          Country *
                        </label>
                        <input
                          {...register("country", {
                            required: "Country is required",
                            minLength: {
                              value: 2,
                              message: "Please enter your country",
                            },
                          })}
                          id="country"
                          type="text"
                          placeholder="United States"
                          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-text-primary placeholder-text-muted/50 text-sm focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all duration-300"
                        />
                        {errors.country && (
                          <p className="text-danger text-xs mt-1.5">
                            {errors.country.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-text-secondary mb-2"
                      >
                        Message *
                      </label>
                      <textarea
                        {...register("message", {
                          required: "Message is required",
                          minLength: {
                            value: 10,
                            message: "Message must be at least 10 characters",
                          },
                        })}
                        id="message"
                        rows={5}
                        placeholder="Tell us about your trading goals and how we can help..."
                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-text-primary placeholder-text-muted/50 text-sm focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all duration-300 resize-none"
                      />
                      {errors.message && (
                        <p className="text-danger text-xs mt-1.5">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 lg:py-4 rounded-full gold-gradient-bg text-bg-primary font-semibold text-sm min-h-[44px] lg:min-h-[48px] hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-bg-primary/30 border-t-bg-primary rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Cards — takes 2 columns */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-2 space-y-4"
            >
              {/* Email & Phone */}
              <div className="glass rounded-2xl p-5 md:p-6 lg:p-8 gold-border hover:shadow-gold transition-all duration-500">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wider">
                      Email
                    </p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="text-sm font-medium hover:text-gold transition-colors"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Cards */}
              {contactCards.map((card, i) => (
                <motion.a
                  key={card.label}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  whileHover={{ y: -2 }}
                  className="flex items-center gap-4 glass rounded-2xl p-5 md:p-6 lg:p-8 gold-border hover:shadow-gold hover:border-gold/30 transition-all duration-500 group"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${card.color}15` }}
                  >
                    <card.icon
                      className="w-5 h-5"
                      style={{ color: card.color }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold">{card.label}</p>
                    <p className="text-xs text-text-muted truncate">
                      {card.value}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-gold transition-colors shrink-0" />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </Container>
      </div>
    </Section>
  );
}
