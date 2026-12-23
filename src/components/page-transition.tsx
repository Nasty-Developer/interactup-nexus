"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** A thin ink curtain that lifts on each route change. 500ms, reduced-motion aware. */
export function PageTransition() {
  const pathname = usePathname();
  const [lifted, setLifted] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Deferred so the curtain never sets state during the same commit as the route change.
    const raf = window.requestAnimationFrame(() => setLifted(false));
    const t = window.setTimeout(() => setLifted(true), 80);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[65] bg-ink transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{ transform: lifted ? "translateY(-101%)" : "translateY(0)" }}
    />
  );
}
