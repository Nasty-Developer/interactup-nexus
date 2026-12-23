import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Explorer } from "@/components/explorer";
import { SectionHead } from "@/components/section-head";
import { initiatives } from "@/content/initiatives";

export const metadata: Metadata = {
  title: "Every InteractUp initiative",
  description:
    "Explore every InteractUp programme across thirteen ecosystems: fluency sessions, Connect Circle, live projects, the professionals network, Mind Nutrients, theatre, startup groups, InteractUp International and paid personal branding. Filter by goal, commitment and cost.",
  alternates: { canonical: "/initiatives" },
};

export default function InitiativesPage() {
  return (
    <>
      <PageHero
        eyebrow="The initiatives"
        title={
          <>
            Fourteen ways in.
            <br />
            <span className="italic-serif text-violet">Twelve are free.</span>
          </>
        }
        lede="Thirteen ecosystems, fourteen pages, and a real application link on every one. Filter by what you want to work on, how often you can show up, and whether you can pay."
        meta={[
          { label: "Programmes", value: `${initiatives.length} pages` },
          { label: "Free", value: `${initiatives.filter((i) => i.costType === "free").length} of ${initiatives.length}` },
          { label: "Paid", value: "1 · ₹2,500" },
          { label: "Format", value: "Online + city meetups" },
        ]}
        aside={
          <div className="rounded-[14px] border border-line bg-raised p-5">
            <p className="eyebrow mb-3">Before you apply</p>
            <p className="text-[0.88rem] leading-relaxed text-soft">
              Applications open InteractUp&apos;s Google Forms or WhatsApp groups in a new tab. This site
              never collects your details.
            </p>
            <Link href="/portal" className="link-line mt-4 inline-flex text-[0.8rem]">
              See every destination
              <ArrowUpRight size={14} />
            </Link>
          </div>
        }
      />

      <section className="section">
        <div className="wrap">
          <SectionHead
            index="01"
            eyebrow="Filter the catalogue"
            title="All programmes"
            lede="Search by name, filter by what you want to fix and how often you can show up. Every result opens a page with InteractUp's own application link."
            align="split"
          />
          <Explorer />
        </div>
      </section>

      <section className="border-t border-line bg-raised py-16">
        <div className="wrap grid gap-10 md:grid-cols-3">
          {[
            { t: "Free means free", b: "Twelve of the fourteen programmes cost nothing. The one paid programme is LinkedIn personal branding at ₹2,500, and it is labelled everywhere it appears." },
            { t: "Invite-only is real", b: "Mind Nutrients is invite-only to protect batch quality. The application form is the route to an invitation, not a purchase." },
            { t: "No dead ends", b: "Each card links to a detail page with its own explanation, cadence and official application link." },
          ].map((x, i) => (
            <div key={x.t} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
              <p className="num font-display text-[1.6rem] leading-none text-line-strong">0{i + 1}</p>
              <h2 className="mt-3 text-[1.05rem] font-medium text-ink">{x.t}</h2>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-soft">{x.b}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
