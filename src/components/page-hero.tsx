export function PageHero({
  eyebrow,
  title,
  lede,
  meta,
  aside,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
  meta?: { label: string; value: string }[];
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="hero-glow opacity-60" aria-hidden="true" />
      <div className="wrap relative grid gap-10 py-14 md:py-20 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
        <div>
          <p className="eyebrow rise mb-5">{eyebrow}</p>
          <h1 className="h1 rise text-ink" style={{ ["--d" as string]: "80ms" }}>
            {title}
          </h1>
          {lede && (
            <p className="lede rise mt-6 max-w-[56ch]" style={{ ["--d" as string]: "160ms" }}>
              {lede}
            </p>
          )}
          {meta && (
            <dl className="rise mt-9 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-5" style={{ ["--d" as string]: "220ms" }}>
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="text-[0.76rem] uppercase tracking-[0.16em] text-muted">{m.label}</dt>
                  <dd className="mt-1 text-[0.95rem] text-ink">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        {aside && <div className="rise" style={{ ["--d" as string]: "260ms" }}>{aside}</div>}
      </div>
    </section>
  );
}
