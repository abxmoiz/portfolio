"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Top-of-viewport subtle scroll-progress hairline (Electric Blue -> Coral-Amber). */
export function TopScrollLine() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] bg-white/[0.04]"
    >
      <motion.div
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
        className="h-full w-full origin-left bg-gradient-to-r from-blue-500 via-sky-400 to-orange-500 opacity-85"
      />
    </div>
  );
}
