"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const BACK_TARGETS: Record<string, { href: string; label: string }> = {
  about: { href: "/#about", label: "Back to At a Glance" },
  experience: { href: "/#experience", label: "Back to Experience" },
  projects: { href: "/#projects", label: "Back to All Projects" },
};

/** Context-aware back link remembering whether the visitor arrived from At a Glance, Experience, or Projects. */
export function ProjectBackLink() {
  const [target, setTarget] = useState(BACK_TARGETS.projects);

  useEffect(() => {
    const from = new URLSearchParams(window.location.search).get("from");
    if (from && BACK_TARGETS[from]) {
      setTarget(BACK_TARGETS[from]);
    }
  }, []);

  return (
    <Link
      href={target.href}
      className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/35 bg-orange-500/10 px-3.5 py-1.5 text-xs font-semibold text-orange-300 transition-colors hover:border-orange-400 hover:bg-orange-500/20 hover:text-orange-200"
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      {target.label}
    </Link>
  );
}
