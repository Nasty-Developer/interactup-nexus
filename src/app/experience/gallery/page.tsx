import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { GalleryGrid } from "@/components/gallery-grid";

export const metadata: Metadata = {
  title: "Event gallery",
  description:
    "Nineteen archived InteractUp sessions: leader talks, speaking battles, mock presses, workshops and city meetups, with accessible previews.",
  alternates: { canonical: "/experience/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Community live archive"
        title={
          <>
            It happens
            <br />
            <span className="italic-serif text-violet">in rooms.</span>
          </>
        }
        lede="Leader talks, speaking battles, mock presses and city meetups. Every poster below is InteractUp's own artwork, served at a fraction of its original weight."
        meta={[
          { label: "Sessions", value: "19 archived" },
          { label: "Clips", value: "4 videos" },
          { label: "Categories", value: "Four" },
        ]}
      />
      <section className="section">
        <div className="wrap">
          <GalleryGrid />
          <p className="mt-8 text-[0.74rem] leading-relaxed text-muted">
            Posters and clips belong to InteractUp. Video plays from the official site rather than being
            re-hosted here. If a clip does not load, the original link is available in the preview.
          </p>
        </div>
      </section>
    </>
  );
}
