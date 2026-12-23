"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Award, Flame, RotateCcw, Trophy } from "lucide-react";
import { getInitiative } from "@/content/initiatives";

const LEVELS = [
  { level: 1, name: "Level 1", at: 0 },
  { level: 2, name: "Level 2", at: 100 },
  { level: 3, name: "Level 3", at: 250 },
  { level: 4, name: "Level 4", at: 450 },
  { level: 5, name: "Level 5", at: 700 },
];

const ACHIEVEMENTS = [
  { id: "first", label: "First win", test: (xp: number) => xp >= 40 },
  { id: "streak3", label: "Three in a row", test: (_: number, streak: number) => streak >= 3 },
  { id: "level3", label: "Reached level 3", test: (xp: number) => xp >= 250 },
  { id: "level5", label: "Reached level 5", test: (xp: number) => xp >= 700 },
];

type Entry = { id: number; text: string; at: string; kind: "win" | "loss" | "reset" };

const STORAGE = "iu-streak-demo-v1";

export function StreakArena() {
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [feed, setFeed] = useState<Entry[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Deferred read: keeps the first paint identical to the server render.
    const raf = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE);
        if (raw) {
          const d = JSON.parse(raw);
          setXp(d.xp ?? 0);
          setStreak(d.streak ?? 0);
          setBest(d.best ?? 0);
          setFeed(d.feed ?? []);
        }
      } catch {
        /* storage blocked */
      }
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE, JSON.stringify({ xp, streak, best, feed: feed.slice(0, 8) }));
    } catch {}
  }, [xp, streak, best, feed, hydrated]);

  const level = useMemo(() => [...LEVELS].reverse().find((l) => xp >= l.at) ?? LEVELS[0], [xp]);
  const next = LEVELS.find((l) => l.at > xp);
  const progress = next ? Math.min(100, Math.round(((xp - level.at) / (next.at - level.at)) * 100)) : 100;
  const unlocked = ACHIEVEMENTS.filter((a) => a.test(xp, best));

  const push = (text: string, kind: Entry["kind"]) => {
    const at = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    setFeed((f) => [{ id: Date.now(), text, at, kind }, ...f].slice(0, 8));
  };

  const win = () => {
    const nextStreak = streak + 1;
    setXp((v) => v + 40);
    setStreak(nextStreak);
    setBest((b) => Math.max(b, nextStreak));
    push(`Win · +40 XP · streak ${nextStreak}`, "win");
  };

  const lose = () => {
    setStreak(0);
    push("Loss · rank held, streak reset", "loss");
  };

  const reset = () => {
    setXp(0);
    setStreak(0);
    setBest(0);
    setFeed([]);
    push("Simulation reset", "reset");
  };

  const fluency = getInitiative("weekend-active-showcases")!;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
      <div className="rounded-[18px] border border-line bg-raised p-6 md:p-8">
        <div className="mb-6 flex items-center justify-between">
          <span className="eyebrow">Streak simulator</span>
          <span className="chip tag-invite">Demo data</span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[0.78rem] uppercase tracking-[0.14em] text-muted">Current level</p>
            <p className="font-display text-[2.6rem] leading-none text-ink">{level.name}</p>
          </div>
          <div className="text-right">
            <p className="num font-display text-[2.6rem] leading-none text-violet">{xp}</p>
            <p className="text-[0.78rem] uppercase tracking-[0.14em] text-muted">XP</p>
          </div>
        </div>

        <div className="mt-5">
          <div className="h-2 w-full overflow-hidden rounded-full bg-deep">
            <div className="h-full rounded-full bg-violet transition-[width] duration-700" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-2 text-[0.8rem] text-muted">
            {next ? `${next.at - xp} XP to ${next.name}` : "Top of the ladder in this model"}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3">
          <div className="rounded-[12px] border border-line bg-paper p-4">
            <Flame size={16} className="text-rose" />
            <p className="num mt-2 font-display text-[1.8rem] leading-none text-ink">{streak}</p>
            <p className="text-[0.77rem] uppercase tracking-[0.12em] text-muted">Current streak</p>
          </div>
          <div className="rounded-[12px] border border-line bg-paper p-4">
            <Trophy size={16} className="text-violet" />
            <p className="num mt-2 font-display text-[1.8rem] leading-none text-ink">{best}</p>
            <p className="text-[0.77rem] uppercase tracking-[0.12em] text-muted">Best streak</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" onClick={win} className="btn btn-solid btn-sm">Win a match</button>
          <button type="button" onClick={lose} className="btn btn-sm">Lose a match</button>
          <button type="button" onClick={reset} className="link-line self-center text-[0.76rem] text-muted">
            <RotateCcw size={12} /> Reset
          </button>
        </div>

        <p className="mt-5 rounded-[10px] bg-deep px-3 py-2.5 text-[0.76rem] leading-relaxed text-soft">
          Losing does not reset your rank in InteractUp&apos;s published system. Your level is saved and your
          next win picks up where the streak paused.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <div className="rounded-[18px] border border-line bg-deep p-6">
          <p className="eyebrow mb-4">Achievements</p>
          <div className="grid grid-cols-2 gap-2">
            {ACHIEVEMENTS.map((a) => {
              const on = unlocked.some((u) => u.id === a.id);
              return (
                <div
                  key={a.id}
                  className={`flex items-center gap-2 rounded-[10px] border px-3 py-2.5 text-[0.78rem] ${
                    on ? "border-emerald/40 bg-emerald-tint text-emerald" : "border-line bg-paper text-muted"
                  }`}
                >
                  <Award size={14} />
                  {a.label}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex-1 rounded-[18px] border border-line bg-raised p-6">
          <p className="eyebrow mb-4">Activity</p>
          {feed.length === 0 ? (
            <p className="text-[0.86rem] leading-relaxed text-muted">
              Win or lose a match to see how the ladder behaves. Nothing here is a real record.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {feed.map((f) => (
                <li key={f.id} className="flex items-start justify-between gap-3 border-b border-line pb-2.5 text-[0.82rem] last:border-0">
                  <span className={f.kind === "win" ? "text-ink" : f.kind === "loss" ? "text-rose" : "text-muted"}>{f.text}</span>
                  <span className="num shrink-0 text-[0.8rem] text-muted">{f.at}</span>
                </li>
              ))}
            </ul>
          )}
          <a href={fluency.applyUrl} target="_blank" rel="noopener noreferrer" className="link-line mt-5 inline-flex text-[0.8rem]">
            Join a real showcase <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}
