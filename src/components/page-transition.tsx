"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * A thin ink curtain that lifts on route changes only.
 *
 * It is driven entirely by a CSS animation whose resting state is off-screen, so
 * it can never be left covering the page: if the animation is blocked, skipped,
 * or the tab is backgrounded mid-way, the element stays translated out of view.
 * It also never runs on the first paint, so a cold load cannot flash a dark
 * full-screen plate before the page appears.
 */
export function PageTransition() {
  const pathname = usePathname();
  const first = useRef(true);
  const [pass, setPass] = useState(0);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const raf = window.requestAnimationFrame(() => setPass((n) => n + 1));
    return () => window.cancelAnimationFrame(raf);
  }, [pathname]);

  if (pass === 0) return null;

  return <div key={pass} aria-hidden="true" className="page-curtain" />;
}
