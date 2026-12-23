/**
 * Route-level loading state. Every page is statically prerendered, so this only
 * appears if a navigation is genuinely slow. It is a skeleton, not a spinner,
 * and it animates nothing when the user prefers reduced motion.
 */
export default function Loading() {
  return (
    <div className="wrap py-20" aria-busy="true" aria-live="polite">
      <p className="eyebrow mb-6">Loading</p>
      <div className="h-[clamp(2.4rem,6vw,4.2rem)] w-[min(560px,80%)] rounded-[6px] bg-deep" />
      <div className="mt-6 h-4 w-[min(420px,70%)] rounded bg-deep" />
      <div className="mt-3 h-4 w-[min(340px,60%)] rounded bg-deep" />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-[132px] rounded-[14px] border border-line bg-raised" />
        ))}
      </div>
      <span className="sr-only">Loading the page</span>
    </div>
  );
}
