"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { categories, initiatives, type CategoryKey } from "@/content/initiatives";
import { InitiativeTicket } from "@/components/initiative-ticket";

const commitments = [
  { key: "weekly", label: "Weekly" },
  { key: "biweekly", label: "Bi-weekly" },
  { key: "weekend", label: "Weekends" },
  { key: "monthly", label: "Monthly" },
  { key: "lifetime", label: "One-time" },
  { key: "project", label: "Project based" },
] as const;

const costs = [
  { key: "free", label: "Free" },
  { key: "invite", label: "Invite only" },
  { key: "paid", label: "Paid" },
] as const;

export function Explorer() {
  const [query, setQuery] = useState("");
  const [cats, setCats] = useState<CategoryKey[]>([]);
  const [cadence, setCadence] = useState<string[]>([]);
  const [cost, setCost] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  const toggle = <T,>(list: T[], setList: (v: T[]) => void, value: T) =>
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initiatives.filter((i) => {
      const matchesQuery =
        !q ||
        [i.name, i.summary, i.detail, ...i.categories].join(" ").toLowerCase().includes(q);
      const matchesCat = cats.length === 0 || i.categories.some((c) => cats.includes(c));
      const matchesCadence = cadence.length === 0 || cadence.includes(i.commitment);
      const matchesCost = cost.length === 0 || cost.includes(i.costType);
      return matchesQuery && matchesCat && matchesCadence && matchesCost;
    });
  }, [query, cats, cadence, cost]);

  const activeCount = cats.length + cadence.length + cost.length + (query ? 1 : 0);
  const reset = () => {
    setQuery("");
    setCats([]);
    setCadence([]);
    setCost([]);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[290px_1fr] lg:gap-14">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="filters"
          className="mb-4 flex w-full items-center justify-between rounded-full border border-line px-4 py-2.5 text-[0.78rem] uppercase tracking-[0.12em] lg:hidden"
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal size={14} /> Filters {activeCount > 0 && `(${activeCount})`}
          </span>
          <span>{open ? "Hide" : "Show"}</span>
        </button>

        <div id="filters" className={`${open ? "block" : "hidden"} lg:block`}>
          <label className="relative mb-7 block">
            <span className="sr-only">Search initiatives</span>
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search programmes"
              className="w-full rounded-full border border-line bg-raised py-2.5 pl-10 pr-9 text-[0.86rem] outline-none transition-colors focus:border-ink"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
              >
                <X size={14} />
              </button>
            )}
          </label>

          <fieldset className="mb-7">
            <legend className="eyebrow mb-3">What you want to work on</legend>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  className="chip"
                  aria-pressed={cats.includes(c.key)}
                  onClick={() => toggle(cats, setCats, c.key)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mb-7">
            <legend className="eyebrow mb-3">How often you can show up</legend>
            <div className="flex flex-wrap gap-2">
              {commitments.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  className="chip"
                  aria-pressed={cadence.includes(c.key)}
                  onClick={() => toggle(cadence, setCadence, c.key)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mb-7">
            <legend className="eyebrow mb-3">Cost</legend>
            <div className="flex flex-wrap gap-2">
              {costs.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  className="chip"
                  aria-pressed={cost.includes(c.key)}
                  onClick={() => toggle(cost, setCost, c.key)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </fieldset>

          {activeCount > 0 && (
            <button type="button" onClick={reset} className="link-line text-[0.78rem] text-muted">
              Clear {activeCount} filter{activeCount > 1 ? "s" : ""}
            </button>
          )}
        </div>
      </div>

      <div>
        <div className="mb-5 flex items-baseline justify-between border-b border-line pb-3">
          <p className="text-[0.76rem] uppercase tracking-[0.14em] text-muted" aria-live="polite">
            {results.length} of {initiatives.length} programmes
          </p>
          <p className="hidden text-[0.72rem] text-muted sm:block">Free unless marked otherwise</p>
        </div>

        {results.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((i, idx) => (
              <InitiativeTicket key={i.slug} initiative={i} index={idx + 1} />
            ))}
          </div>
        ) : (
          <div className="rounded-[14px] border border-dashed border-line-strong p-10 text-center">
            <p className="h3 text-ink">Nothing matches that combination.</p>
            <p className="mx-auto mt-3 max-w-[36ch] text-[0.9rem] text-soft">
              Try removing a filter. Every programme listed here is open and has a live application link.
            </p>
            <button type="button" onClick={reset} className="btn btn-sm mt-6">
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
