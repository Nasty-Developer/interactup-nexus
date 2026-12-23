import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CampusNetwork } from "@/components/campus-network";
import { nationalReach } from "@/content/campuses";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Campus network",
  description:
    "InteractUp's campus reach, mapped honestly: 45+ chapters nationally, the cities it names for live projects, and the Tier-2/3 fellowship. No invented per-city counts.",
  alternates: { canonical: "/community/campuses" },
};

export default function CampusesPage() {
  return (
    <>
      <PageHero
        eyebrow="Campus network"
        title={
          <>
            45+ chapters.
            <br />
            <span className="italic-serif text-violet">Named where named.</span>
          </>
        }
        lede="A campus map is easy to fake and hard to verify. This one only shows what InteractUp states publicly: a national chapter count, the cities it lists for live projects, and the Tier-2/3 fellowship it publishes."
        meta={[
          { label: "Campus chapters", value: `${nationalReach.chapters} nationally` },
          { label: "Cities of reach", value: nationalReach.cities },
          { label: "Fellowship", value: `${nationalReach.fellowshipStudents} students` },
          { label: "Per-city counts", value: "Not published" },
        ]}
        aside={
          <div className="rounded-[14px] border border-line bg-raised p-5">
            <p className="eyebrow mb-3">The rule we followed</p>
            <p className="text-[0.86rem] leading-relaxed text-soft">
              If InteractUp does not publish a number, this page does not show one. That is why the
              Tier-2 and Tier-3 hubs stay a group instead of becoming twelve invented cities.
            </p>
            <a
              href={site.official}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line mt-4 inline-flex text-[0.8rem]"
            >
              Verify on interactup.in
              <ArrowUpRight size={14} />
            </a>
          </div>
        }
      />

      <section className="section">
        <div className="wrap">
          <h2 className="h3 mb-8 text-ink">The network, node by node</h2>
          <CampusNetwork />
        </div>
      </section>
    </>
  );
}
