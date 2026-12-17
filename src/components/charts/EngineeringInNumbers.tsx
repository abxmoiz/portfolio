"use client";

import { motion } from "framer-motion";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Counter } from "@/components/charts/StatsStrip";

/** Verified against git history (author-filtered, merged to develop) on 2026-12-17. */
const TESTS = [
  { label: "Vitest (frontend)", value: 284, color: "#60A5FA" },
  { label: "JUnit 5 (backend)", value: 75, color: "#F97316" },
  { label: "JUnit 5 (dashboard API)", value: 23, color: "#FBBF24" },
  { label: "pytest (importer)", value: 65, color: "#34D399" },
];
const TOTAL = TESTS.reduce((a, t) => a + t.value, 0);

const LAYERS = [
  { label: "Web app", sub: "React · TypeScript", prs: 45, color: "from-blue-600 to-sky-400" },
  { label: "Backend API", sub: "Spring Boot · SQL", prs: 11, color: "from-orange-600 to-amber-400" },
  { label: "Dashboard API", sub: "Spring Boot · statistics", prs: 7, color: "from-orange-600 to-amber-400" },
  { label: "Map tile API", sub: "PostGIS · vector tiles", prs: 2, color: "from-orange-600 to-amber-400" },
  { label: "Data importer", sub: "Python", prs: 1, color: "from-emerald-600 to-emerald-300" },
];

const TILES = [
  { to: 49, label: "Merged pull requests", accent: "text-orange-300" },
  { to: 231, label: "Merged commits", accent: "text-blue-300" },
  { to: 8, label: "Database migrations", accent: "text-orange-300" },
  { to: 5, label: "API endpoints added", accent: "text-blue-300" },
];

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

/** Premergency at a glance: what it is, what I do there, and verified numbers. */
export function EngineeringInNumbers() {
  return (
    <div className="space-y-4">
      <SpotlightCard className="p-5 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-orange-400/40 bg-orange-500/15 px-3 py-1 font-mono-code text-[11px] font-semibold text-orange-200">
                Premergency
              </span>
              <span className="font-mono-code text-[11px] text-slate-400">Working Student, Software Engineer · Jul 2025 to today</span>
            </div>
            <p className="mt-4 text-lg font-semibold leading-snug text-white sm:text-2xl">
              A SaaS platform that helps public emergency services analyse their operational data on dashboards and interactive maps.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
              I own features end to end: the React interface, the Spring Boot API, the PostgreSQL / PostGIS queries and migrations, and the tests, across five codebases.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-2">
            {TILES.map((t) => (
              <div key={t.label} className="rounded-xl border border-white/10 bg-[#0B101D]/80 p-4">
                <Counter to={t.to} suffix="" accent={t.accent} />
                <p className="mt-1 text-[11px] leading-snug text-slate-400">{t.label}</p>
              </div>
            ))}
          </div>
        </div>
      </SpotlightCard>

      <div className="grid gap-4 lg:grid-cols-5">
        <SpotlightCard className="p-5 sm:p-7 lg:col-span-3">
          <p className="font-mono-code text-[10px] uppercase tracking-widest text-slate-400">Where I ship · merged PRs by layer</p>
          <div className="mt-5 space-y-3.5">
            {LAYERS.map((l, i) => (
              <div key={l.label} className="grid grid-cols-[7.5rem_1fr] items-center gap-3 sm:grid-cols-[9.5rem_1fr]">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white">{l.label}</p>
                  <p className="truncate text-[10px] text-slate-400">{l.sub}</p>
                </div>
                <div className="flex items-center gap-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.max((l.prs / 45) * 100, 3)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-3 rounded-r-full bg-gradient-to-r ${l.color}`}
                  />
                  <span className="font-mono-code text-[11px] font-semibold tabular-nums text-white">{l.prs}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-slate-400">
            Some pull requests span several layers, so the bars add up to more than 49.
          </p>
        </SpotlightCard>

        <SpotlightCard className="p-5 sm:p-7 lg:col-span-2">
          <p className="font-mono-code text-[10px] uppercase tracking-widest text-slate-400">Tests I wrote · by framework</p>
          <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row">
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
            Includes an automated German/English translation check.
          </p>
        </SpotlightCard>
      </div>
    </div>
  );
}
