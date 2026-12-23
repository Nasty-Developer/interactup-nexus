import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SpeakBooth } from "@/components/speak-booth";

export const metadata: Metadata = {
  title: "Speak booth",
  description:
    "A 30-second impromptu speaking challenge with a browser-based diagnostic on pace, filler words and topic relevance. No audio is stored.",
  alternates: { canonical: "/experience/speak" },
};

export default function SpeakPage() {
  return (
    <>
      <PageHero
        eyebrow="Stage anxiety annihilator"
        title={
          <>
            The 30-second
            <br />
            <span className="italic-serif text-violet">speaker booth.</span>
          </>
        }
        lede="Get a spontaneous topic, speak for thirty seconds, and read a diagnostic on pace, fillers and relevance. Works with your browser's speech engine, or by typing."
        meta={[
          { label: "Duration", value: "30 seconds" },
          { label: "Metrics", value: "Four readings" },
          { label: "Audio stored", value: "None" },
        ]}
      />
      <section className="section">
        <div className="wrap">
          <SpeakBooth />
        </div>
      </section>
    </>
  );
}
