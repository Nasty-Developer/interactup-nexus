import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { OpportunityHub } from "@/components/opportunity-hub";
import { opportunities } from "@/content/opportunities";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Opportunity hub",
  description:
    "A searchable, filterable list of every opportunity InteractUp has actually published: live projects, competitions, internships, volunteering, events, global meets and institutional routes.",
  alternates: { canonical: "/opportunities" },
};

export default function OpportunitiesPage() {
  const openCount = opportunities.filter((o) => o.status === "open").length;
  const rollingCount = opportunities.filter((o) => o.status === "rolling").length;

  return (
    <>
      <PageHero
        eyebrow="Opportunity hub"
        title={
          <>
            Everything you can
            <br />
            <span className="italic-serif text-violet">actually join.</span>
          </>
        }
        lede="InteractUp publishes opportunities across its homepage, portal, gallery and FAQ. This hub gathers them in one place, keeps the status honest, and links every entry to InteractUp's own route."
        meta={[
          { label: "Listed", value: `${opportunities.length} opportunities` },
          { label: "Open now", value: `${openCount} with a live route` },
          { label: "Always open", value: `${rollingCount} rolling` },
          { label: "Verified", value: site.provenance },
        ]}
        aside={
          <div className="rounded-[14px] border border-line bg-raised p-5">
            <p className="eyebrow mb-3">Why this list is short</p>
            <p className="text-[0.86rem] leading-relaxed text-soft">
              It only contains what InteractUp has published. There are no placeholder internships
              and no invented deadlines. Archived items stay visible, clearly marked, because the
              archive is evidence of what InteractUp has already run.
            </p>
            <a
              href={site.official}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line mt-4 inline-flex text-[0.8rem]"
            >
              Check the source
              <ArrowUpRight size={14} />
            </a>
          </div>
        }
      />

      <section className="section">
        <div className="wrap">
          <h2 className="h3 mb-2 text-ink">Browse the hub</h2>
          <p className="mb-8 max-w-[60ch] text-[0.9rem] leading-relaxed text-soft">
            Search by what you want to do, filter by type and status, and read the source line on every
            card before you click.
          </p>
          <OpportunityHub />
        </div>
      </section>
    </>
  );
}
