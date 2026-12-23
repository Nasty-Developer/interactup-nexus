import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { GrowthRoadmap } from "@/components/growth-roadmap";

export const metadata: Metadata = {
  title: "Personalised growth roadmap",
  description:
    "Pick what you want to fix and get a seven-day plan assembled from programmes InteractUp actually runs. No account, no email, stored in your browser only.",
  alternates: { canonical: "/roadmap" },
};

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        eyebrow="Personalised growth roadmap"
        title={
          <>
            Seven days.
            <br />
            <span className="italic-serif text-violet">One thing to fix.</span>
          </>
        }
        lede="Most communities hand you a catalogue and wish you luck. This builds the week: one task per day, each one tied to a programme that exists, with the application link waiting at the end of it."
        meta={[
          { label: "Goals", value: "7 tracks" },
          { label: "Plan length", value: "7 days" },
          { label: "Data", value: "Browser storage only" },
          { label: "Account needed", value: "None" },
        ]}
        aside={
          <div className="rounded-[14px] border border-line bg-raised p-5">
            <p className="eyebrow mb-3">How it works</p>
            <ol className="space-y-2 text-[0.86rem] leading-relaxed text-soft">
              <li>1. Choose the outcome you want this week.</li>
              <li>2. Set how many minutes a day you can really give.</li>
              <li>3. Get seven tasks, in order, with the programme attached.</li>
            </ol>
            <p className="mt-4 border-t border-line pt-3 text-[0.78rem] leading-relaxed text-muted">
              Tick days off as you go. Progress is saved in this browser with localStorage and never
              leaves your device.
            </p>
          </div>
        }
      />

      <section className="section">
        <div className="wrap max-w-[1040px]">
          <GrowthRoadmap />
        </div>
      </section>
    </>
  );
}
