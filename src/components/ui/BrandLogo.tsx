"use client";

import { useId } from "react";
import { motion } from "framer-motion";

/** Bespoke geometric portfolio monogram SVG with optional stroke-draw animation. */
export function BrandLogo({
  size = 32,
  animate = false,
}: {
  size?: number;
  animate?: boolean;
}) {
  const gradId = `brand-grad-${useId().replace(/:/g, "")}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Portfolio Monogram"
      className="shrink-0"
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="52%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
      </defs>

      {/* Hexagonal precision frame */}
      <motion.path
        d="M24 3L42 13.5V34.5L24 45L6 34.5V13.5L24 3Z"
        stroke={`url(#${gradId})`}
        strokeWidth="2.2"
        strokeLinejoin="round"
        initial={animate ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Geometric architectural A-frame glyph */}
      <motion.path
        d="M15 32L24 15L33 32M18.5 26.5H29.5"
        stroke={`url(#${gradId})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animate ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.0, delay: animate ? 0.2 : 0, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
