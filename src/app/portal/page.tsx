import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { PortalDirectory } from "@/components/portal-directory";
import { initiatives } from "@/content/initiatives";

export const metadata: Metadata = {
  title: "Centralised application portal",
  description:
    "Every InteractUp application route in one searchable directory: Google Forms, WhatsApp groups, the paid branding programme and institutional enquiries.",
  alternates: { canonical: "/portal" },
};

export default function PortalPage() {
  return (
    <>
      <PageHero
        eyebrow="Centralised application portal"
        title={
          <>
            One directory.
            <br />
            <span className="italic-serif text-violet">Every route in.</span>
          </>
        }
        lede="The original portal is a modal with a list of buttons. This one is searchable, filterable and tells you where each link actually goes before you click it."
        meta={[
          { label: "Destinations", value: `${initiatives.length + 3} routes` },
          { label: "Forms", value: `${initiatives.filter((i) => i.applyType === "form").length} Google Forms` },
          { label: "Groups", value: "2 WhatsApp" },
          { label: "Paid", value: "1 programme" },
        ]}
      />
      <section className="section">
        <div className="wrap">
          <PortalDirectory />
        </div>
      </section>
    </>
  );
}
