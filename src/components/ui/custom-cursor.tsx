"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Raw mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Springs for 3 gold dots and 1 big white bubble
  // Dot 1 (Fast trail)
  const d1X = useSpring(mouseX, { stiffness: 800, damping: 40 });
  const d1Y = useSpring(mouseY, { stiffness: 800, damping: 40 });

  // Dot 2 (Medium trail)
  const d2X = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const d2Y = useSpring(mouseY, { stiffness: 220, damping: 24 });

  // Dot 3 (Slow trail)
  const d3X = useSpring(mouseX, { stiffness: 90, damping: 18 });
  const d3Y = useSpring(mouseY, { stiffness: 90, damping: 18 });

  // Big White Bubble (Slowest floating trail)
  const bubbleX = useSpring(mouseX, { stiffness: 50, damping: 22 });
  const bubbleY = useSpring(mouseY, { stiffness: 50, damping: 22 });

  useEffect(() => {
    // Only enable on desktop pointer devices
    const isTouchDevice = () => {
      return (
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0
      );
    };

    if (isTouchDevice()) return;

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("cursor-pointer") ||
        target.closest(".cursor-pointer") ||
        target.getAttribute("role") === "button";

      if (isInteractive) {
        setIsHovered(true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const relatedTarget = e.relatedTarget as HTMLElement;
      
      const wasInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("cursor-pointer") ||
        target.closest(".cursor-pointer") ||
        target.getAttribute("role") === "button";

      const goingToInteractive =
        relatedTarget && (
          relatedTarget.tagName === "A" ||
          relatedTarget.tagName === "BUTTON" ||
          relatedTarget.closest("a") ||
          relatedTarget.closest("button") ||
          relatedTarget.classList.contains("cursor-pointer") ||
          relatedTarget.closest(".cursor-pointer") ||
          relatedTarget.getAttribute("role") === "button"
        );

      if (wasInteractive && !goingToInteractive) {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Big White Bubble (Slowest Trail - Bottom of z-stack) */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white/20 bg-white/[0.04] pointer-events-none z-[99996] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: bubbleX,
          y: bubbleY,
        }}
        animate={{
          scale: isHovered ? 1.3 : 1,
          borderColor: isHovered ? "rgba(168, 85, 247, 0.45)" : "rgba(255, 255, 255, 0.2)",
          backgroundColor: isHovered ? "rgba(168, 85, 247, 0.07)" : "rgba(255, 255, 255, 0.04)",
        }}
        transition={{ type: "spring", stiffness: 150, damping: 20 }}
      />

      {/* Dot 1 (Leading Dot) */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-purple-500 rounded-full pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: d1X,
          y: d1Y,
        }}
        animate={{
          scale: isHovered ? 1.6 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />

      {/* Dot 2 (Middle Dot) */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-purple-500/60 rounded-full pointer-events-none z-[99998] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: d2X,
          y: d2Y,
        }}
        animate={{
          scale: isHovered ? 1.5 : 1,
          backgroundColor: isHovered ? "rgba(168, 85, 247, 0.8)" : "rgba(168, 85, 247, 0.6)",
        }}
        transition={{ type: "spring", stiffness: 250, damping: 18 }}
      />

      {/* Dot 3 (Trailing Dot) */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-purple-500/35 rounded-full pointer-events-none z-[99997] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: d3X,
          y: d3Y,
        }}
        animate={{
          scale: isHovered ? 1.4 : 1,
          backgroundColor: isHovered ? "rgba(168, 85, 247, 0.6)" : "rgba(168, 85, 247, 0.35)",
        }}
        transition={{ type: "spring", stiffness: 200, damping: 16 }}
      />
    </>
  );
}
