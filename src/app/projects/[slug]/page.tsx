import { ProjectVisual } from "@/components/charts/ProjectVisual";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { FEATURED_PROJECTS, getProjectBySlug } from "@/data/projects";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ProjectAgentCard } from "@/components/projects/ProjectAgentCard";
import { ProjectBackLink } from "@/components/projects/ProjectBackLink";

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found | Portfolio" };
  }
  return {
    title: `${project.title} | Portfolio`,
    description: project.tagline,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="space-y-8">
      <div>
        <ProjectBackLink />

        <SpotlightCard className="mt-4 p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <span className="font-mono-code text-xs uppercase tracking-widest text-blue-400">
                {project.subtitle} · {project.category} · {project.year}
              </span>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {project.title}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">{project.tagline}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-orange-400/50 bg-orange-500/15 px-4 py-2.5 text-xs font-semibold text-orange-100 transition-colors hover:border-orange-400 hover:bg-orange-500/25"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.5.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0012 2z" />
                </svg>
                View Source on GitHub
              </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-orange-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/20"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Demo
                </a>
              )}
            </div>
          </div>

          <ProjectVisual slug={project.slug} className="mt-6 h-48 w-full sm:h-64" />

          <div className="mt-6 border-t border-white/10 pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Overview
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
              {project.overview}
            </p>

            <h2 className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-200">
              Key Highlights
            </h2>
            <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {project.features.slice(0, 4).map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 rounded-xl border border-orange-400/20 bg-[#0B101D]/75 p-3 text-xs text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {project.tags.length > 0 && (
              <div className="mt-6 border-t border-white/10 pt-5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                  Tech Stack
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-[#0B101D]/80 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </SpotlightCard>
      </div>

      {/* INTERACTIVE AI AGENT SUMMARY & Q&A (BACKED BY FULL GITHUB README) */}
      <section className="space-y-4">
        <ProjectAgentCard projectTitle={project.title} projectSlug={project.slug} />
      </section>
    </div>
  );
}
