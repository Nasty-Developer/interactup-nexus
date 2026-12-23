import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { StreakArena } from "@/components/streak-arena";

export const metadata: Metadata = {
  title: "Streak arena",
  description:
    "InteractUp's streak rewards ladder explained, with an interactive simulator that shows how wins, losses and levels behave.",
  alternates: { canonical: "/experience/streak" },
};

export default function StreakPage() {
  return (
    <>
      <PageHero
        eyebrow="Streak rewards ladder"
        title={
          <>
            Consistency,
            <br />
            <span className="italic-serif text-violet">made visible.</span>
          </>
        }
        lede="Win soft-skill competitions, fluency debates and showcases to move up the ladder. Losing pauses your streak without erasing your level. The simulator below is a demonstration, not a live record."
        meta={[
          { label: "Ladder", value: "Five levels" },
          { label: "On a loss", value: "Rank held" },
          { label: "Data", value: "Demo only" },
        ]}
      />
      <section className="section">
        <div className="wrap">
          <StreakArena />
          <p className="mt-8 max-w-[70ch] text-[0.74rem] leading-relaxed text-muted">
            This model uses five levels and a 40 XP win value for demonstration. InteractUp&apos;s official
            ladder names, thresholds and certificate rules are set by InteractUp and are not published in
            detail on the public site, so they are not invented here.
          </p>
        </div>
      </section>
    </>
  );
}
