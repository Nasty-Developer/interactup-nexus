"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One client island for the site's ambient motion:
 * - IntersectionObserver reveals for [data-reveal]
 * - magnetic pointer offset for [data-magnetic] (fine pointers only)
 * - scroll progress custom property
 * All of it is skipped when the user prefers reduced motion.
 */
export function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (reduce) {
      nodes.forEach((n) => n.classList.add("is-in"));
      return;
    }

    const inView = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.94 && r.bottom > 0;
    };

    // Anything already on screen is shown immediately, with no dependency on JS timing.
    const rest: HTMLElement[] = [];
    nodes.forEach((n) => (inView(n) ? n.classList.add("is-in") : rest.push(n)));

    document.documentElement.classList.add("anim");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    rest.forEach((n) => io.observe(n));

    // Safety net: if the observer never fires (throttled tab, blocked paint),
    // anything that is on screen is shown anyway. Below-fold reveals still work.
    const recheck = () => {
      nodes.forEach((n) => {
        if (!n.classList.contains("is-in") && inView(n)) n.classList.add("is-in");
      });
    };
    window.addEventListener("load", recheck);
    const safety = window.setTimeout(recheck, 1500);

    return () => {
      io.disconnect();
      window.removeEventListener("load", recheck);
      window.clearTimeout(safety);
    };
  }, [pathname]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce) return;

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        document.documentElement.style.setProperty("--p", p.toFixed(4));
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const magnets = fine ? Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]")) : [];
    const cleanups: (() => void)[] = [];
    magnets.forEach((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / r.width;
        const y = (e.clientY - (r.top + r.height / 2)) / r.height;
        el.style.transform = `translate(${(x * 7).toFixed(2)}px, ${(y * 5).toFixed(2)}px)`;
      };
      const leave = () => {
        el.style.transform = "";
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return <div className="scroll-progress" aria-hidden="true" />;
}
