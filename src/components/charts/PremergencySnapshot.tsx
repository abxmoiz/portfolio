"use client";

import { motion } from "framer-motion";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

type Slice = { label: string; pct: number; color: string };

/** Shares from the author-filtered git history, 2026-12-17. Percentages only: the role is ongoing. */
const WORK: Slice[] = [
  { label: "Web app (React, TypeScript)", pct: 68, color: "#60A5FA" },
  { label: "APIs (Spring Boot, PostGIS)", pct: 30, color: "#F97316" },
  { label: "Data importer (Python)", pct: 2, color: "#34D399" },
];

const TESTS: Slice[] = [
  { label: "Frontend (Vitest)", pct: 64, color: "#60A5FA" },
  { label: "Backend (JUnit 5, MockMvc)", pct: 22, color: "#F97316" },
  { label: "Importer (pytest)", pct: 14, color: "#34D399" },
];

const OWNS = ["Interactive maps", "Data dashboards & tables", "REST APIs & SQL", "Automated testing"];

function DonutCard({ title, center, slices }: { title: string; center: string; slices: Slice[] }) {
  const R = 56;
  const C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <SpotlightCard className="h-full p-5 sm:p-7">
      <p className="font-mono-code text-[10px] uppercase tracking-widest text-slate-400">{title}</p>
      <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
        <div className="relative h-40 w-40 shrink-0">
          <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="80" cy="80" r={R} fill="none" stroke="#16264D" strokeWidth="18" />
            {slices.map((s, i) => {
              const len = (s.pct / 100) * C;
              const start = offset;
              offset += len;
              return (
                <motion.circle
                  key={s.label}
                  cx="80"
                  cy="80"
                  r={R}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="18"
                  strokeDasharray={`${len - 1.5} ${C - len + 1.5}`}
                  strokeDashoffset={-start}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 * i }}
                />
              );
            })}
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-center text-sm font-bold text-white">
            {center}
          </span>
        </div>
        <ul className="w-full space-y-3">
          {slices.map((s) => (
            <li key={s.label} className="flex items-center justify-between gap-3 text-xs text-slate-200 sm:text-sm">
              <span className="inline-flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ backgroundColor: s.color }} />
                {s.label}
              </span>
              <span className="font-mono-code font-semibold tabular-nums text-white">{s.pct}%</span>
            </li>
          ))}
        </ul>
      </div>
    </SpotlightCard>
  );
}

export function PremergencySnapshot() {
  return (
    <div className="space-y-4">
      <SpotlightCard className="p-5 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1 font-mono-code text-[11px] font-semibold text-emerald-300">
            Ongoing
          </span>
          <span className="font-mono-code text-[11px] text-slate-400">Working Student, Software Engineer</span>
        </div>
        <p className="mt-4 max-w-3xl text-lg font-semibold leading-snug text-white sm:text-2xl">
          A SaaS platform that helps public emergency services analyse their operational data on dashboards and interactive maps.
        </p>
        <p className="mt-3 text-sm text-slate-300">I build features end to end, from the interface to the database, with tests.</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {OWNS.map((o) => (
            <li key={o} className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-100">
              {o}
            </li>
          ))}
        </ul>
      </SpotlightCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <DonutCard title="Where my work goes" center="Full stack" slices={WORK} />
        <DonutCard title="How my tests are spread" center="Tested" slices={TESTS} />
      </div>
    </div>
  );
}
