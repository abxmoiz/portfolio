"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ContactHeroButton } from "@/components/ui/ContactModal";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Education", href: "/#credentials" },
  { label: "CVs", href: "/#contact" },
  { label: "My Journey", href: "/life" },
];

/** The one highlighted toolbar entry: the personal journey page. */
function JourneyLink({ className, onMouseEnter }: { className?: string; onMouseEnter?: () => void }) {
  return (
    <Link
      href="/life"
      onMouseEnter={onMouseEnter}
      className={cn(
        "inline-flex shrink-0 rounded-full bg-gradient-to-r from-orange-500 via-amber-300 to-blue-500 p-[2px] shadow-[0_0_18px_rgba(249,115,22,0.6)] transition-transform hover:scale-105",
        className
      )}
    >
      <span className="whitespace-nowrap rounded-full bg-[#0B101D] px-2.5 py-1 text-xs font-bold text-white lg:px-3.5 lg:py-1.5 lg:text-sm">
        ✦ <span className="hidden sm:inline">My </span>Journey
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const currentRouteHref =
    NAV_LINKS.find(
      (item) =>
        pathname === item.href ||
        (item.href === "/#projects" && pathname.startsWith("/projects"))
    )?.href ?? null;
  const activePillHref = hovered ?? currentRouteHref;

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-40 mx-auto w-full max-w-[1440px] bg-gradient-to-b from-[#07122e] via-[#07122e]/90 to-transparent px-4 pt-3 pb-2 sm:px-6 sm:pt-4 lg:px-8"
    >
      <nav className="hairline-card flex items-center justify-between rounded-full bg-[#07122e] px-3.5 py-2 sm:px-6 sm:py-3 shadow-xl shadow-black/60">
        <Link
          href="/"
          onClick={() => {
            setMobileOpen(false);
            window.dispatchEvent(new Event("ha-replay-intro"));
          }}
          className="group flex min-w-0 shrink items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
        >
          <span className="shrink-0 transition-transform duration-300 group-hover:scale-110">
            <BrandLogo size={32} />
          </span>
          <span className="truncate font-medium tracking-tight text-white text-xs sm:text-base md:text-sm lg:text-base">
            {PROFILE.name}
          </span>
        </Link>

        <div
          className="hidden items-center gap-0.5 md:flex lg:gap-1.5 xl:gap-2"
          onMouseLeave={() => setHovered(null)}
        >
          {NAV_LINKS.map((item) => {
            const isCurrentRoute = currentRouteHref === item.href;
            const showPill = activePillHref === item.href;
            if (item.href === "/life") {
              return <JourneyLink key={item.href} onMouseEnter={() => setHovered(null)} className="ml-1" />;
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHovered(item.href)}
                className={cn(
                  "relative rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors lg:px-3.5 lg:py-2 lg:text-sm",
                  showPill || isCurrentRoute
                    ? "text-white"
                    : "text-slate-300 hover:text-white"
                )}
              >
                {showPill && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full border border-orange-400/35 bg-white/10"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:gap-2.5">
          <JourneyLink onMouseEnter={() => setHovered(null)} className="md:hidden" />
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#0A66C2] text-white shadow-sm shadow-[#0A66C2]/40 transition-transform hover:scale-105 hover:bg-[#0b74de]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
              <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
            </svg>
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="hidden h-8 w-8 sm:flex sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/20 bg-black text-white transition-colors hover:border-orange-400"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
              <path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.5.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0012 2z" />
            </svg>
          </a>
          <ContactHeroButton
            variant="nav"
            open={contactOpen}
            onOpenChange={setContactOpen}
            className="hidden md:inline-flex"
          />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-orange-400/60 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="hairline-card mt-2 flex flex-col gap-1 rounded-2xl bg-[#07122e]/95 p-2 shadow-xl shadow-black/50 md:hidden"
          >
            {NAV_LINKS.map((item) => {
              const isCurrentRoute = currentRouteHref === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
                    isCurrentRoute
                      ? "border border-orange-400/35 bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setContactOpen(true);
              }}
              className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-3.5 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-orange-400"
            >
              <Mail className="h-4 w-4" />
              <span>Contact</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
