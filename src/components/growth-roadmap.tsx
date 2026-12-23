"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardCheck,
  Printer,
  RotateCcw,
} from "lucide-react";
import { buildRoadmap, roadmapGoals, timeBudgets } from "@/content/roadmap";
import { getInitiative } from "@/content/initiatives";
import { readGoal } from "@/lib/goal";

const STORAGE_KEY = "iu-roadmap-v1";

type Stored = { goal: string; minutes: number; done: number[] };

function readStored(): Stored | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Stored>;
    if (!parsed || typeof parsed.goal !== "string") return null;
    return {
      goal: parsed.goal,
      minutes: typeof parsed.minutes === "number" ? parsed.minutes : 15,
      done: Array.isArray(parsed.done) ? parsed.done.filter((n) => typeof n === "number") : [],
    };
  } catch {
    return null;
  }
}

const kindLabel: Record<string, string> = {
  diagnose: "Diagnose",
  practice: "Practice",
  join: "Join",
  apply: "Apply",
  review: "Review",
};

export function GrowthRoadmap() {
  const [goalKey, setGoalKey] = useState<string | null>(null);
  const [minutes, setMinutes] = useState(15);
  const [done, setDone] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);
  const [restored, setRestored] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  // Read saved progress after paint so the server-rendered markup always matches.
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const stored = readStored();
      if (stored && roadmapGoals.some((g) => g.key === stored.goal)) {
        setGoalKey(stored.goal);
        setMinutes(stored.minutes);
        setDone(stored.done);
        setRestored(true);
      } else {
        // No saved plan yet: honour a carried goal (query string first, then the
        // goal the visitor picked on the homepage or in the matcher).
        const params = new URLSearchParams(window.location.search);
        const fromQuery = params.get("goal");
        const carried = readGoal();
        const candidate =
          fromQuery && roadmapGoals.some((g) => g.key === fromQuery) ? fromQuery : carried?.roadmap ?? null;
        if (candidate && roadmapGoals.some((g) => g.key === candidate)) setGoalKey(candidate);
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const persist = useCallback((next: Stored) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage can be blocked; the plan still works for this session */
    }
  }, []);

  const goal = roadmapGoals.find((g) => g.key === goalKey) ?? null;
  const plan = useMemo(() => (goal ? buildRoadmap(goal.key, minutes) : []), [goal, minutes]);
  const totalMinutes = plan.reduce((sum, d) => sum + d.minutes, 0);
  const completeCount = plan.filter((d) => done.includes(d.day)).length;

  const chooseGoal = (key: string) => {
    setGoalKey(key);
    setDone([]);
    setRestored(false);
    persist({ goal: key, minutes, done: [] });
  };

  const chooseMinutes = (value: number) => {
    setMinutes(value);
    if (goalKey) persist({ goal: goalKey, minutes: value, done });
  };

  const toggleDay = (day: number) => {
    const next = done.includes(day) ? done.filter((d) => d !== day) : [...done, day];
    setDone(next);
    if (goalKey) persist({ goal: goalKey, minutes, done: next });
  };

  const reset = () => {
    setGoalKey(null);
    setDone([]);
    setRestored(false);
    setCopied(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  const copyPlan = async () => {
    if (!goal) return;
    const text = [
      `My 7-day InteractUp plan · ${goal.label}`,
      `Goal: ${goal.outcome}`,
      "",
      ...plan.map(
        (d) =>
          `Day ${d.day} · ${d.title} (${d.minutes} min)\n${d.task}${
            d.programme ? `\nProgramme: ${getInitiative(d.programme)?.name ?? ""}` : ""
          }`,
      ),
      "",
      "Built from verified InteractUp programmes on this independent redesign.",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  // ---------------- goal picker ----------------
  if (!goal) {
    return (
      <div>
        <fieldset>
          <legend className="h2 mb-2 max-w-[32ch] text-ink">What are you actually trying to fix?</legend>
          <p className="mb-7 max-w-[56ch] text-[0.92rem] text-soft">
            Pick one. The plan below is assembled from programmes InteractUp really runs, not from a
            generic productivity template.
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {roadmapGoals.map((g) => (
              <button
                key={g.key}
                type="button"
                onClick={() => chooseGoal(g.key)}
                className="group flex items-start justify-between gap-4 rounded-[12px] border border-line bg-raised px-5 py-4 text-left transition-all duration-300 hover:border-ink hover:bg-deep"
              >
                <span>
                  <span className="block text-[0.98rem] font-medium text-ink">{g.label}</span>
                  <span className="mt-1 block text-[0.82rem] leading-relaxed text-muted">{g.blurb}</span>
                </span>
                <ArrowUpRight
                  size={17}
                  className="mt-1 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </fieldset>
        <p className="mt-6 text-[0.76rem] leading-relaxed text-muted">
          Nothing is submitted. Your choice and your ticked days are stored in this browser only.
        </p>
      </div>
    );
  }

  // ---------------- plan ----------------
  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5 border-b border-line pb-6 print:hidden">
        <div>
          <p className="eyebrow mb-2">Your seven days</p>
          <h2 className="h2 max-w-[26ch] text-ink">{goal.label}</h2>
          <p className="mt-3 max-w-[54ch] text-[0.92rem] leading-relaxed text-soft">{goal.outcome}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => window.print()} className="btn btn-sm">
            <Printer size={13} /> Print or save PDF
          </button>
          <button type="button" onClick={copyPlan} className="btn btn-sm">
            {copied ? <ClipboardCheck size={13} /> : <ClipboardCheck size={13} />}
            {copied ? "Copied" : "Copy as text"}
          </button>
          <button type="button" onClick={reset} className="btn btn-sm">
            <RotateCcw size={13} /> Change goal
          </button>
        </div>
      </div>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-line bg-raised px-5 py-4 print:hidden">
        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow mr-1">Time per day</span>
          {timeBudgets.map((t) => (
            <button
              key={t.key}
              type="button"
              className="chip"
              aria-pressed={minutes === t.key}
              onClick={() => chooseMinutes(t.key)}
              title={t.note}
            >
              {t.label}
            </button>
          ))}
        </div>
        <p className="text-[0.78rem] text-muted">
          <span className="num text-ink">{completeCount}</span> of 7 done ·{" "}
          <span className="num text-ink">{totalMinutes}</span> minutes total
        </p>
      </div>

      {restored && (
        <p className="mb-6 text-[0.78rem] text-muted">
          Picked up where you left off. Progress lives in this browser only.
        </p>
      )}

      <div ref={printRef} className="roadmap-print space-y-3">
        <div className="hidden print:block">
          <p className="text-[0.7rem] uppercase tracking-[0.18em] text-muted">
            InteractUp · independent redesign · {goal.label}
          </p>
        </div>
        {plan.map((d) => {
          const isDone = done.includes(d.day);
          const programme = d.programme ? getInitiative(d.programme) : undefined;
          return (
            <article
              key={d.day}
              className={`grid gap-4 rounded-[14px] border border-line bg-raised p-5 transition-colors md:grid-cols-[auto_1fr_auto] md:items-start ${
                isDone ? "opacity-60" : ""
              }`}
            >
              <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-1">
                <span className="num font-display text-[2rem] leading-none text-line-strong">
                  {String(d.day).padStart(2, "0")}
                </span>
                <span className="text-[0.72rem] uppercase tracking-[0.14em] text-muted">
                  {kindLabel[d.kind]}
                </span>
              </div>

              <div>
                <h3 className={`text-[1.05rem] leading-snug text-ink ${isDone ? "line-through" : ""}`}>
                  {d.title}
                </h3>
                <p className="mt-1.5 max-w-[62ch] text-[0.9rem] leading-relaxed text-soft">{d.task}</p>
                {programme && (
                  <Link
                    href={`/initiatives/${programme.slug}`}
                    className="link-line mt-3 inline-flex text-[0.8rem] text-violet"
                  >
                    {programme.name}
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                )}
              </div>

              <div className="flex items-center gap-4 md:flex-col md:items-end md:gap-3">
                <span className="num text-[0.8rem] text-muted">{d.minutes} min</span>
                <button
                  type="button"
                  onClick={() => toggleDay(d.day)}
                  aria-pressed={isDone}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.1em] transition-colors print:hidden ${
                    isDone
                      ? "border-emerald bg-emerald-tint text-emerald"
                      : "border-line-strong text-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  <Check size={12} aria-hidden="true" />
                  {isDone ? "Done" : "Mark done"}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-8 grid gap-3 rounded-[14px] border border-line bg-deep p-5 sm:grid-cols-[1fr_auto] sm:items-center print:hidden">
        <p className="max-w-[58ch] text-[0.84rem] leading-relaxed text-soft">
          Every programme in this plan is live on InteractUp&apos;s own application routes. Where a
          day points at a programme, the link goes to a page with the official application form.
        </p>
        <Link href="/initiatives" className="btn btn-sm justify-self-start sm:justify-self-end">
          Browse all programmes
          <ArrowUpRight size={13} className="btn-arrow" />
        </Link>
      </div>
    </div>
  );
}
