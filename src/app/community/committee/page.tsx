import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, BadgeCheck, FileText, GraduationCap, Globe, PenLine } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { charter, committee, tenure } from "@/content/committee";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "National core committee",
  description:
    "The InteractUp national core committee for tenure 2026–2027, plus the executive privilege charter for volunteering members.",
  alternates: { canonical: "/community/committee" },
};

const icons = [FileText, GraduationCap, PenLine, Globe];

export default function CommitteePage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership & governance"
        title={
          <>
            National core
            <br />
            <span className="italic-serif text-violet">committee.</span>
          </>
        }
        lede="The students and alumni steering InteractUp's operations, chapters and programmes. Roster reproduced from InteractUp's published directory."
        meta={[
          { label: "Tenure", value: tenure.replace("Tenure ", "") },
          { label: "Members", value: `${committee.length} listed` },
          { label: "Openings", value: "Volunteer intake" },
        ]}
        aside={
          <div className="rounded-[16px] border border-line bg-raised p-6">
            <p className="eyebrow mb-3">Join the committee</p>
            <p className="text-[0.9rem] leading-relaxed text-soft">
              Volunteering runs through a Round 1 selection process. The WhatsApp message is pre-written.
            </p>
            <a
              href={`${site.whatsapp}?text=${encodeURIComponent(site.volunteerMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid mt-5 w-full"
            >
              Ask about volunteering
              <ArrowUpRight size={15} className="btn-arrow" />
            </a>
          </div>
        }
      />

      <section className="section">
        <div className="wrap">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {committee.map((m, i) => (
              <article
                key={m.id}
                className="group overflow-hidden rounded-[12px] border border-line bg-raised"
                data-reveal
                style={{ ["--d" as string]: `${(i % 4) * 70}ms` }}
              >
                <div className="card-media relative aspect-[4/5]">
                  {m.photo ? (
                    <Image
                      src={m.photo}
                      alt={`${m.name}, ${m.role}`}
                      fill
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 300px"
                      className="object-cover"
                      loading={i < 4 ? "eager" : "lazy"}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-deep">
                      <span className="font-display text-[3rem] text-line-strong">{m.name[0]}</span>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="text-[0.8rem] leading-snug text-white/85">{m.trait.join(" · ")}</p>
                  </div>
                </div>
                <div className="p-4">
                  <h2 className="text-[1rem] text-ink">{m.name}</h2>
                  <p className="mt-0.5 text-[0.77rem] uppercase tracking-[0.14em] text-muted">{m.role}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-[0.8rem] leading-relaxed text-muted">
            Three members have no portrait published on the official site, so their cards show initials
            rather than a stock photograph. Tenure and roles are as published by InteractUp.
          </p>
        </div>
      </section>

      <section className="section border-t border-line bg-raised">
        <div className="wrap">
          <div className="mb-10 max-w-[56ch]">
            <p className="eyebrow mb-4">Executive &amp; volunteer privilege charter</p>
            <h2 className="h2 text-ink">What committee members actually receive.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {charter.map((c, i) => {
              const Icon = icons[i] ?? BadgeCheck;
              return (
                <article key={c.title} className="rounded-[14px] border border-line bg-paper p-6">
                  <div className="flex items-start justify-between gap-4">
                    <Icon size={18} className="text-violet" />
                    <span className="chip">{c.timing}</span>
                  </div>
                  <h3 className="mt-4 text-[1.05rem] text-ink">{c.title}</h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-soft">{c.body}</p>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-[0.8rem] text-muted">
            Charter summarised from InteractUp&apos;s published committee benefits. Conditions are set by
            InteractUp and confirmed at onboarding.
          </p>
        </div>
      </section>
    </>
  );
}
