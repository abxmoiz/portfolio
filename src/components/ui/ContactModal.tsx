"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

/** Hero Contact Me button/card + instant modal with direct message form, Gmail Web, Copy, and Phone. */
export function ContactHeroButton({
  variant = "hero",
  open: controlledOpen,
  onOpenChange,
  className,
}: {
  variant?: "hero" | "card" | "nav" | "pill";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  useEffect(() => {
    setMounted(true);
  }, []);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const closeModal = useCallback(() => {
    setOpen(false);
    setSent(false);
    setSavedOnly(false);
    setError(null);
  }, [setOpen]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closeModal]);

  const copyValue = async (val: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in non-secure context
    }
  };

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || sending) return;
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, company }),
      });
      if (res.ok) {
        let data: { ok?: boolean; saved?: boolean; emailSent?: boolean } | null = null;
        try {
          data = (await res.json()) as { ok?: boolean; saved?: boolean; emailSent?: boolean };
        } catch {
          // Ignore non-JSON success body
        }
        setSavedOnly(Boolean(data?.saved && data?.emailSent === false));
        setSent(true);
        setName("");
        setEmail("");
        setMessage("");
        setCompany("");
      } else {
        let msg = "Direct messaging is currently unavailable. Please use Open in Gmail or Copy Email above.";
        try {
          const data = (await res.json()) as { error?: string };
          if (data?.error) {
            msg = `${data.error} Please use Open in Gmail or Copy Email above.`;
          }
        } catch {
          // Ignore non-JSON error body
        }
        setError(msg);
      }
    } catch {
      setError("Network error. Please use Open in Gmail or Copy Email above.");
    } finally {
      setSending(false);
    }
  };

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}&su=${encodeURIComponent(`Portfolio Inquiry - ${PROFILE.name}`)}`;

  return (
    <>
      {variant === "card" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-orange-400/45 bg-gradient-to-r from-blue-600/25 via-[#0B101D]/90 to-orange-600/25 p-4 text-left shadow-lg shadow-orange-500/10 transition-all hover:border-orange-400 hover:shadow-orange-500/25"
        >
          <div>
            <p className="font-mono-code text-[10px] uppercase tracking-widest text-orange-300">
              Let&apos;s Work Together
            </p>
            <p className="mt-0.5 text-base font-bold text-white">Contact Me Directly</p>
            <p className="text-[11px] text-slate-300">Send a message, email, or call</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-md transition-transform group-hover:scale-105">
            <Mail className="h-3.5 w-3.5" />
            Message
          </span>
        </button>
      ) : variant === "nav" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-orange-500 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-sm transition-colors hover:bg-orange-400 lg:px-3.5",
            className,
          )}
        >
          <Mail className="h-3.5 w-3.5" />
          <span>Contact</span>
        </button>
      ) : variant === "pill" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 text-xs sm:text-sm font-semibold text-slate-950 shadow-md shadow-orange-500/20 transition-all hover:bg-orange-400 hover:scale-[1.02]"
        >
          <Mail className="h-4 w-4 shrink-0 text-slate-950" />
          <span>Contact Me</span>
        </button>
      ) : (
        <MagneticButton onClick={() => setOpen(true)} className="w-full sm:w-auto">
          <span className="inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-500 px-4 py-2.5 text-sm font-bold text-slate-950 shadow-xl shadow-orange-500/20 transition-all hover:bg-orange-400 sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-base">
            <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
            Contact Me
          </span>
        </MagneticButton>
      )}

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeModal}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
              >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Direct Contact"
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="hairline-card max-h-[90dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-2xl bg-[#0B101D]/95 p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono-code text-[11px] uppercase tracking-widest text-orange-400">
                    Direct Contact
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-white">{PROFILE.name}</h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                    {PROFILE.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close contact dialog"
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Quick Copy Email & Phone */}
              <div className="mt-4 grid grid-cols-1 gap-2.5">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-orange-400/25 bg-[#0B101D]/90 p-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-2.5 transition-opacity hover:opacity-85"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                    <div className="min-w-0">
                      <p className="text-[10px] text-slate-400">Email</p>
                      <p className="break-all text-xs font-semibold text-white">{PROFILE.email}</p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => void copyValue(PROFILE.email, "email")}
                    className="shrink-0 rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:border-orange-400/50 hover:text-white"
                    title="Copy Email"
                  >
                    {copiedField === "email" ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {PROFILE.phone && (
                <div className="flex items-center justify-between gap-2 rounded-xl border border-orange-400/25 bg-[#0B101D]/90 p-3">
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="flex min-w-0 items-center gap-2.5 transition-opacity hover:opacity-85"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-orange-400" />
                    <div className="min-w-0">
                      <p className="text-[10px] text-slate-400">Phone</p>
                      <p className="text-xs font-semibold text-white">{PROFILE.phone}</p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => void copyValue(PROFILE.phone, "phone")}
                    className="shrink-0 rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:border-orange-400/50 hover:text-white"
                    title="Copy Phone"
                  >
                    {copiedField === "phone" ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                )}
              </div>

              {/* Direct On-Site Message Form (no Outlook required) */}
              {sent ? (
                <div className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-center">
                  <p className="text-sm font-semibold text-emerald-300">
                    {savedOnly ? "Message Saved!" : "Message Sent!"}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    {savedOnly
                      ? "Your message was saved to the portfolio database. I'll review it shortly."
                      : "Thanks for reaching out, I'll get back to you shortly."}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setSavedOnly(false);
                    }}
                    className="mt-3 text-xs font-medium text-blue-300 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSend} className="mt-4 space-y-2.5">
                  <input
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="hidden"
                  />
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/15 bg-[#0B101D]/90 px-3 py-2 text-base text-white placeholder:text-slate-400 focus:border-orange-400 focus:outline-none sm:text-sm"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email"
                      className="w-full rounded-xl border border-white/15 bg-[#0B101D]/90 px-3 py-2 text-base text-white placeholder:text-slate-400 focus:border-orange-400 focus:outline-none sm:text-sm"
                    />
                  </div>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message directly here..."
                    className="w-full resize-none rounded-xl border border-white/15 bg-[#0B101D]/90 px-3 py-2 text-base text-white placeholder:text-slate-400 focus:border-orange-400 focus:outline-none sm:text-sm"
                  />
                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-orange-400/30 bg-orange-500/10 px-3 py-2 text-xs text-orange-200"
                    >
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-orange-400 disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {sending ? "Sending..." : "Send Message Directly"}
                  </button>
                </form>
              )}

              {/* Gmail Web + LinkedIn Fallback */}
              <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-2">
                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-white hover:border-orange-400"
                >
                  <Mail className="h-3.5 w-3.5 text-orange-400" />
                  Open in Gmail
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0A66C2]/60 bg-[#0A66C2]/20 px-3 py-2 text-xs font-medium text-white hover:border-[#0b74de] hover:bg-[#0A66C2]/35"
                >
                  <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[#0A66C2] text-white">
                    <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current" aria-hidden="true">
                      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                    </svg>
                  </span>
                  LinkedIn
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              </div>
            </motion.div>
          </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
