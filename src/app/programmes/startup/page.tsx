import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { getInitiative } from "@/content/initiatives";

export const metadata: Metadata = {
  title: "Startup launchpad",
  description:
    "InteractUp's startup programmes: weekly founder check-ins, MVP testing, co-founder matchmaking and the Blueprint Syndicate partner track.",
  alternates: { canonical: "/programmes/startup" },
};

const guidelines = [
  { t: "MVP testing", b: "Launch a functional, simple mockup of your business to the community and get real feedback." },
  { t: "Co-founder matchmaking", b: "Connect with CA, MBA and technical minds who match the operating qualities you are missing." },
  { t: "Venture pitching", b: "Share outlines and pitch files inside safe weekend showcases, without a transactional room." },
];

export default function StartupPage() {
  const group = getInitiative("startup-group")!;
  const syndicate = getInitiative("blueprint-syndicate")!;

  return (
    <>
      <PageHero
        eyebrow="Builders launchpad"
        title={
          <>
            Turn theories into
            <br />
            <span className="italic-serif text-violet">real execution.</span>
          </>
        }
        lede="Co-create early-stage products, track operational checklists and find the co-founder you are missing. Zero transactional card-swapping, just peer ownership."
        meta={[
          { label: "Cadence", value: "Weekly check-ins" },
          { label: "Cost", value: "Free" },
          { label: "Open to", value: "Student founders" },
        ]}
        aside={
          <div className="rounded-[16px] border border-line bg-raised p-6">
            <p className="eyebrow mb-3">Two ways in</p>
            <p className="text-[0.9rem] leading-relaxed text-soft">
              Join the Start-Up Group with an idea, or apply to the Blueprint Syndicate if you want to run
              community projects as a partner.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <a href={group.applyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid btn-sm w-full">
                Join the Start-Up Group <ArrowUpRight size={14} className="btn-arrow" />
              </a>
              <a href={syndicate.applyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm w-full">
                Apply to Blueprint Syndicate <ArrowUpRight size={14} className="btn-arrow" />
              </a>
            </div>
          </div>
        }
      />

      <section className="section">
        <div className="wrap">
          <div className="mb-10 max-w-[56ch]">
            <p className="eyebrow mb-4">Startup check-in guidelines</p>
            <h2 className="h2 text-ink">A weekly room for people who are actually building.</h2>
            <p className="lede mt-4">
              Sessions focus on early feedback, launch roadblocks and getting a minimum viable product out
              of your head.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {guidelines.map((g, i) => (
              <div key={g.t} className="rounded-[14px] border border-line bg-raised p-6" data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
                <span className="num font-display text-[1.7rem] leading-none text-line-strong">0{i + 1}</span>
                <h3 className="h3 mt-3 text-ink">{g.t}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-soft">{g.b}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-4 lg:grid-cols-2">
            {[group, syndicate].map((p) => (
              <article key={p.slug} className="flex flex-col rounded-[16px] border border-line bg-paper p-7">
                <div className="mb-4 flex items-center justify-between">
                  <span className="chip tag-free">{p.cost}</span>
                  <span className="text-[0.7rem] uppercase tracking-[0.14em] text-muted">{p.cadence}</span>
                </div>
                <h3 className="h3 text-ink">{p.name}</h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-soft">{p.summary}</p>
                <ul className="mt-5 space-y-2">
                  {p.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[0.86rem] text-soft">
                      <Check size={15} className="mt-1 shrink-0 text-emerald" />
                      {b}
                    </li>
                  ))}
                </ul>
                <a href={p.applyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm mt-7 self-start">
                  {p.applyLabel} <ArrowUpRight size={14} className="btn-arrow" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
