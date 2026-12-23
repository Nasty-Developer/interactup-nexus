import type { Metadata } from "next";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { GamesFilter } from "@/components/games-filter";
import { ImmersionEstimator, ProposalForm } from "@/components/immersion-tools";
import { immersion } from "@/content/immersion";

export const metadata: Metadata = {
  title: "University immersion programme",
  description:
    "Multi-day experiential immersion programmes in New Delhi for universities: market challenges, mind games, behavioural observation and cultural exposure. From ₹3,000 per student per day.",
  alternates: { canonical: "/programmes/immersion" },
};

const schedule = [
  { day: "Day 1", title: "Arrival & first simulation", body: "Orientation, applied simulation, facilitated debrief, evening city walk." },
  { day: "Day 2", title: "Market challenge", body: "Real Delhi market challenge, workshops, mind games, grand finale and awards." },
  { day: "Day 3", title: "Standard check-out", body: "Faculty insight session, cohort summary handover, departure." },
  { day: "Day 3–7", title: "Extendable days", body: "Industry visits, technical sprints, deeper Delhi circuits and additional arenas." },
];

export default function ImmersionPage() {
  return (
    <>
      <PageHero
        eyebrow={immersion.eyebrow}
        title={
          <>
            Where academic theory
            <br />
            meets <span className="italic-serif text-violet">real execution.</span>
          </>
        }
        lede={immersion.lede}
        meta={immersion.facts.map((f) => ({ label: f.label, value: f.value }))}
        aside={<ImmersionEstimator />}
      />

      <section className="section">
        <div className="wrap">
          <div className="mb-10 max-w-[58ch]">
            <p className="eyebrow mb-4">01 — Pedagogical architecture</p>
            <h2 className="h2 text-ink">Designed for deans, IQAC and placement cells.</h2>
            <p className="lede mt-4">
              Every module follows a four-stage experiential cycle, so students do not merely participate:
              they internalise habits of leadership and rigour.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {immersion.cycle.map((c) => (
              <article key={c.n} className="rounded-[14px] border border-line bg-raised p-6">
                <span className="num font-display text-[2rem] leading-none text-line-strong">{c.n}</span>
                <h3 className="mt-3 text-[1.02rem] text-ink">{c.title}</h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-soft">{c.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow mb-4">Core competencies</p>
              <h3 className="h3 text-ink">Twelve capabilities, tracked.</h3>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-soft">
                Calibrated for management, engineering, law and liberal arts cohorts.
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {immersion.competencies.map((c) => (
                <li key={c} className="flex items-start gap-2 border-b border-line pb-2.5 text-[0.9rem] text-soft">
                  <Check size={14} className="mt-1 shrink-0 text-emerald" /> {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-raised">
        <div className="wrap">
          <div className="mb-10 max-w-[58ch]">
            <p className="eyebrow mb-4">02 — Workshops & performance arenas</p>
            <h2 className="h2 text-ink">High-accountability stages.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {immersion.arenas.map((a) => (
              <article key={a.title} className="rounded-[14px] border border-line bg-paper p-6">
                <h3 className="text-[1.05rem] text-ink">{a.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-soft">{a.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-[16px] border border-line bg-ink p-7 text-paper md:p-9">
            <p className="eyebrow mb-4 text-paper/55">03 — Flagship field simulation</p>
            <h3 className="h2 max-w-[22ch] text-paper">The real Delhi market challenge.</h3>
            <p className="mt-4 max-w-[58ch] text-[0.95rem] leading-relaxed text-paper/70">
              Teams receive a starting seed amount and must multiply it through real-world tasks in a live
              market: unit economics, customer discovery, technical problem-solving and live negotiation.
            </p>
            <ul className="mt-7 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
              {immersion.marketChallenge.map((m) => (
                <li key={m} className="flex items-start gap-2 text-[0.88rem] text-paper/75">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-rose" /> {m}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-3">Curated mind games</p>
                <h3 className="h3 text-ink">Ten applied arenas.</h3>
              </div>
              <p className="text-[0.74rem] uppercase tracking-[0.14em] text-muted">Filter by discipline</p>
            </div>
            <GamesFilter />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow mb-4">04 — City & cultural exposure</p>
            <h2 className="h2 text-ink">Delhi, used as a classroom.</h2>
            <p className="mt-4 max-w-[52ch] text-[0.95rem] leading-relaxed text-soft">
              Curated heritage, governance and commercial landmarks across New Delhi, tailored to your
              cohort&apos;s academic focus and total immersion days. Evenings close with live music, an
              open-stage showcase and the grand finale.
            </p>
            <div className="mt-6 flex items-center gap-2 text-[0.8rem] uppercase tracking-[0.12em] text-muted">
              <MapPin size={14} className="text-violet" /> New Delhi &amp; NCR
            </div>

            <div className="mt-10">
              <p className="eyebrow mb-4">05 — Modular schedule</p>
              <div className="border-t border-line">
                {schedule.map((s) => (
                  <div key={s.day} className="grid gap-2 border-b border-line py-4 sm:grid-cols-[120px_1fr]">
                    <span className="text-[0.72rem] uppercase tracking-[0.14em] text-muted">{s.day}</span>
                    <div>
                      <p className="text-[0.95rem] text-ink">{s.title}</p>
                      <p className="mt-0.5 text-[0.86rem] text-soft">{s.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-[18px] border border-line bg-raised p-6 md:p-7">
              <p className="eyebrow mb-4">All-inclusive coverage</p>
              <ul className="space-y-2">
                {immersion.coverage.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-[0.88rem] text-soft">
                    <Check size={14} className="mt-1 shrink-0 text-emerald" /> {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[18px] border border-line bg-raised p-6 md:p-7">
              <p className="eyebrow mb-4">Learning outcomes</p>
              <ol className="space-y-2">
                {immersion.outcomes.map((o, i) => (
                  <li key={o} className="flex gap-3 text-[0.88rem] text-soft">
                    <span className="num text-[0.72rem] text-muted">{String(i + 1).padStart(2, "0")}</span>
                    {o}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section id="proposal" className="section border-t border-line bg-raised">
        <div className="wrap grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="eyebrow mb-4">06 — Institutional investment</p>
            <h2 className="h2 text-ink">Start with a two-day core. Extend when it earns its place.</h2>
            <p className="lede mt-4 max-w-[48ch]">
              All-inclusive programmes start from ₹3,000 per student per day, with accommodation, meals,
              facilitation and on-ground coordination included.
            </p>
            <a href="#proposal-form" className="link-line mt-6 inline-flex text-[0.85rem]">
              Jump to the proposal form <ArrowUpRight size={14} />
            </a>
          </div>
          <div id="proposal-form">
            <ProposalForm />
          </div>
        </div>
      </section>
    </>
  );
}
