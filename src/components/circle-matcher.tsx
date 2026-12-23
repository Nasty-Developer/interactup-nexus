"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, RotateCcw } from "lucide-react";
import { categories, initiatives, type CategoryKey, type Initiative } from "@/content/initiatives";
import { saveGoal, type GoalKey } from "@/lib/goal";

const goalFromPriority: Record<string, GoalKey> = {
  speaking: "speak-confidently",
  branding: "career-brand",
  wellness: "wellbeing",
  casing: "career-brand",
  pitching: "build-startup",
};

const profiles = [
  { key: "student", label: "College or university student", cats: ["speaking", "network"] as CategoryKey[] },
  { key: "mba", label: "MBA student, CA or finance professional", cats: ["career", "network"] as CategoryKey[] },
  { key: "founder", label: "Early-stage founder or entrepreneur", cats: ["startup", "career"] as CategoryKey[] },
  { key: "corporate", label: "Working professional", cats: ["career", "network"] as CategoryKey[] },
  { key: "creative", label: "Writer, actor or artist", cats: ["theatre", "speaking"] as CategoryKey[] },
];

const priorities = [
  { key: "speaking", label: "Impromptu speaking, stage fear and fluency", cats: ["speaking"] as CategoryKey[] },
  { key: "branding", label: "Personal branding and LinkedIn", cats: ["career"] as CategoryKey[] },
  { key: "wellness", label: "Mental wellness, support and real friends", cats: ["wellness", "network"] as CategoryKey[] },
  { key: "casing", label: "Corporate casing, Excel and valuation", cats: ["career", "wellness"] as CategoryKey[] },
  { key: "pitching", label: "Pitching startups and raising funding", cats: ["startup"] as CategoryKey[] },
];

const commitments = [
  { key: "weekly", label: "Highly consistent: weekly meetings", cadence: "weekly" },
  { key: "biweekly", label: "Flexible: bi-weekly workshops", cadence: "biweekly" },
  { key: "weekend", label: "Casual: weekends and open DMs", cadence: "weekend" },
];

type Answers = { profile?: string; priority?: string; commitment?: string };

type Scored = { initiative: Initiative; score: number; reasons: string[] };

function score(answers: Answers): Scored[] {
  const profile = profiles.find((p) => p.key === answers.profile);
  const priority = priorities.find((p) => p.key === answers.priority);
  const commitment = commitments.find((c) => c.key === answers.commitment);

  return initiatives
    .map((initiative) => {
      let s = 0;
      const reasons: string[] = [];

      if (priority) {
        const hit = initiative.categories.filter((c) => priority.cats.includes(c));
        if (hit.length) {
          s += 4 * hit.length;
          reasons.push(`Directly matches your priority: ${hit.map((c) => categories.find((x) => x.key === c)?.label).join(", ")}`);
        }
      }
      if (profile) {
        const hit = initiative.categories.filter((c) => profile.cats.includes(c));
        if (hit.length) {
          s += 1.5 * hit.length;
          reasons.push(`Built for ${profile.label.toLowerCase()}s`);
        }
      }
      if (commitment) {
        if (initiative.commitment === commitment.cadence) {
          s += 3;
          reasons.push(`Fits a ${commitment.cadence} rhythm`);
        } else if (commitment.cadence === "weekly" && ["biweekly", "monthly"].includes(initiative.commitment)) {
          s += 0.5;
        }
      }
      if (initiative.costType === "free") {
        s += 0.75;
        reasons.push("Free to join");
      }
      if (initiative.costType === "invite") reasons.push("Invite only, so the room stays small");

      return { initiative, score: s, reasons };
    })
    .sort((a, b) => b.score - a.score);
}

const steps = ["Your profile", "Your priority", "Your week"];

export function CircleMatcher() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [done, setDone] = useState(false);

  const results = useMemo(() => (done ? score(answers).slice(0, 3) : []), [done, answers]);

  const choose = (key: "profile" | "priority" | "commitment", value: string) => {
    const next = { ...answers, [key]: value };
    setAnswers(next);
    // Remember the goal so the speak booth and the roadmap do not ask again.
    if (key === "priority" && goalFromPriority[value]) saveGoal(goalFromPriority[value]);
    if (step === 2) setDone(true);
    else setStep(step + 1);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
    setDone(false);
  };

  if (done) {
    return (
      <div>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="eyebrow mb-2">Your shortlist</p>
            <h2 className="h2 text-ink">Three circles worth your Tuesday.</h2>
          </div>
          <button type="button" onClick={reset} className="btn btn-sm">
            <RotateCcw size={13} /> Start again
          </button>
        </div>

        <ol className="space-y-4">
          {results.map(({ initiative, reasons }, i) => (
            <li key={initiative.slug} className="grid gap-5 rounded-[16px] border border-line bg-raised p-6 md:grid-cols-[auto_1fr_auto] md:items-center">
              <span className="num font-display text-[2.4rem] leading-none text-line-strong">0{i + 1}</span>
              <div>
                <h3 className="h3 text-ink">{initiative.name}</h3>
                <p className="mt-1.5 text-[0.9rem] leading-relaxed text-soft">{initiative.summary}</p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                  {reasons.slice(0, 3).map((r) => (
                    <li key={r} className="flex items-center gap-1.5 text-[0.76rem] text-muted">
                      <Check size={12} className="text-emerald" /> {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-2 md:items-end">
                <span className={`chip ${initiative.costType === "paid" ? "tag-paid" : initiative.costType === "invite" ? "tag-invite" : "tag-free"}`}>
                  {initiative.cost}
                </span>
                <a
                  href={initiative.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-solid btn-sm"
                >
                  {initiative.applyType === "form" ? "Apply" : "Join"}
                  <ArrowUpRight size={13} className="btn-arrow" />
                </a>
                <Link href={`/initiatives/${initiative.slug}`} className="link-line text-[0.8rem]">
                  What it is <ArrowUpRight size={13} />
                </Link>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 rounded-[14px] border border-dashed border-line-strong p-5">
          <p className="text-[0.84rem] leading-relaxed text-soft">
            <strong className="font-medium text-ink">How this works:</strong> your answers are scored against
            every published programme in your browser. Nothing is sent anywhere, and no peer matching
            happens here. InteractUp&apos;s team reviews applications directly.
          </p>
          <div className="mt-6 rounded-[14px] border border-line bg-deep p-5">
            <p className="eyebrow mb-2">Your next step</p>
            <p className="text-[0.9rem] leading-relaxed text-soft">
              {results[0].initiative.name} is the closest fit
              {results[0].reasons[0] ? ` because ${results[0].reasons[0].toLowerCase()}` : ""}. If you want to test
              yourself first, the 30-second booth tells you the one thing to fix before you apply.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link href="/experience/speak" className="btn btn-sm btn-solid">Open the speak booth</Link>
              <Link href={`/initiatives/${results[0].initiative.slug}`} className="btn btn-sm">Read the programme</Link>
              <Link href="/roadmap" className="link-line self-center text-[0.8rem]">Seven-day plan <ArrowUpRight size={13} /></Link>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/initiatives" className="btn btn-sm">See every programme</Link>
            <Link href="/portal" className="link-line self-center text-[0.8rem]">Every application link <ArrowUpRight size={13} /></Link>
          </div>
        </div>
      </div>
    );
  }

  const options = step === 0 ? profiles : step === 1 ? priorities : commitments;
  const key = step === 0 ? "profile" : step === 1 ? "priority" : "commitment";

  return (
    <div>
      <div className="mb-8 flex items-center justify-between gap-4 border-b border-line pb-4">
        <p className="eyebrow">
          Step {step + 1} of 3 · {steps[step]}
        </p>
        <div className="flex gap-1.5" aria-hidden="true">
          {steps.map((s, i) => (
            <span key={s} className={`h-1 w-8 rounded-full ${i <= step ? "bg-violet" : "bg-line"}`} />
          ))}
        </div>
      </div>

      <fieldset>
        <legend className="h2 mb-7 max-w-[30ch] text-ink">
          {step === 0 && "Where are you right now?"}
          {step === 1 && "What do you most want to fix?"}
          {step === 2 && "How much time can you give it?"}
        </legend>
        <div className="grid gap-2.5">
          {options.map((o) => (
            <button
              key={o.key}
              type="button"
              onClick={() => choose(key, o.key)}
              className="group flex items-center justify-between gap-4 rounded-[12px] border border-line bg-raised px-5 py-4 text-left transition-all duration-300 hover:border-ink hover:bg-deep"
            >
              <span className="text-[0.98rem] text-ink">{o.label}</span>
              <ArrowUpRight size={17} className="shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          ))}
        </div>
      </fieldset>

      {step > 0 && (
        <button type="button" onClick={() => setStep(step - 1)} className="link-line mt-7 text-[0.8rem] text-muted">
          <ArrowLeft size={13} /> Back
        </button>
      )}
    </div>
  );
}
