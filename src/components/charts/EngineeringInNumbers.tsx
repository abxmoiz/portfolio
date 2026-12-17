"use client";

import { motion } from "framer-motion";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

/** Verified against git history (author-filtered, merged to develop) on 2026-12-17. */
const TESTS = [
  { label: "Vitest (frontend)", value: 284, color: "#60A5FA" },
  { label: "JUnit 5 (backend)", value: 75, color: "#F97316" },
  { label: "JUnit 5 (dashboard API)", value: 23, color: "#FBBF24" },
  { label: "pytest (importer)", value: 65, color: "#34D399" },
];
const TOTAL = TESTS.reduce((a, t) => a + t.value, 0);

const LINES = [
  { label: "Web app", add: 71400, del: 19200 },
  { label: "Backend", add: 4900, del: 700 },
  { label: "Dashboard API", add: 1600, del: 500 },
  { label: "Importer", add: 1500, del: 0 },
  { label: "Map tile API", add: 100, del: 0 },
];
const MAX = 71400;

function Donut() {
  const R = 56;
  const C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <svg viewBox="0 0 160 160" className="h-40 w-40 shrink-0 -rotate-90 sm:h-44 sm:w-44" role="img" aria-label="Test cases by framework">
      <circle cx="80" cy="80" r={R} fill="none" stroke="#16264D" strokeWidth="18" />
      {TESTS.map((t, i) => {
        const len = (t.value / TOTAL) * C;
        const el = (
          <motion.circle
            key={t.label}
            cx="80"
            cy="80"
            r={R}
            fill="none"
            stroke={t.color}
            strokeWidth="18"
            strokeDasharray={`${len - 2} ${C - len + 2}`}
            strokeDashoffset={-offset}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 * i }}
          />
        );
        offset += len;
        return el;
      })}
      <g className="rotate-90" style={{ transformOrigin: "80px 80px" }}>
        <text x="80" y="82" textAnchor="middle" fontSize="28" fontWeight="800" fill="#F8FAFC" fontFamily="ui-sans-serif, system-ui">
          {TOTAL}
        </text>
        <text x="80" y="98" textAnchor="middle" fontSize="8.5" fill="#94A3B8" fontFamily="ui-monospace, monospace" letterSpacing="1.5">
          TEST CASES
        </text>
      </g>
    </svg>
  );
}

/** Two charts built only from verified repository numbers. */
export function EngineeringInNumbers() {
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      <SpotlightCard className="p-5 sm:p-7 lg:col-span-2">
        <p className="font-mono-code text-[10px] uppercase tracking-widest text-slate-400">Tests I wrote · by framework</p>
        <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row sm:items-center">
          <Donut />
          <ul className="w-full space-y-2.5">
            {TESTS.map((t) => (
              <li key={t.label} className="flex items-center justify-between gap-3 text-xs text-slate-200">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: t.color }} />
                  {t.label}
                </span>
                <span className="font-mono-code font-semibold tabular-nums text-white">{t.value}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-slate-400">
          46 test files across React, Spring Boot and Python, plus an automated German/English translation check.
        </p>
      </SpotlightCard>

      <SpotlightCard className="p-5 sm:p-7 lg:col-span-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono-code text-[10px] uppercase tracking-widest text-slate-400">Lines changed · by codebase</p>
          <div className="flex items-center gap-3 text-[11px] text-slate-300">
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-blue-400" />Added</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-orange-400" />Removed</span>
          </div>
        </div>
        <div className="mt-5 space-y-3.5">
          {LINES.map((l, i) => (
            <div key={l.label} className="grid grid-cols-[6.5rem_1fr] items-center gap-3 sm:grid-cols-[8rem_1fr]">
              <span className="truncate text-xs text-slate-300">{l.label}</span>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.max((l.add / MAX) * 100, 1.5)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="h-2.5 rounded-r-full bg-gradient-to-r from-blue-600 to-sky-400"
                  />
                  <span className="font-mono-code text-[10px] tabular-nums text-sky-200">+{l.add.toLocaleString("en-US")}</span>
                </div>
                {l.del > 0 && (
                  <div className="flex items-center gap-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.max((l.del / MAX) * 100, 1.5)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.08 + 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-2 rounded-r-full bg-gradient-to-r from-orange-600 to-amber-400"
                    />
                    <span className="font-mono-code text-[10px] tabular-nums text-orange-200">−{l.del.toLocaleString("en-US")}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-slate-400">
          About +79,500 / −20,400 in total across 231 merged commits (49 pull requests), lock files excluded. Gross numbers: rewrites of my own code count twice.
        </p>
      </SpotlightCard>
    </div>
  );
}
