import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, Check, IndianRupee, Users } from "lucide-react";
import { categories, getInitiative, initiatives } from "@/content/initiatives";
import { InitiativeTicket } from "@/components/initiative-ticket";
import { siteUrl } from "@/lib/utils";

export function generateStaticParams() {
  return initiatives.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const initiative = getInitiative(slug);
  if (!initiative) return { title: "Programme not found" };
  return {
    title: initiative.name,
    description: initiative.summary,
    alternates: { canonical: `/initiatives/${initiative.slug}` },
    openGraph: { title: `${initiative.name} · InteractUp`, description: initiative.summary },
  };
}

export default async function InitiativePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const initiative = getInitiative(slug);
  if (!initiative) notFound();

  const related = initiatives.filter((i) => i.slug !== initiative.slug && i.categories.some((c) => initiative.categories.includes(c))).slice(0, 3);
  const tagClass = initiative.costType === "paid" ? "tag-paid" : initiative.costType === "invite" ? "tag-invite" : "tag-free";

  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: initiative.name,
    description: initiative.detail,
    url: `${siteUrl}/initiatives/${initiative.slug}`,
    provider: { "@type": "EducationalOrganization", name: "InteractUp", sameAs: "https://www.interactup.in/" },
    offers: {
      "@type": "Offer",
      category: initiative.costType === "paid" ? "Paid" : "Free",
      price: initiative.costType === "paid" ? "2500" : "0",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: initiative.applyUrl,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="relative overflow-hidden border-b border-line">
        <div className="hero-glow opacity-50" aria-hidden="true" />
        <div className="wrap relative py-12 md:py-16">
          <Link href="/initiatives" className="link-line mb-8 inline-flex text-[0.78rem] text-muted">
            <ArrowLeft size={14} /> All initiatives
          </Link>
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
            <div>
              <div className="mb-5 flex flex-wrap gap-2">
                {initiative.categories.map((c) => (
                  <span key={c} className="chip">
                    {categories.find((x) => x.key === c)?.label}
                  </span>
                ))}
                <span className={`chip ${tagClass}`}>{initiative.cost}</span>
              </div>
              <h1 className="h1 rise text-ink">{initiative.name}</h1>
              <p className="lede rise mt-5 max-w-[52ch]" style={{ ["--d" as string]: "90ms" }}>
                {initiative.summary}
              </p>
              <div className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <CalendarDays size={16} className="mt-0.5 shrink-0 text-violet" />
                  <div>
                    <p className="text-[0.76rem] uppercase tracking-[0.16em] text-muted">Cadence</p>
                    <p className="text-[0.9rem] text-ink">{initiative.cadence}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Users size={16} className="mt-0.5 shrink-0 text-violet" />
                  <div>
                    <p className="text-[0.76rem] uppercase tracking-[0.16em] text-muted">Who it suits</p>
                    <p className="text-[0.9rem] text-ink">{initiative.categories.map((c) => categories.find((x) => x.key === c)?.label).slice(0, 2).join(", ")}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <IndianRupee size={16} className="mt-0.5 shrink-0 text-violet" />
                  <div>
                    <p className="text-[0.76rem] uppercase tracking-[0.16em] text-muted">Cost</p>
                    <p className="text-[0.9rem] text-ink">{initiative.cost}</p>
                  </div>
                </div>
              </div>
            </div>

            <aside className="rounded-[16px] border border-line bg-raised p-6 lg:sticky lg:top-24">
              <p className="eyebrow mb-4">Apply directly</p>
              <p className="text-[0.9rem] leading-relaxed text-soft">
                This opens InteractUp&apos;s official {initiative.applyType === "form" ? "Google Form" : initiative.applyType === "whatsapp" ? "WhatsApp chat" : initiative.applyType === "linkedin" ? "LinkedIn page" : "WhatsApp community"} in a new tab.
              </p>
              <a href={initiative.applyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-5 w-full">
                {initiative.applyLabel}
                <ArrowUpRight size={15} className="btn-arrow" />
              </a>
              <p className="mt-4 text-[0.78rem] leading-relaxed text-muted">
                {initiative.costType === "paid"
                  ? "Paid programme. Confirm the current fee and deliverables with InteractUp before paying."
                  : "Free to apply. InteractUp reviews each application directly."}
              </p>
              {initiative.caveat && (
                <p className="mt-4 rounded-lg border border-line bg-paper px-3 py-2 text-[0.76rem] leading-relaxed text-muted">
                  {initiative.caveat}
                </p>
              )}
              {initiative.trainers && (
                <p className="mt-4 border-t border-line pt-4 text-[0.78rem] text-soft">
                  Led by {initiative.trainers.join(", ")}
                </p>
              )}
            </aside>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="prose-editorial">
            <p className="eyebrow mb-4">How it works</p>
            <p className="text-[1.05rem] leading-relaxed text-ink">{initiative.detail}</p>
            <h2 className="h3 mt-10 text-ink">What you get</h2>
            <ul className="mt-4 space-y-2.5">
              {initiative.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-[0.94rem] text-soft">
                  <Check size={16} className="mt-1 shrink-0 text-emerald" />
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[0.78rem] leading-relaxed text-muted">
              Programme description reproduced from InteractUp&apos;s published material. Cadence and
              inclusions are set by InteractUp and can change between batches.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4">Also worth a look</p>
            <div className="flex flex-col gap-3">
              {related.map((r) => (
                <InitiativeTicket key={r.slug} initiative={r} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
