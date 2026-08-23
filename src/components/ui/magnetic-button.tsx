"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  fullWidth?: boolean;
}

export function MagneticButton({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  onClick,
  type = "button",
  fullWidth = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * 0.15;
    const y = (e.clientY - top - height / 2) * 0.15;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles =
    "relative inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 cursor-pointer min-h-[44px] lg:min-h-[48px]";

  const variants = {
    primary:
      "gold-gradient-bg text-bg-primary hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]",
    secondary:
      "bg-surface text-text-primary gold-border hover:border-gold/40 hover:shadow-[0_0_20px_rgba(212,175,55,0.1)]",
    outline:
      "bg-transparent text-gold border border-gold/30 hover:bg-gold/10 hover:border-gold/60",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-6 py-3 text-sm md:px-7 md:py-3.5",
    lg: "px-7 py-3.5 text-sm md:px-9 md:py-4 md:text-base",
  };

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 15, mass: 0.5 }}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className
      )}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} className={cn(fullWidth ? "block w-full" : "inline-block")}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(fullWidth ? "block w-full" : "inline-block")}
    >
      {content}
    </button>
  );
}
