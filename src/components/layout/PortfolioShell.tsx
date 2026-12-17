"use client";

import type { ReactNode } from "react";
import { Preloader } from "@/components/layout/Preloader";
import { TopScrollLine } from "@/components/layout/TopScrollLine";
import { Navbar } from "@/components/layout/Navbar";
import { FloatingAgentBar } from "@/components/agent/FloatingAgentBar";

/** Root public portfolio shell with preloader, scroll indicator, navbar, footer, and AI agent bar. */
export function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Preloader />
      <TopScrollLine />
      <Navbar />
      <main className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pb-28 pt-20 sm:pt-24">
        {children}
        <footer className="mt-12 border-t border-white/10 pt-8 pb-6 text-center">
          <p className="text-sm sm:text-base font-semibold text-slate-200">
            Designed &amp; Developed by{" "}
            <span className="text-gradient-arctic font-bold">Abdul Moiz</span>
          </p>
          <p className="mt-2 font-mono-code text-xs text-slate-400">
            &copy; 2026 Abdul Moiz. All rights reserved.
          </p>
        </footer>
      </main>
      <FloatingAgentBar />
    </>
  );
}
