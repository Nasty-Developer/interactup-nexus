"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, Send, Trash2, X } from "lucide-react";
import { GuideIcon } from "@/components/guide-icon";
import { answerFor, defaultFollowUps, type GuideAnswer } from "@/content/guide";
import { site } from "@/content/site";

type Turn = {
  id: number;
  from: "guide" | "you";
  text: string;
  links?: GuideAnswer["links"];
  followUps?: string[];
};

const WELCOME: GuideAnswer = {
  text: "I am the InteractUp Guide. I answer from InteractUp's published programme pages, locally in your browser, with no AI service and no tracking. Ask me about programmes, joining, costs, speaking practice or partnerships.",
  links: [
    { label: "Browse programmes", href: "/initiatives" },
    { label: "Find your circle", href: "/community/circles" },
  ],
  followUps: defaultFollowUps,
};

let nextId = 1;
const turn = (t: Omit<Turn, "id">): Turn => ({ id: nextId++, ...t });

export function FloatingActions() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [turns, setTurns] = useState<Turn[]>([turn({ from: "guide", ...WELCOME })]);
  const [thinking, setThinking] = useState(false);

  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    launcher.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        close();
      }
    };
    document.addEventListener("keydown", onKey);
    const id = window.setTimeout(() => field.current?.focus(), 80);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(id);
    };
  }, [open, close]);

  useEffect(() => {
    if (!open) return;
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns, open, thinking]);

  const ask = useCallback((raw: string) => {
    const question = raw.trim();
    if (!question) return;
    setInput("");
    setTurns((prev) => [...prev, turn({ from: "you", text: question })]);
    setThinking(true);

    // A short delay only so the reply does not snap in before the question is
    // readable. The answer itself is computed locally and synchronously.
    window.setTimeout(() => {
      const answer = answerFor(question);
      setTurns((prev) => [
        ...prev,
        turn({ from: "guide", text: answer.text, links: answer.links, followUps: answer.followUps }),
      ]);
      setThinking(false);
    }, 260);
  }, []);

  const clear = useCallback(() => {
    setTurns([turn({ from: "guide", ...WELCOME })]);
    setInput("");
    field.current?.focus();
  }, []);

  return (
    <div className="floating-actions fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <div
          ref={panel}
          id="guide-panel"
          role="dialog"
          aria-label="InteractUp Guide"
          className="flex max-h-[min(72vh,560px)] w-[min(calc(100vw-2rem),384px)] flex-col overflow-hidden rounded-[18px] border border-line-strong bg-paper shadow-[0_24px_60px_-18px_rgba(17,19,32,0.45)]"
        >
          <div className="flex items-start justify-between gap-3 border-b border-line bg-raised px-4 py-3">
            <div>
              <p className="flex items-center gap-1.5 text-[0.86rem] font-semibold text-ink">
                <GuideIcon size={14} className="text-violet" />
                InteractUp Guide
              </p>
              <p className="mt-0.5 text-[0.72rem] leading-snug text-muted">
                Local answers, no AI service, nothing stored.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={clear}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-deep hover:text-ink"
                aria-label="Clear the conversation"
              >
                <Trash2 size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={close}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-deep hover:text-ink"
                aria-label="Close the InteractUp Guide"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={log}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            aria-live="polite"
            aria-relevant="additions text"
          >
            {turns.map((t) => (
              <div key={t.id} className={t.from === "you" ? "flex justify-end" : ""}>
                <div
                  className={
                    t.from === "you"
                      ? "max-w-[85%] rounded-[14px] rounded-br-[4px] bg-ink px-3.5 py-2.5 text-[0.84rem] leading-relaxed text-paper"
                      : "max-w-[92%] rounded-[14px] rounded-bl-[4px] border border-line bg-raised px-3.5 py-2.5 text-[0.84rem] leading-relaxed text-soft"
                  }
                >
                  <p>{t.text}</p>
                  {t.links && t.links.length > 0 && (
                    <ul className="mt-2.5 space-y-1.5">
                      {t.links.map((l) => (
                        <li key={l.href + l.label}>
                          {l.external ? (
                            <a
                              href={l.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[0.8rem] font-medium text-violet underline decoration-violet/30 underline-offset-2 hover:decoration-violet"
                            >
                              {l.label}
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </a>
                          ) : (
                            <a
                              href={l.href}
                              className="inline-flex items-center gap-1 text-[0.8rem] font-medium text-violet underline decoration-violet/30 underline-offset-2 hover:decoration-violet"
                            >
                              {l.label}
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}

            {thinking && (
              <p className="text-[0.78rem] text-muted" role="status">
                Checking the programme pages…
              </p>
            )}
          </div>

          {(() => {
            const last = [...turns].reverse().find((t) => t.from === "guide");
            const chips = last?.followUps ?? defaultFollowUps;
            return (
              <div className="flex flex-wrap gap-1.5 border-t border-line px-4 py-2.5">
                {chips.slice(0, 3).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => ask(q)}
                    className="rounded-full border border-line bg-paper px-2.5 py-1 text-[0.72rem] text-soft transition-colors hover:border-ink hover:text-ink"
                  >
                    {q}
                  </button>
                ))}
              </div>
            );
          })()}

          <form
            className="flex items-center gap-2 border-t border-line px-3 py-3"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <label htmlFor="guide-input" className="sr-only">
              Ask the InteractUp Guide a question
            </label>
            <input
              id="guide-input"
              ref={field}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={280}
              placeholder="Ask about programmes, costs, joining…"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-full border border-line bg-paper px-3.5 py-2 text-[0.84rem] text-ink outline-none placeholder:text-muted focus:border-ink"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-opacity disabled:opacity-40"
              aria-label="Send question"
            >
              <Send size={15} aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      <div className="flex items-center gap-2">
        <a
          href={`${site.whatsapp}?text=${encodeURIComponent("Hi InteractUp team, I found you through the Nexus redesign and would like to know more about your programmes.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-paper text-ink shadow-[0_10px_28px_-12px_rgba(17,19,32,0.5)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
          aria-label="Message InteractUp on WhatsApp (opens in a new tab)"
        >
          <MessageCircle size={18} aria-hidden="true" />
        </a>

        <button
          ref={launcher}
          type="button"
          onClick={() => (open ? close() : setOpen(true))}
          aria-expanded={open}
          aria-controls="guide-panel"
          className="guide-fab inline-flex items-center gap-2 rounded-full bg-ink px-4 py-3 text-[0.82rem] font-semibold text-paper shadow-[0_14px_34px_-14px_rgba(17,19,32,0.7)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
        >
          {open ? <X size={15} aria-hidden="true" /> : <GuideIcon size={15} />}
          <span>{open ? "Close" : "Ask the Guide"}</span>
        </button>
      </div>
    </div>
  );
}
