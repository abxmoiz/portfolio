"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Download, ExternalLink, FileText } from "lucide-react";
import { CV_DOCUMENTS } from "@/data/profile";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const ROLE_FIT_LABELS: Record<string, string> = {
  "cv-data-ai-en": "Best for AI / Data Engineering",
  "cv-software-en": "Best for Java / Full-Stack",
};

/** Interactive tabbed CV switcher with live embedded PDF preview. */
export function CvViewerHub() {
  const [activeId, setActiveId] = useState(CV_DOCUMENTS[0]?.id ?? "");
  const active = CV_DOCUMENTS.find((c) => c.id === activeId) ?? CV_DOCUMENTS[0];

  if (!active) return null;

  return (
    <div className="space-y-6">
      {CV_DOCUMENTS.length > 1 && (
        <div
          role="tablist"
          aria-label="CV Track"
          className="grid grid-cols-1 gap-2 rounded-2xl border border-white/15 bg-[#050e24]/90 p-2 shadow-inner sm:grid-cols-2"
        >
          {CV_DOCUMENTS.map((cv) => {
            const isSelected = cv.id === active.id;
            return (
              <button
                key={cv.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(cv.id)}
                className={`relative flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition-all sm:text-sm ${
                  isSelected
                    ? "border border-amber-300/40 font-bold text-slate-950 shadow-lg shadow-orange-500/30"
                    : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/10 hover:text-white"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="cv-tab-pill"
                    transition={{ type: "spring", stiffness: 340, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-400 via-amber-400 to-amber-300 shadow-md"
                  />
                )}
                <FileText className="relative z-10 h-4 w-4 shrink-0" />
                <span className="relative z-10 truncate">{cv.title}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-5">
          <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/15 px-2.5 py-0.5 text-[11px] text-blue-200">
                  <FileText className="h-3 w-3" />
                  {active.language}
                </span>
                <span className="font-mono-code text-[10px] text-slate-400">
                  {active.updated}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                {active.title}
              </h2>

              {ROLE_FIT_LABELS[active.id] && (
                <span className="mt-2 inline-block rounded-full border border-orange-400/30 bg-orange-500/10 px-2.5 py-0.5 text-[11px] font-medium text-orange-300">
                  {ROLE_FIT_LABELS[active.id]}
                </span>
              )}

              <p className="mt-3 text-xs font-medium text-orange-400">{active.focus}</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {active.summary}
              </p>

              <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                {active.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-200 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-2">
              <a
                href={active.pdfPath}
                download
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 text-xs font-semibold text-slate-950 transition-colors hover:bg-orange-400 sm:text-sm"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>Download PDF</span>
              </a>

              <a
                href={active.pdfPath}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-black px-4 text-xs font-medium text-white transition-colors hover:border-orange-400 sm:text-sm"
              >
                <ExternalLink className="h-4 w-4 shrink-0" />
                <span>Open Full PDF</span>
              </a>
            </div>
          </SpotlightCard>
        </div>

        <div className="lg:col-span-7">
          <div className="hairline-card flex h-full min-h-[480px] flex-col overflow-hidden rounded-2xl bg-[#0B101D]/90 lg:min-h-[640px]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="font-mono-code text-xs text-slate-300">
                Live PDF Preview · {active.title}
              </span>
              <a
                href={active.pdfPath}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-orange-300 hover:underline"
              >
                <span>Expand</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <iframe
              key={active.pdfPath}
              src={`${active.pdfPath}#navpanes=0&view=FitH`}
              title={`${active.title} Preview`}
              className="w-full flex-1 bg-white"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
