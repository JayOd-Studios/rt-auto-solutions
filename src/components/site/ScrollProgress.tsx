"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * EFFECT: "Scroll Progress" — a thin silver gradient bar at the top of the page
 * that fills as the visitor scrolls. Decorative only (aria-hidden).
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[linear-gradient(90deg,#f2f2f2_0%,#c3bcbb_55%,#8a8a8a_100%)] shadow-[0_0_12px_rgba(195,188,187,0.5)]"
    />
  );
}
