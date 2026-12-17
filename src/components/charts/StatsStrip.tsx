"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const STATS = [
  { to: 3, suffix: "+", label: "Years in QA & software", accent: "text-blue-300" },
  { to: 49, suffix: "", label: "Merged pull requests at Premergency", accent: "text-orange-300" },
  { to: 447, suffix: "", label: "Automated test cases written", accent: "text-blue-300" },
  { to: 79, suffix: "k+", label: "Lines of code added (gross)", accent: "text-orange-300" },
  { to: 120, suffix: "+", label: "Test cases executed at Huawei CBS", accent: "text-blue-300" },
  { to: 95, suffix: "%", label: "Smart Bin sorting accuracy", accent: "text-orange-300" },
];

export function Counter({ to, suffix, accent }: { to: number; suffix: string; accent: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className={`text-3xl font-bold tracking-tight tabular-nums sm:text-4xl ${accent}`}>
      {value}
      {suffix}
    </span>
  );
}

/** Animated headline numbers, all taken from CV and project facts. */
export function StatsStrip() {
  return (
    <SpotlightCard className="p-4 sm:p-6">
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
        {STATS.map((s) => (
          <div key={s.label} className="min-w-0 border-l-2 border-white/10 pl-3 sm:pl-4">
            <Counter to={s.to} suffix={s.suffix} accent={s.accent} />
            <p className="mt-1 text-[11px] leading-snug text-slate-400 sm:text-xs">{s.label}</p>
          </div>
        ))}
      </div>
    </SpotlightCard>
  );
}
