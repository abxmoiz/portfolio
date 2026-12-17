"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TECH_CATEGORIES } from "@/data/profile";
import { TechIcon } from "@/components/ui/TechIcon";

const AUTO_ADVANCE_MS = 4500;

/** Clean, mobile-first skills carousel: pauses silently on hover/touch, left/right navigation + swipe. */
export function TechSwitcher() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = TECH_CATEGORIES.length;
  const current = TECH_CATEGORIES[activeIndex] ?? TECH_CATEGORIES[0];
  const showIcon = !current.hideIcons && current.id !== "soft";

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [paused, total]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <div
      className="space-y-4 sm:space-y-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        setPaused(true);
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const startX = touchStartX.current;
        const endX = e.changedTouches[0]?.clientX ?? null;
        touchStartX.current = null;
        if (startX !== null && endX !== null) {
          const delta = endX - startX;
          if (delta > 45) goPrev();
          else if (delta < -45) goNext();
        }
      }}
    >
      {/* Desktop Category Tabs (hidden on narrow phones where the clean header + arrows/swipe shine) */}
      <div
        role="tablist"
        aria-label="Skill categories"
        className="hidden grid-cols-4 gap-1.5 rounded-2xl border border-white/12 bg-[#050e24]/85 p-1.5 sm:grid"
      >
        {TECH_CATEGORIES.map((cat, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={`relative flex items-center justify-center rounded-xl px-3 py-2 text-center text-xs font-medium transition-all ${
                active
                  ? "font-bold text-slate-950"
                  : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="skills-active-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-400 via-amber-400 to-amber-300 shadow-md"
                />
              )}
              <span className="relative z-10 truncate">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Mobile Clean Active Category Header */}
      <div className="flex items-center justify-between sm:hidden">
        <span className="text-sm font-bold text-orange-300">{current.label}</span>
        <span className="font-mono-code text-[11px] text-slate-400">
          {activeIndex + 1} / {total}
        </span>
      </div>

      {/* Carousel Body (always visible; smooth transition without blank exit gap) */}
      <div className="min-w-0">
        <motion.div
          key={current.id}
          initial={{ opacity: 0.4, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-2.5 min-[390px]:grid-cols-2 sm:grid-cols-3"
        >
          {current.items.map((item) => (
            <div
              key={`${current.id}-${item.name}`}
              className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0B101D]/90 px-3.5 py-2.5 transition-colors hover:border-orange-400/50"
            >
              {showIcon && (
                <span className="shrink-0">
                  <TechIcon iconKey={item.iconKey} size="sm" />
                </span>
              )}
              <span className="text-xs font-medium leading-snug text-slate-100 sm:text-sm">
                {item.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Bar: Left Arrow + Centered Dots + Right Arrow on Mobile; Centered Dots on Desktop */}
      <div className="flex items-center justify-between pt-1 sm:justify-center">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous skill category"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-slate-200 active:scale-95 sm:hidden"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {TECH_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.id}
              type="button"
              aria-label={`Show ${cat.label}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === activeIndex ? "w-6 bg-orange-400" : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next skill category"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-slate-200 active:scale-95 sm:hidden"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
