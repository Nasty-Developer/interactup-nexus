import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SectionHead({
  index,
  eyebrow,
  title,
  lede,
  href,
  hrefLabel = "View all",
  align = "left",
}: {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
  href?: string;
  hrefLabel?: string;
  align?: "left" | "split";
}) {
  return (
    <div
      className={`mb-10 flex flex-col gap-6 md:mb-14 ${
        align === "split" ? "md:flex-row md:items-end md:justify-between" : ""
      }`}
    >
      <div className="max-w-[62ch]" data-reveal>
        <p className="eyebrow mb-4">
          {index && <span className="num text-violet">{index}</span>}
          <span>{eyebrow}</span>
        </p>
        <h2 className="h2 text-ink">{title}</h2>
        {lede && <p className="lede mt-4 max-w-[54ch]">{lede}</p>}
      </div>
      {href && (
        <Link href={href} className="link-line shrink-0 self-start text-[0.82rem] font-medium md:self-end">
          {hrefLabel}
          <ArrowUpRight size={15} />
        </Link>
      )}
    </div>
  );
}
