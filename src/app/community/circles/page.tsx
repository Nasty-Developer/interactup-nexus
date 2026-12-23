import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { CircleMatcher } from "@/components/circle-matcher";
import { initiatives } from "@/content/initiatives";

export const metadata: Metadata = {
  title: "Find your circle",
  description:
    "Answer three questions and get a shortlist of InteractUp programmes that fit your goal, your profile and the time you actually have.",
  alternates: { canonical: "/community/circles" },
};

export default function CirclesPage() {
  return (
    <>
      <PageHero
        eyebrow="Circle matches"
        title={
          <>
            Find the room
            <br />
            <span className="italic-serif text-violet">you belong in.</span>
          </>
        }
        lede="Three questions, one shortlist, and an explanation for every recommendation. This runs entirely in your browser: no live peer matching is implied, because InteractUp does not run one here yet."
        meta={[
          { label: "Questions", value: "Three" },
          { label: "Programmes scored", value: String(initiatives.length) },
          { label: "Data collected", value: "None" },
        ]}
      />

      <section className="section">
        <div className="wrap max-w-[900px]">
          <CircleMatcher />
        </div>
      </section>
    </>
  );
}
