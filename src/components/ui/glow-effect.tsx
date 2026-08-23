"use client";

import { motion } from "framer-motion";

interface GlowEffectProps {
  color?: string;
  size?: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  blur?: number;
  opacity?: number;
  animate?: boolean;
}

export function GlowEffect({
  color = "rgba(212, 175, 55, 0.15)",
  size = 600,
  top,
  left,
  right,
  bottom,
  blur = 120,
  opacity = 1,
  animate = true,
}: GlowEffectProps) {
  return (
    <motion.div
      initial={animate ? { opacity: 0, scale: 0.8 } : undefined}
      animate={animate ? { opacity, scale: 1 } : undefined}
      transition={{ duration: 2, ease: "easeOut" }}
      className="absolute pointer-events-none"
      style={{
        width: size,
        height: size,
        top,
        left,
        right,
        bottom,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: `blur(${blur}px)`,
      }}
    />
  );
}
