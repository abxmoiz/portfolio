import type { ReactNode } from "react";

/** Numbered section header with an accent rule, used for every homepage section. */
export function SectionTitle({
  n,
  eyebrow,
  children,
  hint,
}: {
  n: string;
  eyebrow: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="font-mono-code text-[11px] font-bold tracking-[0.2em] text-orange-400">{n}</span>
        <span className="h-px w-8 bg-gradient-to-r from-orange-400 to-transparent" />
        <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-slate-400">{eyebrow}</span>
      </div>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">{children}</h2>
      {hint && <p className="mt-1.5 max-w-2xl text-xs text-slate-400 sm:text-sm">{hint}</p>}
    </div>
  );
}
