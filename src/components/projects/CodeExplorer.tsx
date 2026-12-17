"use client";

import { useState } from "react";
import { Check, Copy, FileCode2 } from "lucide-react";

export interface HighlightedSnippet {
  filename: string;
  language: string;
  description: string;
  code: string;
  html: string;
}

/** Multi-tab Shiki syntax-highlighted code explorer with copy-to-clipboard. */
export function CodeExplorer({ snippets }: { snippets: HighlightedSnippet[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const current = snippets[activeIdx];
  if (!current) return null;

  const copyCode = async () => {
    await navigator.clipboard.writeText(current.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="hairline-card overflow-hidden rounded-2xl bg-[#0B101D]/90">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-orange-400/20 bg-[#171A22]/80 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {snippets.map((snippet, idx) => (
            <button
              key={snippet.filename}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-mono-code transition-colors ${
                idx === activeIdx
                  ? "border border-blue-400/40 bg-blue-500/15 text-blue-300"
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
              }`}
            >
              <FileCode2 className="h-3.5 w-3.5" />
              {snippet.filename}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => void copyCode()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-orange-400/25 bg-[#0B101D] px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-orange-400/60 hover:text-orange-300"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-orange-400" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>

      <p className="border-b border-orange-400/15 bg-[#0B101D]/60 px-4 py-2 text-xs text-slate-400">
        {current.description}
      </p>

      <div
        className="overflow-x-auto bg-[#0B101D]/70 p-4 text-xs sm:text-sm leading-relaxed [&_pre]:!bg-transparent [&_pre]:!p-0"
        dangerouslySetInnerHTML={{ __html: current.html }}
      />
    </div>
  );
}
