import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, BadgeCheck, Quote } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { archived, counted, pillars, reported } from "@/content/impact";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Impact & brand",
  description:
    "InteractUp's reported reach, the figures this project could verify directly, and the brand system used across the redesign.",
  alternates: { canonical: "/impact" },
};

const palette = [
  { name: "Ink", hex: "#111320", on: "#F4EFE3", ratio: "15.9:1" },
  { name: "Paper", hex: "#F4EFE3", on: "#111320", ratio: "15.9:1" },
  { name: "Violet", hex: "#5B21B6", on: "#F4EFE3", ratio: "8.7:1" },
  { name: "Emerald", hex: "#065F46", on: "#F4EFE3", ratio: "7.4:1" },
  { name: "Rose", hex: "#BE123C", on: "#F4EFE3", ratio: "6.1:1" },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Impact & brand"
        title={
          <>
            Speak fearlessly.
            <br />
            Connect authentically.
            <br />
            <span className="italic-serif text-violet">Lead boldly.</span>
          </>
        }
        lede="Current figures, archived milestones and countable facts kept apart. Nothing here is estimated, and nothing is silently updated without its date."
        meta={[
          { label: "Reported reach", value: "6,000+ members" },
          { label: "Campus chapters", value: "45+ (published)" },
          { label: "Programme pages", value: "14 verified" },
        ]}
      />

      <section className="section">
        <div className="wrap">
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-[16px] border border-line bg-raised p-7">
              <p className="eyebrow mb-2">Reported by InteractUp</p>
              <p className="mb-7 text-[0.82rem] text-muted">Read on interactup.in, 17 December 2026.</p>
              <dl className="divide-y divide-[var(--line)]">
                {reported.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-6 py-4">
                    <dt className="text-[0.92rem] text-ink">
                      {s.label}
                      <span className="mt-0.5 block text-[0.78rem] font-normal text-muted">{s.source}</span>
                    </dt>
                    <dd className="num font-display text-[2rem] leading-none text-ink">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-[16px] border border-line bg-ink p-7 text-paper">
              <p className="eyebrow mb-2 text-paper/80">Counted by this project</p>
              <p className="mb-7 text-[0.82rem] text-paper/75">Public pages, 17 December 2026.</p>
              <dl className="divide-y divide-[rgba(255,255,255,0.12)]">
                {counted.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-6 py-4">
                    <dt className="text-[0.92rem] text-paper">
                      {s.label}
                      <span className="mt-0.5 block text-[0.78rem] font-normal text-paper/70">{s.source}</span>
                    </dt>
                    <dd className="num font-display text-[2rem] leading-none text-paper">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 flex items-start gap-2 border-t border-paper/15 pt-4 text-[0.8rem] leading-relaxed text-paper/80">
                <BadgeCheck size={14} className="mt-0.5 shrink-0" />
                Every figure here is reproducible: open the site and count it yourself.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-[16px] border border-line bg-deep p-6 md:p-7">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
              <p className="eyebrow">Archived milestones</p>
              <p className="text-[0.78rem] text-muted">True when published. Superseded where noted.</p>
            </div>
            <dl className="grid gap-5 sm:grid-cols-3">
              {archived.map((s) => (
                <div key={s.label}>
                  <dt className="num font-display text-[1.7rem] leading-none text-ink">{s.value}</dt>
                  <dd className="mt-1.5 text-[0.86rem] leading-snug text-soft">{s.label}</dd>
                  <dd className="mt-1 text-[0.74rem] leading-snug text-muted">{s.source}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-14 grid gap-10 border-t border-line pt-12 md:grid-cols-3">
            {pillars.map((p, i) => (
              <div key={p.title} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
                <span className="num font-display text-[2rem] leading-none text-line-strong">0{i + 1}</span>
                <h2 className="h3 mt-3 text-ink">{p.title}</h2>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-soft">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-raised">
        <div className="wrap">
          <div className="mb-12 max-w-[56ch]">
            <p className="eyebrow mb-4">Brand system</p>
            <h2 className="h2 text-ink">The identity stays. The execution changes.</h2>
            <p className="lede mt-4">
              The logo is used unmodified. The palette is InteractUp&apos;s own, with every text pairing
              checked against WCAG AA before it was used.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[16px] border border-line bg-paper p-7">
              <p className="eyebrow mb-6">Official mark</p>
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 shrink-0">
                  <Image
                    src="/images/logo.png"
                    alt="InteractUp logo"
                    width={80}
                    height={80}
                    sizes="80px"
                    className="h-20 w-20 object-contain"
                  />
                </div>
                <div>
                  <p className="font-label text-[0.95rem] font-bold tracking-[0.2em] text-ink">INTERACTUP</p>
                  <p className="mt-1 font-label text-[0.6rem] uppercase tracking-[0.26em] text-muted">{site.tagline}</p>
                  <p className="mt-3 text-[0.78rem] leading-relaxed text-soft">
                    Used at its original proportions. No recolouring, cropping or redrawing.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="eyebrow mb-4">Palette · contrast on paper</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {palette.map((c) => (
                  <div key={c.name}>
                    <div className="h-20 rounded-[10px] border border-line" style={{ background: c.hex }} />
                    <p className="mt-2 text-[0.78rem] text-ink">{c.name}</p>
                    <p className="text-[0.77rem] uppercase tracking-[0.1em] text-muted">{c.hex}</p>
                    <p className="text-[0.77rem] text-muted">{c.ratio}</p>
                  </div>
                ))}
              </div>
              <p className="eyebrow mb-3 mt-8">Typography</p>
              <p className="font-display text-[1.7rem] leading-tight text-ink">
                Instrument Serif <span className="italic-serif">for the voice.</span>
              </p>
              <p className="mt-1 text-[0.92rem] text-soft">Inter for reading. Montserrat for labels and the wordmark.</p>
              <p className="mt-4 max-w-[46ch] text-[0.8rem] leading-relaxed text-muted">
                InteractUp&apos;s own wordmark is a serif, so the display face returns to the brand&apos;s
                original letterforms rather than importing a trend.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap max-w-[820px]">
          <Quote size={26} className="text-violet" />
          <p className="mt-6 font-display text-[clamp(1.5rem,3vw,2.4rem)] leading-tight text-ink">
            &ldquo;You don&apos;t have to be great to start, but you have to start to be great.&rdquo;
          </p>
          <p className="mt-4 text-[0.8rem] uppercase tracking-[0.16em] text-muted">InteractUp&apos;s own line, kept intact</p>
          <a href={site.official} target="_blank" rel="noopener noreferrer" className="link-line mt-10 inline-flex text-[0.85rem]">
            Verify these figures on interactup.in
            <ArrowUpRight size={15} />
          </a>
        </div>
      </section>
    </>
  );
}
