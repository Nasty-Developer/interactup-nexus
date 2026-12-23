"use client";

import { useState } from "react";
import { immersion } from "@/content/immersion";

const cats = [
  { key: "all", label: "All 10" },
  { key: "strategy", label: "Strategy & logic" },
  { key: "technical", label: "Technical & market" },
  { key: "leadership", label: "Leadership & ethics" },
];

export function GamesFilter() {
  const [cat, setCat] = useState("all");
  const games = cat === "all" ? immersion.games : immersion.games.filter((g) => g.cat === cat);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c.key} type="button" className="chip" aria-pressed={cat === c.key} onClick={() => setCat(c.key)}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {games.map((g) => (
          <article key={g.title} className="rounded-[12px] border border-line bg-raised p-5">
            <p className="text-[0.76rem] uppercase tracking-[0.14em] text-violet">{g.focus}</p>
            <h3 className="mt-1.5 text-[1rem] text-ink">{g.title}</h3>
            <p className="mt-2 text-[0.86rem] leading-relaxed text-soft">{g.desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
