"use client";

import Link from "next/link";
import { ArrowUpRight, Building2, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { EXPERIENCE_ITEMS } from "@/data/profile";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TechIcon } from "@/components/ui/TechIcon";

/** Always-expanded 2-column experience cards so both roles are immediately readable on desktop and mobile. */
export function ExperienceShowcase() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {EXPERIENCE_ITEMS.map((exp, idx) => (
        <SpotlightCard
          key={exp.id}
          delay={idx * 0.06}
          className="flex h-full flex-col justify-between p-5 sm:p-7"
        >
          <div>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-white sm:text-xl">
                  {exp.company}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-blue-300 sm:text-sm">
                  {exp.role}
                </p>
              </div>
              {exp.current && (
                <span className="shrink-0 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 font-mono-code text-[10px] text-emerald-300">
                  Ongoing
                </span>
              )}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Building2 className="h-3.5 w-3.5 text-blue-400" />
                {exp.industry}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-orange-400" />
                {exp.location}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-code">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                {exp.period}
              </span>
            </div>

            <p className="mt-3.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
              {exp.summary}
            </p>

            <ul className="mt-4 space-y-2">
              {exp.highlights.slice(0, 3).map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
            <div className="flex flex-wrap gap-1.5">
              {exp.tech.map((t) => (
                <span
                  key={t.name}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B101D]/90 px-2.5 py-1 text-xs font-medium text-slate-200"
                >
                  <TechIcon iconKey={t.iconKey} size="sm" />
                  <span>{t.name}</span>
                </span>
              ))}
            </div>

            {(exp.caseStudyHref || exp.repoUrl) && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {exp.caseStudyHref && (
                  <Link
                    href={`${exp.caseStudyHref}?from=experience`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/40 bg-orange-500/15 px-3 py-1 text-xs font-medium text-orange-200 transition-colors hover:border-orange-400 hover:bg-orange-500/25"
                  >
                    <span>View Overview</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
                {exp.repoUrl && (
                  <a
                    href={exp.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/60 hover:text-white"
                  >
                    <span>GitHub Repo</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-blue-400" />
                  </a>
                )}
              </div>
            )}
          </div>
        </SpotlightCard>
      ))}
    </div>
  );
}
