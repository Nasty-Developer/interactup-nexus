import type { Metadata } from "next";
import { ArrowUpRight, Lightbulb } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { getInitiative } from "@/content/initiatives";

export const metadata: Metadata = {
  title: "Mind nutrients",
  description:
    "An invite-only peer-learning circle where six or seven builders study a complex topic and teach it back in ten minutes.",
  alternates: { canonical: "/programmes/nutrients" },
};

export default function NutrientsPage() {
  const mind = getInitiative("mind-nutrients")!;

  return (
    <>
      <PageHero
        eyebrow="Peer intellectual hub"
        title={
          <>
            Learn it.
            <br />
            Then <span className="italic-serif text-violet">teach it.</span>
          </>
        }
        lede="Weekly peer-sharing sessions where builders take turns teaching complex modern frameworks: operations, casing, startup models and valuation."
        meta={[
          { label: "Group size", value: "6–7 builders" },
          { label: "Format", value: "10-minute teach-backs" },
          { label: "Access", value: "Invite only" },
        ]}
        aside={
          <div className="rounded-[16px] border border-line bg-raised p-6">
            <span className="chip tag-invite">Invite only</span>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-soft">
              Batches are capped to protect sharing quality. The form is how you request an invitation, not
              a checkout.
            </p>
            <a href={mind.applyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-5 w-full">
              Apply for invite allocation <ArrowUpRight size={15} className="btn-arrow" />
            </a>
          </div>
        }
      />

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow mb-4">How it operates</p>
            <h2 className="h2 text-ink">Six people. Ten minutes each. One hour.</h2>
            <p className="mt-5 max-w-[54ch] text-[1rem] leading-relaxed text-soft">
              Every week, groups of six or seven student builders pick a complex modern topic, study it
              independently, then teach it to the group in ten minutes. The timer is the point.
            </p>
            <div className="mt-8 space-y-4">
              {[
                { t: "Refines rapid thought structuring", b: "A hard timer forces you to decide what matters before you open your mouth." },
                { t: "Accelerates upskilling by teaching", b: "Explaining a framework exposes exactly where your understanding is thin." },
                { t: "Builds zero-jealousy networks", b: "Sharing what you know, weekly, is a different kind of professional relationship." },
              ].map((x) => (
                <div key={x.t} className="flex gap-3 border-t border-line pt-4">
                  <Lightbulb size={17} className="mt-0.5 shrink-0 text-violet" />
                  <div>
                    <p className="text-[0.95rem] text-ink">{x.t}</p>
                    <p className="mt-1 text-[0.88rem] leading-relaxed text-soft">{x.b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[16px] border border-line bg-deep p-7">
            <p className="eyebrow mb-4">What a session looks like</p>
            <ol className="space-y-5">
              {[
                "Pick a topic: operations, casing frameworks, startup models or valuation.",
                "Study it alone during the week.",
                "Teach it back in ten minutes, on a timer.",
                "Take questions from the circle.",
                "Repeat next week with someone else teaching.",
              ].map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="num font-display text-[1.3rem] leading-none text-violet">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[0.92rem] leading-relaxed text-soft">{step}</span>
                </li>
              ))}
            </ol>
            <a href={mind.applyUrl} target="_blank" rel="noopener noreferrer" className="link-line mt-7 inline-flex text-[0.82rem]">
              Request an invitation <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
