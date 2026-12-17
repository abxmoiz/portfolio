"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MessageSquare, RotateCcw, Send, Terminal, X } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  citations?: { title: string; href: string }[];
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Hey! I'm the portfolio assistant. Ask me about projects, experience, tech stack, or CVs.",
};

const STARTER_PROMPTS = [
  "What did Abdul build at Premergency?",
  "How does his test automation work?",
  "Summarize the tech stack",
];

function renderInlineMarkdown(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-white/10 px-1 py-0.5 font-mono text-[12px] text-orange-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function renderMarkdownMessage(text: string): ReactNode {
  const lines = text.split("\n");
  const elements: ReactNode[] = [];
  let bulletItems: string[] = [];

  const flushBullets = (keyPrefix: string) => {
    if (bulletItems.length === 0) return;
    elements.push(
      <ul key={keyPrefix} className="my-1.5 list-disc space-y-1 pl-5">
        {bulletItems.map((item, idx) => (
          <li key={idx} className="leading-relaxed">
            {renderInlineMarkdown(item)}
          </li>
        ))}
      </ul>
    );
    bulletItems = [];
  };

  lines.forEach((line, idx) => {
    const bulletMatch = line.match(/^\s*[-*]\s+(.+)$/);
    if (bulletMatch) {
      bulletItems.push(bulletMatch[1]);
      return;
    }

    flushBullets(`bullets-${idx}`);

    if (!line.trim()) {
      elements.push(<div key={`sp-${idx}`} className="h-1.5" />);
      return;
    }

    elements.push(
      <p key={`p-${idx}`} className="leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  flushBullets("bullets-end");
  return <div className="space-y-1">{elements}</div>;
}

/** Persistent bottom AI agent bar + expandable glassmorphic assistant drawer. */
export function FloatingAgentBar() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const messagesRef = useRef<ChatMessage[]>(messages);
  const loadingRef = useRef(false);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const sendQuery = useCallback(async (queryText: string, projectSlug?: string, isPreset = false) => {
    const trimmed = queryText.trim();
    if (!trimmed || loadingRef.current) return;

    const history = messagesRef.current
      .slice(-4)
      .map((m) => ({ role: m.role, content: m.text }));

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setOpen(true);
    loadingRef.current = true;
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history, projectSlug, isPreset }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.reply || "I couldn't generate a response right now.",
          citations: data.citations ?? [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          text: "Network error reaching the portfolio agent.",
        },
      ]);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const onAskAgent = (e: Event) => {
      const custom = e as CustomEvent<{ prompt?: string; projectSlug?: string }>;
      if (custom.detail?.prompt) {
        void sendQuery(custom.detail.prompt, custom.detail.projectSlug, true);
      }
    };
    window.addEventListener("ha-ask-agent", onAskAgent);
    return () => window.removeEventListener("ha-ask-agent", onAskAgent);
  }, [sendQuery]);

  const handleClearChat = () => {
    if (loadingRef.current) return;
    setMessages([WELCOME_MESSAGE]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuery(input);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.aside
            role="dialog"
            aria-label="Portfolio Knowledge Agent"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="hairline-card fixed right-4 bottom-4 left-4 z-50 flex max-h-[75dvh] flex-col overflow-hidden rounded-2xl bg-[#07122e]/98 shadow-2xl shadow-black/80 sm:left-auto sm:w-[440px]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/10 text-orange-400">
                  <Terminal className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-semibold tracking-wide text-slate-100">
                  Portfolio Assistant
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleClearChat}
                  aria-label="Clear chat"
                  title="Clear chat"
                  className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close agent drawer"
                  className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              data-lenis-prevent
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 text-sm"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={
                    m.role === "user"
                      ? "ml-auto max-w-[85%] rounded-2xl rounded-br-sm border border-blue-400/30 bg-blue-500/20 px-3.5 py-2.5 text-slate-100"
                      : "mr-auto max-w-[92%] space-y-2 rounded-2xl rounded-bl-sm border border-white/10 bg-white/5 px-3.5 py-2.5 text-slate-200"
                  }
                >
                  {m.role === "assistant" ? (
                    renderMarkdownMessage(m.text)
                  ) : (
                    <p className="whitespace-pre-line leading-relaxed">{m.text}</p>
                  )}
                  {m.citations && m.citations.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {m.citations.map((c, idx) => (
                        <Link
                          key={`${c.href}-${c.title}-${idx}`}
                          href={c.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 rounded-full border border-blue-400/30 bg-blue-500/15 px-2.5 py-0.5 text-[11px] text-blue-300 transition-colors hover:bg-blue-500/25"
                        >
                          <span>{c.title}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {loading && (
                <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300">
                  <Terminal className="h-3.5 w-3.5 animate-pulse text-orange-400" />
                  <span>Thinking...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-4 py-2">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendQuery(prompt, undefined, true)}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300 transition-colors hover:border-blue-400/40 hover:text-blue-300"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-[#050d24] px-3.5 py-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about stack, roles, or projects..."
                className="min-w-0 flex-1 bg-transparent text-base sm:text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading}
                aria-label="Send message"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-500 text-slate-950 transition-colors hover:bg-orange-400 disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ask me anything about this portfolio"
          className="hairline-card fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-[#07122e]/95 px-4 py-2.5 text-xs font-semibold text-white shadow-xl shadow-black/60 transition-all hover:scale-105 hover:border-orange-400 sm:right-6 sm:bottom-6"
        >
          <MessageSquare className="h-4 w-4 shrink-0 text-orange-400" />
          <span>Ask me anything</span>
        </button>
      )}
    </>
  );
}
