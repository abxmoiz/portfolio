import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Download,
  FileText,
  Globe2,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ContactHeroButton } from "@/components/ui/ContactModal";
import { TechIcon } from "@/components/ui/TechIcon";
import { TechSwitcher } from "@/components/home/TechSwitcher";
import { ProjectsShowcase } from "@/components/home/ProjectsShowcase";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TechMarquee } from "@/components/home/TechMarquee";
import { EngineeringInNumbers } from "@/components/charts/EngineeringInNumbers";
import { StatsStrip } from "@/components/charts/StatsStrip";
import { CareerTimeline } from "@/components/charts/CareerTimeline";
import { ExperienceShowcase } from "@/components/home/ExperienceShowcase";
import { CERTIFICATIONS, CV_DOCUMENTS, EDUCATION_ITEMS, PROFILE } from "@/data/profile";

function GitHubMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`fill-current ${className}`} aria-hidden="true">
      <path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.5.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0012 2z" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="space-y-10 sm:space-y-14">
      {/* SUMMARY / HERO */}
      <section id="about" className="scroll-mt-28">
        <SpotlightCard className="p-5 sm:p-8 lg:p-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="min-w-0 lg:col-span-8">
              <div>
                <div className="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1 text-xs text-blue-200">
                  <span>{PROFILE.status}</span>
                </div>
              </div>

              <div className="mt-4 flex flex-row items-center gap-3.5 sm:mt-5 sm:gap-6">
                <Image
                  src="/images/abdul-moiz.jpg"
                  alt={PROFILE.name}
                  width={128}
                  height={128}
                  priority
                  className="h-20 w-20 shrink-0 rounded-full border-2 border-orange-400/60 object-cover object-[50%_20%] shadow-lg shadow-black/40 sm:h-32 sm:w-32"
                />
                <div className="min-w-0">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-5xl xl:text-6xl">
                    <span className="text-gradient-arctic">{PROFILE.name}</span>
                  </h1>
                  <p className="mt-0.5 text-sm font-medium text-slate-100 sm:mt-2 sm:text-lg">
                    {PROFILE.headline}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-300 sm:mt-2 sm:text-sm">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                    <span>{PROFILE.location}</span>
                  </p>
                </div>
              </div>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200 sm:mt-6 sm:text-base">
                {PROFILE.bio}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <ContactHeroButton />
                <MagneticButton href="#projects" className="w-full sm:w-auto">
                  <span className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-orange-400/60 sm:px-5 sm:py-3">
                    <Layers className="h-4 w-4 text-blue-400" />
                    Projects
                    <ArrowDownRight className="h-4 w-4" />
                  </span>
                </MagneticButton>
                <MagneticButton href="/cv/Abdul_Moiz_Resume.pdf" target="_blank" className="w-full sm:w-auto">
                  <span className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/15 px-4 py-2.5 text-sm font-medium text-orange-100 transition-colors hover:border-orange-400 sm:px-5 sm:py-3">
                    <FileText className="h-4 w-4 text-orange-400" />
                    Download CV
                  </span>
                </MagneticButton>
                <MagneticButton href={PROFILE.githubUrl} target="_blank" className="w-full sm:w-auto">
                  <span className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/20 bg-black px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-orange-400 sm:py-3">
                    <GitHubMark className="h-4 w-4 text-white" />
                    GitHub
                  </span>
                </MagneticButton>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-4">
              <div className="rounded-2xl border border-white/12 bg-[#0B101D]/90 p-5 shadow-inner space-y-4">
                <div>
                  <p className="font-mono-code text-[10px] uppercase tracking-widest text-orange-300">
                    Focus
                  </p>
                  <p className="mt-1 text-sm font-medium leading-snug text-slate-100">
                    Full-Stack Software Engineering, Test Automation &amp; Geospatial Data Products
                  </p>
                </div>

                <div className="border-t border-white/10 pt-3.5">
                  <p className="font-mono-code text-[10px] uppercase tracking-widest text-blue-300">
                    Core Stack
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    React / TypeScript · Java (Spring Boot) · PostgreSQL / PostGIS · Vitest &amp; JUnit
                  </p>
                </div>

                <div className="border-t border-white/10 pt-3.5">
                  <p className="inline-flex items-center gap-1.5 font-mono-code text-[10px] uppercase tracking-widest text-slate-400">
                    <Globe2 className="h-3.5 w-3.5 text-blue-400" />
                    Languages
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {PROFILE.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs font-medium text-slate-200"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </section>

      {/* HEADLINE NUMBERS */}
      <ScrollReveal>
        <StatsStrip />
      </ScrollReveal>

      <TechMarquee />

      {/* EXPERIENCE */}
      <section id="experience" className="scroll-mt-28 space-y-6">
        <ScrollReveal>
          <SectionTitle n="01" eyebrow="Career" hint="Four roles, from QA to full-stack engineering.">
            Experience
          </SectionTitle>
        </ScrollReveal>

        <ScrollReveal delay={0.04}>
          <CareerTimeline />
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <ExperienceShowcase />
        </ScrollReveal>
      </section>

      {/* IMPACT */}
      <section id="impact" className="scroll-mt-28 space-y-6">
        <ScrollReveal>
          <SectionTitle n="02" eyebrow="Impact" hint="Counted from my own merged git history at Premergency, not estimated.">
            Premergency in Numbers
          </SectionTitle>
        </ScrollReveal>
        <EngineeringInNumbers />
      </section>

      {/* SELECTED PROJECTS */}
      <section id="projects" className="scroll-mt-28 space-y-6">
        <ScrollReveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionTitle n="03" eyebrow="Work" hint="Production work at Premergency plus my final-year IoT project. Open any card for the engineering trade-offs.">
              Selected Projects
            </SectionTitle>
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-blue-400"
          >
            <GitHubMark className="h-3.5 w-3.5" />
            <span>@{PROFILE.handle}</span>
          </a>
        </ScrollReveal>

        <ProjectsShowcase />
      </section>

      {/* CORE SKILLS */}
      <section id="skills" className="scroll-mt-28 space-y-6">
        <ScrollReveal>
          <SectionTitle n="04" eyebrow="Toolbox">
            Core Skills
          </SectionTitle>
        </ScrollReveal>

        <SpotlightCard className="p-6 sm:p-8">
          <TechSwitcher />
        </SpotlightCard>
      </section>

      {/* EDUCATION & CERTIFICATIONS */}
      <section id="credentials" className="scroll-mt-28 space-y-6">
        <div id="education" className="scroll-mt-28" aria-hidden="true" />
        <ScrollReveal>
          <SectionTitle n="05" eyebrow="Background">
            Education &amp; Certifications
          </SectionTitle>
        </ScrollReveal>

        <SpotlightCard className="p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              {EDUCATION_ITEMS.map((edu, idx) => (
                <div
                  key={edu.id}
                  className={idx > 0 ? "mt-8 border-t border-white/10 pt-8" : ""}
                >
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-medium text-blue-300">
                      <GraduationCap className="h-4 w-4 shrink-0 text-blue-400" />
                      {edu.institution}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-orange-400/35 bg-orange-500/15 px-2.5 py-0.5 font-mono-code text-[11px] font-medium text-orange-200">
                      {edu.distinction}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                      {edu.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono-code">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {edu.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {edu.highlights.slice(0, 3).map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
              <p className="font-mono-code text-[10px] uppercase tracking-widest text-slate-400">
                Certifications
              </p>
              <div className="mt-3 divide-y divide-white/10">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex flex-col gap-2 py-3.5 first:pt-1 last:pb-0"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 shrink-0">
                        <TechIcon iconKey={cert.iconKey} size="sm" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-white">{cert.title}</h3>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {cert.issuer} · {cert.issued}
                          {cert.credentialId ? ` · ID ${cert.credentialId}` : ""}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                          {cert.focus}
                        </p>
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-white transition-colors hover:border-orange-400/60 hover:text-orange-200"
                          >
                            {cert.credentialUrl.startsWith("/") ? "View Certificate" : "Verify Credential"}
                            <ArrowUpRight className="h-3 w-3 text-orange-400" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </section>

      {/* CV HUB & CONTACT */}
      <section id="contact" className="scroll-mt-28 grid gap-4 md:grid-cols-2">
        <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-8">
          <div>
            <h3 className="text-xl font-bold text-white">Curriculum Vitae</h3>
            <div className="mt-4 divide-y divide-white/10">
            {CV_DOCUMENTS.map((cv) => {
              const isPlaceholder = !cv.pdfPath || cv.pdfPath.startsWith("#");
              return (
                <div
                  key={cv.id}
                  className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
                >
                  {isPlaceholder ? (
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-medium text-white">
                          {cv.title}
                        </p>
                        <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono-code text-[10px] text-slate-200">
                          {cv.language}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-400">{cv.focus}</p>
                    </div>
                  ) : (
                    <a href={cv.pdfPath} target="_blank" rel="noreferrer" className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-medium text-white hover:text-orange-300">
                          {cv.title}
                        </p>
                        <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono-code text-[10px] text-slate-200">
                          {cv.language}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-400">{cv.focus}</p>
                    </a>
                  )}
                  <div className="flex shrink-0 items-center gap-2">
                    {isPlaceholder ? (
                      <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono-code text-[11px] text-slate-300">
                        Add PDF
                      </span>
                    ) : (
                      <>
                        <a
                          href={cv.pdfPath}
                          target="_blank"
                          rel="noreferrer"
                          title="Open PDF in browser"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-orange-400 hover:text-orange-300"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={cv.pdfPath}
                          download
                          title="Download PDF"
                          className="inline-flex items-center gap-1 rounded-full border border-orange-400/35 bg-orange-500/15 px-2.5 py-1 text-[11px] font-medium text-orange-200 transition-colors hover:bg-orange-500/25"
                        >
                          <Download className="h-3 w-3" />
                          <span>PDF</span>
                        </a>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <h3 className="text-xl font-bold text-white">Get in Touch</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              Based in {PROFILE.location}. Happy to talk about software engineering, QA automation and geospatial projects.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-3 min-[1360px]:grid-cols-2">
            <ContactHeroButton variant="pill" />
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-blue-400/35 bg-blue-500/15 px-4 text-xs sm:text-sm font-medium text-blue-200 transition-all hover:border-blue-400/60 hover:bg-blue-500/25 hover:scale-[1.02]"
            >
              <Mail className="h-4 w-4 shrink-0 text-blue-400" />
              <span className="truncate">{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2.5 rounded-xl border border-[#0A66C2]/60 bg-[#0A66C2]/20 px-4 text-xs sm:text-sm font-medium text-white transition-all hover:border-[#0b74de] hover:bg-[#0A66C2]/35 hover:scale-[1.02]"
            >
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#0A66C2] text-white">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </span>
              <span>LinkedIn Profile</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-black/80 px-4 text-xs sm:text-sm font-medium text-white transition-all hover:border-orange-400/60 hover:scale-[1.02]"
            >
              <GitHubMark className="h-4 w-4 shrink-0" />
              <span>GitHub / @{PROFILE.handle}</span>
            </a>
          </div>
        </SpotlightCard>
      </section>
    </div>
  );
}
