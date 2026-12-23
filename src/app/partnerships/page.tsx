import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Building2, Briefcase, GraduationCap, Rocket, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHead } from "@/components/section-head";
import { CopyMessage } from "@/components/copy-message";
import { partnerMessages, site } from "@/content/site";
import { nationalReach } from "@/content/campuses";

export const metadata: Metadata = {
  title: "Partnerships for colleges and brands",
  description:
    "How colleges, universities, companies and brands work with InteractUp: campus chapters, immersion programmes, live field projects and managed competitions, with the verified reach InteractUp publishes.",
  alternates: { canonical: "/partnerships" },
};

const wa = (message: string) => `${site.whatsapp}?text=${encodeURIComponent(message)}`;

const audiences = [
  {
    key: "college",
    icon: GraduationCap,
    label: "For colleges and universities",
    title: "Bring the ecosystem to your campus",
    body: "A campus chapter connects your students to national competitions, live projects, internships and international delegation exposure. InteractUp also runs structured immersion cohorts in New Delhi for partner institutions.",
    points: [
      "Campus chapters and college collaborations",
      "Managed competitions and skill sessions",
      "Live projects and internships for students",
      "Immersion cohorts of 20+ students, 2–7 days",
    ],
    cta: "Open a college enquiry",
    href: wa(partnerMessages.campus),
    message: partnerMessages.campus,
    secondary: { label: "See the immersion programme", href: "/programmes/immersion" },
  },
  {
    key: "brand",
    icon: Briefcase,
    label: "For companies and brands",
    title: "Reach students where they already gather",
    body: "InteractUp runs managed competitions and youth awareness campaigns, and puts trained student teams on real field assignments across Indian cities. That is a route to a verified, engaged student audience rather than an ad impression.",
    points: [
      "Managed competitions and case leagues",
      "Youth awareness campaigns",
      "Pan-India field audits and market research",
      "Access to a 6,000+ member student network",
    ],
    cta: "Open a brand enquiry",
    href: wa(partnerMessages.brand),
    message: partnerMessages.brand,
    secondary: { label: "See live project tracks", href: "/initiatives/live-projects" },
  },
  {
    key: "project",
    icon: Building2,
    label: "For organisations with field work",
    title: "Commission a pan-India field team",
    body: "Mystery audits, fixed asset audits, stock audits and market research have all been executed by InteractUp's trained student and campus observers, with disciplined reporting across distributed locations.",
    points: [
      "Trained observers across multiple cities",
      "Structured reporting, not raw photos",
      "Campus activation and youth research",
      "Scoped per assignment, not per headcount",
    ],
    cta: "Discuss a live project",
    href: wa(partnerMessages.liveProject),
    message: partnerMessages.liveProject,
    secondary: { label: "Read the project tracks", href: "/initiatives/live-projects" },
  },
] as const;

const steps = [
  {
    n: "01",
    title: "You describe the outcome",
    body: "A cohort, a campaign, an audit, a competition. The enquiry opens on InteractUp's official WhatsApp line with a prefilled brief so the first reply is useful.",
  },
  {
    n: "02",
    title: "InteractUp scopes it",
    body: "Format, cities, cohort size and timeline. Immersion cohorts start from ₹3,000 per student per day; project and campaign scoping is done per brief.",
  },
  {
    n: "03",
    title: "Execution with a debrief",
    body: "InteractUp's published model pairs every activity with a facilitated debrief, so institutions get qualitative insight rather than attendance numbers.",
  },
] as const;

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Partnerships"
        title={
          <>
            A national student network,
            <br />
            <span className="italic-serif text-violet">open to institutions.</span>
          </>
        }
        lede="InteractUp works with colleges, companies and organisations on campus chapters, immersion programmes, live field projects and managed competitions. Every route below opens InteractUp's own official channel."
        meta={[
          { label: "Community", value: `${nationalReach.members} members` },
          { label: "Campus chapters", value: nationalReach.chapters },
          { label: "Cities", value: nationalReach.cities },
          { label: "Ecosystems", value: "13 published" },
        ]}
      />

      <section className="section">
        <div className="wrap grid gap-6 lg:grid-cols-3">
          {audiences.map((a, i) => {
            const Icon = a.icon;
            return (
              <article
                key={a.key}
                id={a.key === "college" ? "colleges" : a.key === "brand" ? "brands" : "field-teams"}
                data-reveal
                style={{ ["--d" as string]: `${i * 90}ms` }}
                className="flex flex-col rounded-[16px] border border-line bg-raised p-6 md:p-7"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper text-violet">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <p className="eyebrow mt-5">{a.label}</p>
                <h2 className="h3 mt-2 text-ink">{a.title}</h2>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-soft">{a.body}</p>
                <ul className="mt-5 space-y-2">
                  {a.points.map((p) => (
                    <li key={p} className="flex gap-2 text-[0.86rem] leading-snug text-soft">
                      <span aria-hidden="true" className="mt-[0.45em] h-1 w-1 shrink-0 rounded-full bg-violet" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-2 pt-1">
                  <a href={a.href} target="_blank" rel="noopener noreferrer" className="btn btn-solid btn-sm justify-center">
                    {a.cta}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <Link href={a.secondary.href} className="link-line self-center text-[0.78rem]">
                    {a.secondary.label}
                  </Link>
                  <div className="mt-1 border-t border-line pt-3">
                    <CopyMessage message={a.message} label="Copy enquiry" showText={false} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section border-y border-line bg-raised">
        <div className="wrap">
          <SectionHead
            index="01"
            eyebrow="How it starts"
            title="Three steps, one channel."
            lede="This redesign has no backend and collects nothing. Institutional enquiries go straight to InteractUp's published WhatsApp line, which is the same channel InteractUp's own site uses for partner buttons."
            align="split"
          />
          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.n} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
                <p className="num font-display text-[1.6rem] leading-none text-line-strong">{s.n}</p>
                <h3 className="mt-3 text-[1.02rem] font-medium text-ink">{s.title}</h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="rounded-[16px] border border-line bg-deep p-6 md:p-8">
            <div className="flex items-start gap-3">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-emerald" aria-hidden="true" />
              <div>
                <h2 className="h3 text-ink">What this page does not do</h2>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-soft">
                  There is no enquiry form here, because a form with nowhere to post is worse than no form. Nothing
                  you type on this site is transmitted, stored or scored. If you want to reach InteractUp, use its
                  published channels, which open with the message already written.
                </p>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-soft">
                  Every number on this page is one InteractUp publishes itself. Where a per-city or per-programme
                  figure is not published, it is not shown.
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={wa(partnerMessages.campus)} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                WhatsApp InteractUp
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                LinkedIn
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <Link href="/impact" className="btn btn-sm">
                <Rocket size={13} aria-hidden="true" /> Impact and provenance
              </Link>
            </div>
          </div>

          <div className="rounded-[16px] border border-line bg-raised p-6 md:p-8">
            <p className="eyebrow">For students</p>
            <h2 className="h3 mt-2 text-ink">Here to join, not to partner?</h2>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-soft">
              You do not need an institution to start. Every open programme has its own application route, and most
              of them are free.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <Link href="/community/circles" className="btn btn-solid btn-sm justify-center">
                Find your circle
              </Link>
              <Link href="/initiatives" className="btn btn-sm justify-center">
                Browse all programmes
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
