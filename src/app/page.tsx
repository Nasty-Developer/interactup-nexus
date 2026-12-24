import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Mic, Sparkles } from "lucide-react";
import { PrismHero } from "@/components/prism-hero";
import { GoalPicker } from "@/components/goal-picker";
import { Manifesto } from "@/components/manifesto";
import { SectionHead } from "@/components/section-head";
import { InitiativeTicket } from "@/components/initiative-ticket";
import { initiatives } from "@/content/initiatives";
import { gallery } from "@/content/gallery";
import { committee } from "@/content/committee";
import { announcements } from "@/content/announcements";
import { counted, pillars, reported } from "@/content/impact";
import { site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const paths = [
  {
    n: "01",
    title: "Speak",
    body: "Face a 30-second impromptu round, then read a diagnostic on pace, fillers and topic relevance. Then join a fluency batch capped at four people.",
    href: "/experience/speak",
    label: "Open the speak booth",
    color: "var(--violet)",
  },
  {
    n: "02",
    title: "Connect",
    body: "Answer three questions and see which circles fit what you actually want right now: confidence, friends, or a room that understands your ambition.",
    href: "/community/circles",
    label: "Find your circle",
    color: "var(--emerald)",
  },
  {
    n: "03",
    title: "Build",
    body: "Bring an idea to a weekly check-in, find the co-founder you are missing, or take a paid branding programme if you want the accelerated version.",
    href: "/programmes/startup",
    label: "Enter the launchpad",
    color: "var(--rose)",
  },
];

const ticker = ["Accelerating potential", "Speak", "Connect", "Build", "Pan-India", "Student-led"];

export default function HomePage() {
  const featured = initiatives.slice(0, 4);
  const strip = gallery.filter((g) => g.type === "image").slice(0, 6);
  const roster = committee.slice(0, 6);

  return (
    <>
      {/* ---------------- hero ---------------- */}
      <section className="relative overflow-hidden">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap relative grid gap-8 pb-10 pt-12 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:pb-16 lg:pt-16">
          <div>
            <p className="eyebrow rise mb-7">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-rose" />
              </span>
              Student-led · 6,000+ members · 45+ campuses
            </p>

            <h1 className="display text-ink">
              <span className="block rise-lcp">
                You don&apos;t have
              </span>
              <span className="block rise-lcp" style={{ ["--d" as string]: "90ms" }}>
                to be great
              </span>
              <span className="block rise-lcp" style={{ ["--d" as string]: "180ms" }}>
                to <span className="italic-serif text-violet">start.</span>
              </span>
            </h1>

            <p className="lede rise mt-7 max-w-[46ch]" style={{ ["--d" as string]: "260ms" }}>
              Practise public speaking, meet your circle and work on real projects with InteractUp. A
              student-led ecosystem for people who would rather start now than feel ready later.
            </p>

            <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: "340ms" }}>
              <Link href="/community/circles" className="btn btn-solid" data-magnetic>
                Find your circle
                <ArrowUpRight size={15} className="btn-arrow" />
              </Link>
              <Link href="/opportunities" className="btn">
                Explore opportunities
                <ArrowRight size={15} className="btn-arrow" />
              </Link>
            </div>

            <GoalPicker className="rise mt-8" />

            <dl className="mt-11 grid max-w-[36rem] grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
              {[
                { v: "6,000+", l: "Members" },
                { v: String(initiatives.length), l: "Programmes" },
                { v: String(initiatives.filter((i) => i.costType === "free").length), l: "Free to join" },
                { v: String(committee.length), l: "Core committee" },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="num font-display text-[1.55rem] leading-none text-ink">{s.v}</dt>
                  <dd className="mt-1.5 text-[0.78rem] uppercase tracking-[0.13em] text-muted">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative lg:-translate-y-24 xl:-translate-y-28">
            <div className="relative mx-auto aspect-[860/757] w-full max-w-[600px]">
              <PrismHero />
            </div>
            <p className="mt-2 text-center text-[0.76rem] uppercase tracking-[0.2em] text-muted lg:text-right">
              {initiatives.length} programmes · one community
            </p>
          </div>
        </div>

        <div className="overflow-hidden border-y border-line py-3">
          <div className="marquee" aria-hidden="true">
            {[0, 1].map((k) => (
              <div key={k} className="marquee-track items-center gap-8 pr-8">
                {Array.from({ length: 3 }).map((_, j) =>
                  ticker.map((t) => (
                    <span key={`${j}-${t}`} className="flex items-center gap-8">
                      <span className="font-label text-[0.76rem] uppercase tracking-[0.28em] text-muted">{t}</span>
                      <span className="h-1 w-1 rounded-full bg-line-strong" />
                    </span>
                  )),
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- four audiences ---------------- */}
      <section id="audiences" className="border-b border-line bg-deep py-12 md:py-14">
        <div className="wrap">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
            <p className="eyebrow">Who this is for</p>
            <p className="text-[0.78rem] text-muted">Four journeys, one ecosystem.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Students & young professionals",
                line: "Practise speaking, build confidence, find your people.",
                href: "/community/circles",
                cta: "Find your circle",
              },
              {
                label: "Colleges & institutions",
                line: "Campus chapters, competitions and immersion cohorts.",
                href: "/partnerships",
                cta: "Partner your campus",
              },
              {
                label: "Companies & brands",
                line: "Managed competitions, campaigns and pan-India field work.",
                href: "/partnerships",
                cta: "Open a brand brief",
              },
              {
                label: "Founders & builders",
                line: "Co-founders, co-creation and a testing ground for ideas.",
                href: "/programmes/startup",
                cta: "Enter the launchpad",
              },
            ].map((a, i) => (
              <li key={a.label} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
                <Link
                  href={a.href}
                  className="group flex h-full flex-col justify-between gap-4 rounded-[14px] border border-line bg-raised p-5 transition-all duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-[var(--shadow-lift)]"
                >
                  <div>
                    <p className="text-[0.94rem] font-medium leading-snug text-ink">{a.label}</p>
                    <p className="mt-1.5 text-[0.82rem] leading-relaxed text-soft">{a.line}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[0.76rem] font-semibold uppercase tracking-[0.12em] text-violet">
                    {a.cta}
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- manifesto + pillars ---------------- */}
      <section id="pillars" className="section scroll-mt-24">
        <div className="wrap">
          <p className="eyebrow mb-8" data-reveal>
            <span className="num text-violet">01</span> Development &amp; happiness
          </p>
          <Manifesto text="You don't have to be great to start, but you have to start to be great." />

          <div className="mt-16 grid gap-10 border-t border-line pt-10 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <div key={p.title} data-reveal style={{ ["--d" as string]: `${i * 110}ms` }}>
                <span className="num font-display text-[2.4rem] leading-none text-line-strong">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="h3 mt-4 text-ink">{p.title}</h2>
                <p className="mt-3 max-w-[38ch] text-[0.93rem] leading-relaxed text-soft">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- start here ---------------- */}
      <section id="start" className="section scroll-mt-24 border-t border-line bg-raised">
        <div className="wrap">
          <SectionHead
            index="02"
            eyebrow="Start here"
            title={
              <>
                Three doors. Pick the one
                <br className="hidden md:block" /> that fits today.
              </>
            }
            lede="Every route below is a real programme with a live application link. Nothing here is a waitlist for a waitlist."
            align="split"
            href="/portal"
            hrefLabel="All application links"
          />

          <div className="border-t border-line">
            {paths.map((p) => (
              <Link
                key={p.title}
                href={p.href}
                className="group grid items-start gap-4 border-b border-line py-8 transition-colors hover:bg-deep/60 md:grid-cols-[80px_1fr_1.1fr_auto] md:items-center md:gap-8 md:px-2"
              >
                <span className="font-label text-[0.76rem] uppercase tracking-[0.2em] text-muted">{p.n}</span>
                <span className="flex items-center gap-3">
                  <span
                    className="h-2 w-2 rounded-full transition-transform duration-500 group-hover:scale-150"
                    style={{ background: p.color }}
                  />
                  <span className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-none tracking-tight text-ink">
                    {p.title}
                  </span>
                </span>
                <span className="max-w-[46ch] text-[0.9rem] leading-relaxed text-soft">{p.body}</span>
                <span className="flex items-center gap-2 text-[0.8rem] uppercase tracking-[0.14em] text-muted transition-colors group-hover:text-ink">
                  {p.label}
                  <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- initiatives ---------------- */}
      <section id="initiatives" className="section scroll-mt-24">
        <div className="wrap">
          <SectionHead
            index="03"
            eyebrow="The initiatives"
            title="Every way in, in one place."
            lede="Thirteen ecosystems, fourteen programme pages, one application form each. Filter by what you want to fix, how often you can show up, and whether you can pay."
            align="split"
            href="/initiatives"
            hrefLabel="Explore every programme"
          />

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {featured.map((initiative, i) => (
              <div key={initiative.slug} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                <InitiativeTicket initiative={initiative} index={i + 1} />
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-[1.4fr_1fr]">
            <div className="flex flex-col justify-between gap-6 rounded-[14px] border border-line bg-deep p-6 md:p-8" data-reveal>
              <div>
                <p className="eyebrow mb-3">Not sure where you fit?</p>
                <p className="h3 max-w-[26ch] text-ink">
                  Answer three questions and get a shortlist with reasons.
                </p>
              </div>
              <Link href="/community/circles" className="btn btn-sm self-start">
                Find your circle
                <ArrowUpRight size={14} className="btn-arrow" />
              </Link>
            </div>
            <div className="flex flex-col justify-between gap-6 rounded-[14px] border border-line bg-ink p-6 text-paper md:p-8" data-reveal>
              <div>
                <p className="eyebrow mb-3 text-paper/60">Application portal</p>
                <p className="h3 max-w-[22ch]">Every form, link and WhatsApp group in one searchable place.</p>
              </div>
              <Link href="/portal" className="btn btn-sm self-start border-paper/40 text-paper hover:text-ink">
                Open the portal
                <ArrowUpRight size={14} className="btn-arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- speak booth ---------------- */}
      <section id="booth" className="relative scroll-mt-24 overflow-hidden border-y border-line bg-ink py-16 text-paper md:py-24">
        <div className="wrap grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <div data-reveal>
            <p className="eyebrow mb-5 text-paper/55">Stage anxiety annihilator</p>
            <h2 className="h1 max-w-[16ch]">
              Thirty seconds
              <span className="italic-serif text-paper/60"> of nerve.</span>
            </h2>
            <p className="mt-5 max-w-[46ch] text-[0.98rem] leading-relaxed text-paper/70">
              Get a spontaneous topic, speak for thirty seconds, and read a diagnostic on pace, filler
              words and whether you stayed on topic. It runs in your browser. Nothing is uploaded.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/experience/speak" className="btn btn-sm border-paper/50 text-paper hover:text-ink" data-magnetic>
                <Mic size={14} />
                Open the booth
              </Link>
              <span className="inline-flex items-center gap-2 text-[0.8rem] uppercase tracking-[0.14em] text-paper/50">
                <Sparkles size={13} /> Works best in Chrome
              </span>
            </div>
          </div>

          <div className="flex h-[190px] items-end gap-[6px]" aria-hidden="true">
            {Array.from({ length: 44 }).map((_, i) => (
              <span
                key={i}
                className="flex-1 rounded-full bg-paper/25"
                style={{
                  height: `${18 + Math.abs(Math.sin(i * 0.7)) * 74}%`,
                  animation: `pulse-bar ${2.4 + (i % 5) * 0.35}s ease-in-out ${i * 0.04}s infinite alternate`,
                }}
              />
            ))}
          </div>
        </div>
        <style>{`@keyframes pulse-bar{from{transform:scaleY(.55);opacity:.45}to{transform:scaleY(1);opacity:.95}}`}</style>
      </section>

      {/* ---------------- gallery strip ---------------- */}
      <section id="gallery" className="section scroll-mt-24">
        <div className="wrap">
          <SectionHead
            index="04"
            eyebrow="The archive"
            title="It happens in rooms."
            lede="Leader talks, speaking battles, mock presses and city meetups. Nineteen sessions archived, all with their original posters."
            align="split"
            href="/experience/gallery"
            hrefLabel="Open the gallery"
          />
        </div>
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4 [scrollbar-width:thin]">
          {strip.map((item, i) => (
            <Link
              key={item.id}
              href="/experience/gallery"
              className="group relative w-[220px] shrink-0 snap-start overflow-hidden rounded-[12px] border border-line bg-raised sm:w-[260px]"
            >
              <div className="card-media relative aspect-[3/4]">
                <Image
                  src={item.poster}
                  alt={`${item.title} poster`}
                  fill
                  sizes="(max-width: 640px) 220px, 260px"
                  className="object-cover"
                  loading={i < 2 ? "eager" : "lazy"}
                />
              </div>
              <div className="p-4">
                <p className="text-[0.8rem] uppercase tracking-[0.14em] text-muted">{item.category}</p>
                <p className="mt-1.5 text-[0.9rem] leading-snug text-ink">{item.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- impact ---------------- */}
      <section id="impact" className="section scroll-mt-24 border-y border-line bg-raised">
        <div className="wrap">
          <SectionHead
            index="05"
            eyebrow="Impact & brand"
            title="Numbers with their sources attached."
            lede="InteractUp's reported figures sit beside what we could count directly on the public site. We would rather label the difference than blur it."
            align="split"
            href="/impact"
            hrefLabel="Read the impact page"
          />

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-[14px] border border-line bg-paper p-6 md:p-8" data-reveal>
              <p className="eyebrow mb-6">Reported by InteractUp</p>
              <dl className="divide-y divide-[var(--line)]">
                {reported.slice(0, 4).map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-6 py-4">
                    <dt className="text-[0.9rem] text-soft">{s.label}</dt>
                    <dd className="num font-display text-[1.9rem] leading-none text-ink">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[0.8rem] leading-relaxed text-muted">
                As published by InteractUp, May 2026. Not independently audited by this project.
              </p>
            </div>

            <div className="rounded-[14px] border border-line bg-paper p-6 md:p-8" data-reveal>
              <p className="eyebrow mb-6">Counted on the public site</p>
              <dl className="divide-y divide-[var(--line)]">
                {counted.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-6 py-4">
                    <dt className="text-[0.9rem] text-soft">{s.label}</dt>
                    <dd className="num font-display text-[1.9rem] leading-none text-ink">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[0.8rem] leading-relaxed text-muted">
                Counted by this project on interactup.in, 30 November 2026.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- announcements + committee ---------------- */}
      <section id="committee" className="section scroll-mt-24">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHead index="06" eyebrow="Announcements" title="The noticeboard" href="/community/announcements" hrefLabel="All notices" />
            <div className="border-t border-line">
              {announcements.slice(0, 2).map((a) => (
                <article key={a.id} className="border-b border-line py-6" data-reveal>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="chip">{a.category}</span>
                    <span className="chip">{a.published}</span>
                    <span className="text-[0.76rem] uppercase tracking-[0.16em] text-muted">Archived</span>
                  </div>
                  <h3 className="text-[1.12rem] leading-snug text-ink">{a.title}</h3>
                  <p className="mt-2 line-clamp-2 text-[0.88rem] leading-relaxed text-soft">{a.body}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <SectionHead index="07" eyebrow="Leadership" title="National core committee" href="/community/committee" hrefLabel="Meet the committee" />
            <div className="grid grid-cols-3 gap-3">
              {roster.map((m) => (
                <Link
                  key={m.id}
                  href="/community/committee"
                  className="group relative overflow-hidden rounded-[10px] border border-line bg-deep"
                >
                  <div className="relative aspect-[4/5]">
                    {m.photo ? (
                      <Image
                        src={m.photo}
                        alt={`${m.name}, ${m.role}`}
                        fill
                        sizes="(max-width: 768px) 30vw, 180px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <span className="font-display text-[2.2rem] text-line-strong">{m.name[0]}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-[0.8rem] text-ink">{m.name}</p>
                    <p className="truncate text-[0.76rem] uppercase tracking-[0.1em] text-muted">{m.role}</p>
                  </div>
                </Link>
              ))}
            </div>
            <p className="mt-4 text-[0.8rem] text-muted">Roster as published by InteractUp · Tenure 2026–2027</p>
          </div>
        </div>
      </section>

      {/* ---------------- closing ---------------- */}
      <section id="join" className="relative scroll-mt-24 overflow-hidden border-t border-line bg-deep py-20 md:py-28">
        <div className="wrap">
          <p className="eyebrow mb-6" data-reveal>
            Free to join · No card-swapping
          </p>
          <h2 className="display text-ink" data-reveal="mask">
            Start <span className="italic-serif text-violet">tonight.</span>
          </h2>
          <div className="mt-9 flex flex-wrap items-center gap-3" data-reveal>
            <a href={site.community} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Join the WhatsApp community
              <ArrowUpRight size={15} className="btn-arrow" />
            </a>
            <Link href="/initiatives" className="btn">
              Browse programmes
              <ArrowRight size={15} className="btn-arrow" />
            </Link>
          </div>
          <p className="mt-8 max-w-[52ch] text-[0.8rem] leading-relaxed text-muted">
            Applications go to InteractUp&apos;s own Google Forms and WhatsApp groups. This site does not
            collect your data.
          </p>
        </div>
      </section>
    </>
  );
}
