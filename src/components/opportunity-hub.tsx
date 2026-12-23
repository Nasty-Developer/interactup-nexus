"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Bookmark, ExternalLink, Search, X } from "lucide-react";
import {
  opportunities,
  opportunityStatuses,
  opportunityTypes,
  type OpportunityStatus,
  type OpportunityType,
} from "@/content/opportunities";

const statusLabel: Record<OpportunityStatus, string> = {
  open: "Open now",
  rolling: "Always open",
  archived: "Archived",
};

const statusClass: Record<OpportunityStatus, string> = {
  open: "tag-free",
  rolling: "tag-invite",
  archived: "",
};

const BOOKMARK_KEY = "iu-opportunity-bookmarks-v1";

function readBookmarks(): string[] {
  try {
    const raw = window.localStorage.getItem(BOOKMARK_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function OpportunityHub() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<OpportunityType | "all">("all");
  const [status, setStatus] = useState<OpportunityStatus | "all">("all");
  const [saved, setSaved] = useState<string[]>([]);
  const [savedOnly, setSavedOnly] = useState(false);

  // Read bookmarks after paint so server and first client render match.
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setSaved(readBookmarks()));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const toggleSaved = useCallback((id: string) => {
    setSaved((prev) => {
      const next = prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id];
      try {
        window.localStorage.setItem(BOOKMARK_KEY, JSON.stringify(next));
      } catch {
        // Storage disabled (private mode, quota). The toggle still works for this visit.
      }
      return next;
    });
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return opportunities.filter((o) => {
      const haystack = [o.title, o.summary, o.detail, o.cohort ?? "", ...o.tags]
        .join(" ")
        .toLowerCase();
      const matchesQuery = !q || haystack.includes(q);
      const matchesType = type === "all" || o.type === type;
      const matchesStatus = status === "all" || o.status === status;
      const matchesSaved = !savedOnly || saved.includes(o.id);
      return matchesQuery && matchesType && matchesStatus && matchesSaved;
    });
  }, [query, type, status, saved, savedOnly]);

  const activeFilters =
    (type !== "all" ? 1 : 0) + (status !== "all" ? 1 : 0) + (query ? 1 : 0) + (savedOnly ? 1 : 0);

  const reset = () => {
    setQuery("");
    setType("all");
    setStatus("all");
    setSavedOnly(false);
  };

  return (
    <div>
      <div className="mb-6 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <label className="relative block">
          <span className="sr-only">Search opportunities</span>
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            placeholder="Search audits, debates, internships, meetups…"
            className="w-full rounded-full border border-line bg-raised py-3 pl-11 pr-11 text-[0.9rem] outline-none transition-colors focus:border-ink"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
            >
              <X size={15} />
            </button>
          )}
        </label>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-[0.8rem] text-muted">
            <span className="sr-only sm:not-sr-only">Status</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as OpportunityStatus | "all")}
              className="rounded-full border border-line bg-raised px-3.5 py-2.5 text-[0.82rem] text-ink outline-none focus:border-ink"
            >
              {opportunityStatuses.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          {activeFilters > 0 && (
            <button type="button" onClick={reset} className="link-line text-[0.8rem] text-muted">
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by opportunity type">
        {opportunityTypes.map((t) => (
          <button
            key={t.key}
            type="button"
            className="chip"
            aria-pressed={type === t.key}
            onClick={() => setType(t.key)}
            title={t.blurb}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mb-5 flex items-baseline justify-between border-b border-line pb-3">
        <p className="text-[0.78rem] uppercase tracking-[0.14em] text-muted" aria-live="polite">
          {results.length} of {opportunities.length} opportunities
        </p>
        <p className="hidden text-[0.74rem] text-muted sm:block">
          Every link below goes to InteractUp&apos;s own route
        </p>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSavedOnly((v) => !v)}
          aria-pressed={savedOnly}
          className={`chip ${savedOnly ? "tag-invite" : ""}`}
        >
          <Bookmark size={12} aria-hidden="true" />
          Saved{saved.length > 0 ? ` (${saved.length})` : ""}
        </button>
        <p className="text-[0.74rem] text-muted">Bookmarks stay in this browser. Nothing is uploaded.</p>
      </div>

      {results.length === 0 ? (
        <div className="rounded-[14px] border border-dashed border-line-strong p-10 text-center">
          <p className="h3 text-ink">Nothing matches that combination.</p>
          <p className="mx-auto mt-3 max-w-[38ch] text-[0.9rem] text-soft">
            This hub only lists opportunities InteractUp has actually published, so it is a short
            list by design. {savedOnly ? "You have no bookmarks matching these filters." : "Try removing a filter."}
          </p>
          <button type="button" onClick={reset} className="btn btn-sm mt-6">
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="grid gap-4 lg:grid-cols-2">
          {results.map((o) => (
            <li
              key={o.id}
              className={`ticket group ${o.status === "archived" ? "border-dashed bg-paper" : ""}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleSaved(o.id)}
                  aria-pressed={saved.includes(o.id)}
                  aria-label={`${saved.includes(o.id) ? "Remove" : "Save"} ${o.title}`}
                  className={`ml-auto inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                    saved.includes(o.id)
                      ? "border-violet bg-violet text-white"
                      : "border-line text-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  <Bookmark size={13} aria-hidden="true" />
                </button>
                <span className="chip">
                  {opportunityTypes.find((t) => t.key === o.type)?.label ?? o.type}
                </span>
                <span className={`chip ${statusClass[o.status]}`}>{statusLabel[o.status]}</span>
                {o.cohort && (
                  <span className="text-[0.74rem] uppercase tracking-[0.12em] text-muted">{o.cohort}</span>
                )}
              </div>

              <h3 className="mt-4 font-display text-[1.35rem] leading-tight text-ink">{o.title}</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-soft">{o.summary}</p>

              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-3 text-[0.78rem]">
                <div>
                  <dt className="uppercase tracking-[0.12em] text-muted">Commitment</dt>
                  <dd className="mt-0.5 text-ink">{o.commitment}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.12em] text-muted">Cost</dt>
                  <dd className="mt-0.5 text-ink">{o.cost}</dd>
                </div>
              </dl>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                <p className="text-[0.72rem] leading-relaxed text-muted">Source: {o.source}</p>
                {o.href.startsWith("/") ? (
                  <a href={o.href} className="btn btn-sm">
                    {o.hrefLabel}
                    <ArrowUpRight size={13} className="btn-arrow" />
                  </a>
                ) : (
                  <a
                    href={o.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm"
                  >
                    {o.hrefLabel}
                    <ExternalLink size={13} className="btn-arrow" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
