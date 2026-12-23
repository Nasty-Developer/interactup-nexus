import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { footerColumns, site } from "@/content/site";
import { BrandMark } from "@/components/brand-mark";

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-deep">
      <div className="overflow-hidden border-b border-line py-6">
        <div className="marquee" aria-hidden="true">
          {[0, 1].map((i) => (
            <div key={i} className="marquee-track items-center gap-10 pr-10">
              {Array.from({ length: 4 }).map((_, j) => (
                <span key={j} className="flex items-center gap-10">
                  <span className="font-display text-[clamp(1.6rem,3vw,2.6rem)] italic tracking-tight text-ink/80">
                    Accelerating Potential
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-rose" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="block h-9 w-9 text-ink">
              <BrandMark />
            </span>
            <p className="eyebrow">InteractUp · {site.tagline}</p>
          </div>
          <p className="h2 max-w-[18ch] text-ink">
            You don&apos;t have to be great to start.
          </p>
          <p className="mt-4 max-w-[34ch] text-[0.92rem] text-soft">
            A student-led leadership and public speaking community. Free to join, built on peer support.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={site.community} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
              Join the community
              <ArrowUpRight size={14} className="btn-arrow" />
            </a>
            <a href={site.official} target="_blank" rel="noopener noreferrer" className="link-line text-[0.82rem]">
              interactup.in
            </a>
          </div>
        </div>

        {footerColumns.map((col) => (
          <div key={col.title}>
            <p className="eyebrow mb-5">{col.title}</p>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="-my-1 inline-flex min-h-[32px] items-center py-1 text-[0.9rem] text-soft transition-colors hover:text-violet"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-4 py-6 text-[0.72rem] leading-relaxed text-muted md:flex-row md:items-start md:justify-between">
          <p className="max-w-[62ch]">{site.disclaimer}</p>
          <p className="shrink-0 font-label uppercase tracking-[0.14em]">© 2026 InteractUp Community</p>
        </div>
      </div>
    </footer>
  );
}
