"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS, type ProjectCategory } from "@/data/projects";
import { ProjectVisual } from "@/components/charts/ProjectVisual";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const PROJECT_TABS: { id: "featured" | ProjectCategory | "all"; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "Full-Stack & GIS", label: "Full-Stack & GIS" },
  { id: "IoT & Embedded", label: "IoT & Embedded" },
  { id: "Testing & QA", label: "Testing & QA" },
  { id: "all", label: "All Repositories" },
];

function GitHubMark({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`fill-current ${className}`} aria-hidden="true">
      <path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.5.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0012 2z" />
    </svg>
  );
}

/** Portfolio project showcase with category filtering. */
export function ProjectsShowcase() {
  const [activeTab, setActiveTab] = useState<"featured" | ProjectCategory | "all">("featured");

  const projects = FEATURED_PROJECTS.filter((p) => {
    if (activeTab === "featured") return p.featured;
    if (activeTab === "all") return true;
    return p.category === activeTab;
  });

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Project categories"
        className="grid grid-cols-2 gap-2 rounded-2xl border border-white/15 bg-[#050e24]/90 p-2 shadow-inner sm:grid-cols-5"
      >
        {PROJECT_TABS.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center justify-center rounded-xl px-2.5 py-2 text-center text-[11px] sm:px-3 sm:py-2.5 sm:text-xs font-medium transition-all ${
                tab.id === "all" ? "col-span-2 sm:col-span-1" : ""
              } ${
                active
                  ? "border border-amber-300/40 text-slate-950 font-bold shadow-lg shadow-orange-500/30"
                  : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/10 hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="project-tab-pill"
                  transition={{ type: "spring", stiffness: 340, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-400 via-amber-400 to-amber-300 shadow-md"
                />
              )}
              <span className="relative z-10 flex items-center justify-center">
                <span className="truncate">{tab.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      {projects.length === 0 ? (
        <SpotlightCard className="p-6 text-center text-xs text-slate-400 sm:p-8 sm:text-sm">
          No projects in this category yet. Add entries in <code className="font-mono-code text-slate-200">src/data/projects.ts</code>.
        </SpotlightCard>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, idx) => {
          const isAmber = project.accent === "pink";
          return (
            <SpotlightCard
              key={project.slug}
              delay={Math.min(idx, 5) * 0.04}
              spotlightColor={
                isAmber ? "rgba(249, 115, 22, 0.16)" : "rgba(59, 130, 246, 0.18)"
              }
              className="group relative flex h-full cursor-pointer flex-col justify-between p-4 sm:p-6 transition-all hover:-translate-y-0.5 hover:border-orange-400/50"
            >
              <div
                aria-hidden="true"
                className={`absolute top-0 left-4 right-4 sm:left-6 sm:right-6 h-[2px] rounded-full bg-gradient-to-r ${
                  isAmber
                    ? "from-orange-500 via-orange-400/40 to-transparent"
                    : "from-blue-500 via-sky-400/40 to-transparent"
                }`}
              />

              <div>
                <ProjectVisual slug={project.slug} className="mb-3 mt-2 h-36 w-full sm:h-40" />
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-2.5">
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className={`h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full ${
                        isAmber
                          ? "bg-orange-400 shadow-[0_0_10px_#FB923C]"
                          : "bg-blue-400 shadow-[0_0_10px_#60A5FA]"
                      }`}
                    />
                    <span className="min-w-0 truncate font-mono-code text-[10px] sm:text-[11px] font-medium text-slate-300">
                      {project.subtitle}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 sm:px-2.5 font-mono-code text-[10px] ${
                      isAmber
                        ? "border-orange-400/35 bg-orange-400/15 text-orange-200"
                        : "border-blue-400/35 bg-blue-400/15 text-blue-200"
                    }`}
                  >
                    {project.category} · {project.year}
                  </span>
                </div>

                <h3 className="mt-2.5 sm:mt-3.5 min-w-0 text-lg sm:text-xl font-bold tracking-tight text-white">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {project.tagline}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-[#0B101D]/80 px-2 py-0.5 sm:px-2.5 font-mono-code text-[10px] text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10">
                <Link
                  href={`/projects/${project.slug}`}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors after:absolute after:inset-0 after:z-0 ${
                    isAmber
                      ? "text-orange-400 group-hover:text-blue-400"
                      : "text-blue-400 group-hover:text-orange-400"
                  }`}
                >
                  <span>View Overview</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black px-3 py-1 text-[11px] font-medium text-white transition-colors hover:border-blue-400"
                >
                  <GitHubMark className="h-3 w-3" />
                  <span>GitHub</span>
                </a>
                ) : (
                  <span className="relative z-10 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono-code text-[10px] text-slate-400">
                    Private / Proprietary
                  </span>
                )}
              </div>
            </SpotlightCard>
          );
        })}
        </div>
      )}
    </div>
  );
}
