"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { announcements } from "@/content/announcements";

const cats = ["All", "Slots", "Meetup", "Milestone"] as const;

export function AnnouncementList() {
  const [cat, setCat] = useState<string>("All");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return announcements.filter((a) => {
      const matchCat = cat === "All" || a.category === cat;
      const matchQuery = !q || `${a.title} ${a.body}`.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [cat, query]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
        <label className="relative block md:w-[280px]">
          <span className="sr-only">Search announcements</span>
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notices"
            className="w-full rounded-full border border-line bg-raised py-2.5 pl-11 pr-4 text-[0.86rem] outline-none focus:border-ink"
          />
        </label>
      </div>

      <div className="border-t border-line">
        {results.map((a) => (
          <article key={a.id} className="grid gap-4 border-b border-line py-8 md:grid-cols-[150px_1fr_auto] md:gap-8">
            <div className="flex flex-row items-center gap-2 md:flex-col md:items-start">
              <span className="chip">{a.category}</span>
              <span className="text-[0.72rem] uppercase tracking-[0.12em] text-muted">{a.published}</span>
            </div>
            <div>
              <h2 className="text-[1.15rem] leading-snug text-ink">{a.title}</h2>
              <p className="mt-2 max-w-[62ch] text-[0.92rem] leading-relaxed text-soft">{a.body}</p>
            </div>
            <div className="flex items-start">
              {a.cta ? (
                <a href={a.cta.href} target="_blank" rel="noopener noreferrer" className="link-line text-[0.8rem]">
                  {a.cta.label}
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <span className="text-[0.7rem] uppercase tracking-[0.14em] text-muted">Archived</span>
              )}
            </div>
          </article>
        ))}
        {results.length === 0 && (
          <p className="py-12 text-center text-[0.9rem] text-soft">No notices match that search.</p>
        )}
      </div>
    </div>
  );
}
