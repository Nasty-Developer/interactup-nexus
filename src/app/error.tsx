"use client";

import Link from "next/link";
import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

/**
 * Route error boundary. Static pages rarely reach this, but a client component
 * throwing during hydration should still leave the visitor with a way forward.
 */
export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Keep the message in the console for debugging without shipping it to users.
    console.error(error);
  }, [error]);

  return (
    <section className="section">
      <div className="wrap max-w-[640px]">
        <p className="eyebrow mb-4">Something broke</p>
        <h1 className="h1 text-ink">That part did not load.</h1>
        <p className="lede mt-5">
          The rest of the site is still here. Try again, or go back to the programmes. No data was lost
          because this site does not store any of yours on a server.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn btn-solid">
            <RotateCcw size={14} aria-hidden="true" /> Try again
          </button>
          <Link href="/initiatives" className="btn">
            Browse programmes
          </Link>
        </div>
      </div>
    </section>
  );
}
