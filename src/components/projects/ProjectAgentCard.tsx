"use client";

import { ArrowUpRight, FileText, Terminal } from "lucide-react";

/** Clean, human-crafted repo assistant panel backed by the project's full GitHub README. */
export function ProjectAgentCard({
  projectTitle,
  projectSlug,
}: {
  projectTitle: string;
  projectSlug: string;
}) {
  const askAgent = (prompt: string) => {
    window.dispatchEvent(new CustomEvent("ha-ask-agent", { detail: { prompt, projectSlug } }));
  };

  const summaryPrompt = `Summarize ${projectTitle} in 3 concise points`;
  const prompts = [
    `How is the architecture of ${projectTitle} designed?`,
    `What were the key engineering trade-offs in ${projectTitle}?`,
    `What technologies and metrics stand out in ${projectTitle}?`,
    `What were the hardest technical challenges ${projectTitle} solved?`,
  ];

  return (
    <div className="hairline-card rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="min-w-0 flex-1">
          <h3 className="flex items-center gap-2.5 text-xl font-bold text-white">
            <Terminal className="h-5 w-5 shrink-0 text-orange-400" />
            Ask About {projectTitle}
          </h3>
          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
            Answers are grounded directly in the full GitHub README and architecture notes.
          </p>
        </div>

        <button
          type="button"
          onClick={() => askAgent(summaryPrompt)}
          className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-orange-400"
        >
          <FileText className="h-3.5 w-3.5" />
          Summarize Project
        </button>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => askAgent(prompt)}
            className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#080E1E]/80 px-4 py-3 text-left text-xs font-medium text-slate-200 transition-colors hover:border-orange-400/50 hover:text-white"
          >
            <span>{prompt}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-orange-400" />
          </button>
        ))}
      </div>
    </div>
  );
}
