"use client";

import { motion } from "framer-motion";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

interface Row {
  label: string;
  sub: string;
  start: number; // decimal year
  end: number;
  kind: "work" | "edu";
  current?: boolean;
}

const d = (y: number, m: number) => y + (m - 1) / 12;
const NOW = d(2026, 12);

const ROWS: Row[] = [
  { label: "B.S. Computer Science", sub: "Iqra University", start: d(2020, 9), end: d(2024, 4), kind: "edu" },
  { label: "Freelance QA & Dev", sub: "Fiverr", start: d(2022, 8), end: d(2024, 11), kind: "work" },
  { label: "QA & Bug Analyst", sub: "Mountain Tech", start: d(2024, 4), end: d(2024, 10), kind: "work" },
  { label: "Testing Engineer", sub: "Huawei", start: d(2024, 10), end: d(2025, 5), kind: "work" },
  { label: "M.Sc. Computer Science", sub: "University of Bonn", start: d(2025, 4), end: NOW, kind: "edu", current: true },
  { label: "Software Engineer", sub: "Premergency", start: d(2025, 7), end: NOW, kind: "work", current: true },
];

const AXIS_START = 2020.5;
const AXIS_END = 2027;
const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];
const pct = (v: number) => ((v - AXIS_START) / (AXIS_END - AXIS_START)) * 100;

/** Education and work history drawn from real dates. */
export function CareerTimeline() {
  return (
    <SpotlightCard className="p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono-code text-[10px] uppercase tracking-widest text-slate-400">
          Career timeline · 2020 to today
        </p>
        <div className="flex items-center gap-3 text-[11px] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-gradient-to-r from-blue-500 to-sky-400" /> Work
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-gradient-to-r from-orange-500 to-amber-400" /> Education
          </span>
        </div>
      </div>

      <div className="relative">
        {/* year grid */}
        <div className="pointer-events-none absolute inset-y-0 left-28 right-0 sm:left-44">
          {YEARS.map((y) => (
            <div
              key={y}
              className="absolute inset-y-0 border-l border-dashed border-white/10"
              style={{ left: `${pct(y)}%` }}
            >
              <span className="absolute -top-5 -translate-x-1/2 font-mono-code text-[10px] text-slate-500">
                {y}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-2.5 pt-5">
          {ROWS.map((r, i) => (
            <div key={r.label} className="flex items-center gap-3">
              <div className="w-[6.5rem] shrink-0 sm:w-[10.5rem]">
                <p className="truncate text-[11px] font-semibold text-white sm:text-xs">{r.label}</p>
                <p className="truncate text-[10px] text-slate-400">{r.sub}</p>
              </div>
              <div className="relative h-6 flex-1">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    left: `${pct(r.start)}%`,
                    width: `${pct(r.end) - pct(r.start)}%`,
                    transformOrigin: "left",
                  }}
                  className={`absolute top-0.5 h-5 rounded-md ${
                    r.kind === "work"
                      ? "bg-gradient-to-r from-blue-600 to-sky-400 shadow-[0_0_14px_rgba(59,130,246,0.35)]"
                      : "bg-gradient-to-r from-orange-500 to-amber-400 shadow-[0_0_14px_rgba(249,115,22,0.3)]"
                  }`}
                >
                  {r.current && (
                    <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>
                  )}
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SpotlightCard>
  );
}
