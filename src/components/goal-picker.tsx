"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Check, X } from "lucide-react";
import { clearGoal, goals, onGoalChange, readGoal, saveGoal, type Goal } from "@/lib/goal";

/**
 * The first question a visitor is asked: what do you actually want right now?
 * The answer is remembered in this browser and reused by the circle matcher,
 * the speak booth and the seven-day roadmap.
 */
export function GoalPicker({ className = "" }: { className?: string }) {
  const router = useRouter();
  const [active, setActive] = useState<Goal | null>(null);

  useEffect(() => {
    // Read after paint so the server markup and the first client render agree.
    const id = window.requestAnimationFrame(() => setActive(readGoal()));
    const off = onGoalChange(setActive);
    return () => {
      window.cancelAnimationFrame(id);
      off();
    };
  }, []);

  const pick = (key: Goal["key"], href: string) => {
    saveGoal(key);
    router.push(href);
  };

  return (
    <div className={className}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <p className="eyebrow">Start where you are</p>
        {active && (
          <button
            type="button"
            onClick={() => clearGoal()}
            className="inline-flex items-center gap-1 text-[0.72rem] uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
          >
            <X size={11} aria-hidden="true" /> Reset goal
          </button>
        )}
      </div>

      <ul className="flex flex-wrap gap-2">
        {goals.slice(0, 4).map((goal) => {
          const isActive = active?.key === goal.key;
          return (
            <li key={goal.key}>
              <button
                type="button"
                onClick={() => pick(goal.key, goal.href)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[0.8rem] transition-colors ${
                  isActive
                    ? "border-violet bg-violet-tint text-ink"
                    : "border-line text-soft hover:border-ink hover:text-ink"
                }`}
              >
                {isActive && <Check size={12} className="text-violet" aria-hidden="true" />}
                {goal.label}
                <ArrowUpRight size={12} className="text-muted" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 text-[0.74rem] leading-relaxed text-muted">
        {active
          ? `Saved in this browser only. Your next pages pick it up: ${active.label.toLowerCase()}.`
          : "One click, no account. We reuse your answer on the matcher, the speak booth and the roadmap."}
      </p>
    </div>
  );
}
