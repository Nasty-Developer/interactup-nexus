import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { AnnouncementList } from "@/components/announcement-list";
import { announcements } from "@/content/announcements";

export const metadata: Metadata = {
  title: "Announcements",
  description:
    "InteractUp announcements with categories, dates and priority. Current notices are separated from archived ones.",
  alternates: { canonical: "/community/announcements" },
};

export default function AnnouncementsPage() {
  const active = announcements.filter((a) => a.status === "active");

  return (
    <>
      <PageHero
        eyebrow="Announcements & newsletter"
        title={
          <>
            The noticeboard,
            <br />
            <span className="italic-serif text-violet">with dates that matter.</span>
          </>
        }
        lede="Community milestones, debate schedules and open workshop slots. Notices are separated into what is live now and what is kept for the record."
        meta={[
          { label: "Live notices", value: String(active.length) },
          { label: "Archived", value: String(announcements.length - active.length) },
          { label: "Last checked", value: "30 Nov 2026" },
        ]}
      />

      <section className="section">
        <div className="wrap">
          <div className="mb-8 flex items-start gap-3 rounded-[12px] border border-line bg-raised p-4">
            <Info size={16} className="mt-0.5 shrink-0 text-violet" />
            <p className="text-[0.86rem] leading-relaxed text-soft">
              No active notices were published when this redesign was built. The three notices below were
              published in May 2026 and are kept as an archive rather than presented as current.
            </p>
          </div>
          <AnnouncementList />
        </div>
      </section>
    </>
  );
}
