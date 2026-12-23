import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Initiative } from "@/content/initiatives";
import { categories } from "@/content/initiatives";

const spine: Record<string, string> = {
  speaking: "var(--violet)",
  wellness: "var(--emerald)",
  startup: "var(--rose)",
  network: "var(--violet)",
  theatre: "var(--rose)",
  career: "var(--emerald)",
};

export function InitiativeTicket({ initiative, index }: { initiative: Initiative; index?: number }) {
  const tagClass =
    initiative.costType === "paid" ? "tag-paid" : initiative.costType === "invite" ? "tag-invite" : "tag-free";
  const primary = categories.find((c) => c.key === initiative.categories[0]);

  return (
    <Link
      href={`/initiatives/${initiative.slug}`}
      className="ticket group"
      style={{ ["--spine" as string]: spine[initiative.categories[0]] }}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <span className="font-label text-[0.76rem] uppercase tracking-[0.18em] text-muted">
          {index !== undefined ? String(index).padStart(2, "0") : primary?.label}
        </span>
        <span className={`chip ${tagClass}`}>{initiative.cost}</span>
      </div>

      <h3 className="h3 text-ink">{initiative.name}</h3>
      <p className="mt-3 line-clamp-3 text-[0.9rem] leading-relaxed text-soft">{initiative.summary}</p>

      <div className="mt-auto flex items-end justify-between gap-4 pt-7">
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[0.8rem] uppercase tracking-[0.1em] text-muted">
          <span>{initiative.cadence}</span>
          <span aria-hidden="true">·</span>
          <span>{initiative.categories.map((c) => categories.find((x) => x.key === c)?.label).filter(Boolean).slice(0, 2).join(" / ")}</span>
        </div>
        <ArrowUpRight size={18} className="ticket-arrow shrink-0 text-ink" />
      </div>
    </Link>
  );
}
