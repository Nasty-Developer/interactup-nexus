"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { initiatives } from "@/content/initiatives";
import { site } from "@/content/site";

type Row = {
  id: string;
  name: string;
  group: "Programmes" | "Institutional" | "Community" | "Governance";
  cost: string;
  costType: "free" | "paid" | "invite" | "custom";
  cadence: string;
  href: string;
  type: string;
  note?: string;
};

const rows: Row[] = [
  ...initiatives.map<Row>((i) => ({
    id: i.slug,
    name: i.name,
    group: "Programmes",
    cost: i.cost,
    costType: i.costType,
    cadence: i.cadence,
    href: i.applyUrl,
    type: i.applyType === "form" ? "Google Form" : i.applyType === "whatsapp" ? "WhatsApp" : i.applyType === "linkedin" ? "LinkedIn" : "WhatsApp group",
  })),
  {
    id: "immersion",
    name: "University Immersion Programme",
    group: "Institutional",
    cost: "From ₹3,000 / student / day",
    costType: "custom",
    cadence: "2–7 days, New Delhi",
    href: `${site.whatsapp}?text=${encodeURIComponent("Hello InteractUp, I would like to request a university immersion proposal.")}`,
    type: "WhatsApp enquiry",
    note: "For deans, IQAC and placement cells",
  },
  {
    id: "volunteer",
    name: "Volunteer with the NGO / core committee",
    group: "Governance",
    cost: "Unpaid role",
    costType: "free",
    cadence: "Tenure based",
    href: `${site.whatsapp}?text=${encodeURIComponent(site.volunteerMessage)}`,
    type: "WhatsApp",
    note: "Round 1 selection applies",
  },
  {
    id: "community",
    name: "InteractUp community",
    group: "Community",
    cost: "Free",
    costType: "free",
    cadence: "Always open",
    href: site.community,
    type: "WhatsApp group",
    note: "The main entry point for new members",
  },
];

const groups = ["Programmes", "Institutional", "Community", "Governance"] as const;

export function PortalDirectory() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string>("All");
  const [cost, setCost] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const matchesQuery = !q || `${r.name} ${r.note ?? ""} ${r.type}`.toLowerCase().includes(q);
      const matchesGroup = group === "All" || r.group === group;
      const matchesCost = cost === "All" || r.costType === cost;
      return matchesQuery && matchesGroup && matchesCost;
    });
  }, [query, group, cost]);

  return (
    <div>
      <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto_auto] md:items-center">
        <label className="relative block">
          <span className="sr-only">Search destinations</span>
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programmes, forms and groups"
            className="w-full rounded-full border border-line bg-raised py-3 pl-11 pr-4 text-[0.88rem] outline-none transition-colors focus:border-ink"
          />
        </label>
        <select
          aria-label="Filter by type"
          value={group}
          onChange={(e) => setGroup(e.target.value)}
          className="rounded-full border border-line bg-raised px-4 py-3 text-[0.82rem] outline-none focus:border-ink"
        >
          <option value="All">All types</option>
          {groups.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <select
          aria-label="Filter by cost"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
          className="rounded-full border border-line bg-raised px-4 py-3 text-[0.82rem] outline-none focus:border-ink"
        >
          <option value="All">Any cost</option>
          <option value="free">Free</option>
          <option value="invite">Invite only</option>
          <option value="paid">Paid</option>
          <option value="custom">Quoted</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-[14px] border border-line">
        <div className="hidden grid-cols-[1.6fr_0.9fr_0.7fr_auto] gap-4 border-b border-line bg-deep px-5 py-3 text-[0.76rem] uppercase tracking-[0.16em] text-muted md:grid">
          <span>Destination</span>
          <span>Route</span>
          <span>Cost</span>
          <span className="text-right">Open</span>
        </div>
        {filtered.length === 0 && (
          <p className="px-5 py-10 text-center text-[0.9rem] text-soft">Nothing matches that search. Clear the filters and try again.</p>
        )}
        {filtered.map((r) => {
          const tag = r.costType === "paid" ? "tag-paid" : r.costType === "invite" ? "tag-invite" : r.costType === "custom" ? "" : "tag-free";
          return (
            <a
              key={r.id}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-2 border-b border-line px-5 py-5 transition-colors last:border-b-0 hover:bg-deep/60 md:grid-cols-[1.6fr_0.9fr_0.7fr_auto] md:items-center md:gap-4"
            >
              <span>
                <span className="block text-[0.98rem] font-medium text-ink">{r.name}</span>
                <span className="mt-0.5 block text-[0.76rem] text-muted">
                  {r.group}
                  {r.note ? ` · ${r.note}` : ""}
                </span>
              </span>
              <span className="text-[0.8rem] text-soft">{r.type}</span>
              <span>
                <span className={`chip ${tag}`}>{r.cost}</span>
              </span>
              <span className="flex items-center gap-2 text-[0.8rem] uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-ink md:justify-end">
                {r.cadence}
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          );
        })}
      </div>
      <p className="mt-4 text-[0.8rem] text-muted">
        {filtered.length} destination{filtered.length === 1 ? "" : "s"} · every link opens an InteractUp-owned page or group in a new tab.
      </p>
    </div>
  );
}
