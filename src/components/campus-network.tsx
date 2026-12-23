"use client";

import { useState } from "react";
import { ArrowUpRight, Info } from "lucide-react";
import { campusBenefits, campusNodes, chapterEnquiry, nationalReach } from "@/content/campuses";

/** Percent positions on a schematic ring. Deliberately not a map. */
const POSITIONS: Record<string, { x: number; y: number }> = {
  "delhi-ncr": { x: 50, y: 11 },
  bengaluru: { x: 84, y: 30 },
  kolkata: { x: 84, y: 70 },
  "tier-2-3": { x: 50, y: 89 },
  pune: { x: 16, y: 70 },
  mumbai: { x: 16, y: 30 },
};

export function CampusNetwork() {
  const [activeId, setActiveId] = useState<string>("delhi-ncr");
  const active = campusNodes.find((n) => n.id === activeId) ?? campusNodes[0];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
      <div>
        <div className="relative mx-auto aspect-square w-full max-w-[520px] rounded-[18px] border border-line bg-raised">
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {campusNodes.map((n) => {
              const p = POSITIONS[n.id];
              const isActive = n.id === activeId;
              return (
                <line
                  key={n.id}
                  x1="50"
                  y1="50"
                  x2={p.x}
                  y2={p.y}
                  stroke={isActive ? "var(--violet)" : "var(--line-strong)"}
                  strokeWidth={isActive ? 0.55 : 0.3}
                  strokeDasharray={n.kind === "cluster" ? "1.6 1.6" : undefined}
                  vectorEffect="non-scaling-stroke"
                  style={{ transition: "stroke 0.4s var(--ease), stroke-width 0.4s var(--ease)" }}
                />
              );
            })}
          </svg>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <p className="num font-display text-[2.1rem] leading-none text-ink">{nationalReach.chapters}</p>
            <p className="mt-1 text-[0.66rem] uppercase tracking-[0.18em] text-muted">Campus chapters</p>
            <p className="mt-0.5 text-[0.66rem] uppercase tracking-[0.18em] text-muted">nationally</p>
          </div>

          {campusNodes.map((n) => {
            const p = POSITIONS[n.id];
            const isActive = n.id === activeId;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => setActiveId(n.id)}
                aria-pressed={isActive}
                className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-3 py-1.5 text-[0.72rem] font-medium transition-all duration-300 ${
                  isActive
                    ? "border-violet bg-violet text-white"
                    : "border-line-strong bg-paper text-ink hover:border-ink"
                } ${n.kind === "cluster" ? "border-dashed" : ""}`}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                {n.label}
              </button>
            );
          })}
        </div>
        <p className="mx-auto mt-4 flex max-w-[520px] items-start gap-2 text-[0.74rem] leading-relaxed text-muted">
          <Info size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
          Schematic, not a map. Node positions carry no geographic meaning and no per-city chapter
          count is shown, because InteractUp does not publish one.
        </p>
      </div>

      <div>
        <div className="rounded-[16px] border border-line bg-deep p-6 md:p-7" aria-live="polite">
          <p className="eyebrow mb-3">Selected node</p>
          <h3 className="h3 text-ink">{active.label}</h3>
          <p className="mt-2 inline-flex rounded-full border border-line-strong px-2.5 py-1 text-[0.68rem] uppercase tracking-[0.12em] text-muted">
            {active.evidence}
          </p>
          <p className="mt-4 text-[0.92rem] leading-relaxed text-soft">{active.detail}</p>
          <ul className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
            {active.programmes.map((p) => (
              <li key={p} className="chip">
                {p}
              </li>
            ))}
          </ul>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3">
          {[
            { v: nationalReach.cities, l: "Cities of reach" },
            { v: nationalReach.members, l: "Community members" },
            { v: nationalReach.fellowshipStudents, l: "Fellowship students" },
            { v: "13", l: "Ecosystems" },
          ].map((s) => (
            <div key={s.l} className="rounded-[12px] border border-line bg-raised px-4 py-3">
              <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-muted">{s.l}</dt>
              <dd className="num mt-1 font-display text-[1.4rem] leading-none text-ink">{s.v}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-[0.74rem] leading-relaxed text-muted">
          Figures as published on {nationalReach.verifiedOn}. {nationalReach.caveat}
        </p>
      </div>

      <div className="lg:col-span-2">
        <div className="rule mb-8" />
        <p className="eyebrow mb-5">What a partner campus unlocks</p>
        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {campusBenefits.map((b, i) => (
            <div key={b.title} data-reveal style={{ ["--d" as string]: `${i * 60}ms` }}>
              <span className="num font-display text-[1.4rem] leading-none text-line-strong">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-[1rem] font-medium text-ink">{b.title}</h3>
              <p className="mt-1.5 text-[0.86rem] leading-relaxed text-soft">{b.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 rounded-[14px] border border-line bg-raised p-5">
          <p className="max-w-[54ch] text-[0.88rem] leading-relaxed text-soft">
            Institutional enquiries go to InteractUp&apos;s official WhatsApp line with the same
            message its own campus button sends.
          </p>
          <a
            href={chapterEnquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid btn-sm ml-auto"
          >
            Request chapter details
            <ArrowUpRight size={13} className="btn-arrow" />
          </a>
        </div>
      </div>
    </div>
  );
}
