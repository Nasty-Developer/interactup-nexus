"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll-scrubbed manifesto. Words lift from 18% to full ink as the section
 * passes the viewport. Falls back to static text without JS or with reduced motion.
 */
export function Manifesto({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // The scrub is a desktop flourish. On phones it costs a 70 KB GSAP parse and a
    // ScrollTrigger instance for an effect nobody sees at that width, so the words
    // simply stay at full ink.
    const smallScreen = window.matchMedia("(max-width: 767px)").matches;
    if (smallScreen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.querySelectorAll<HTMLElement>("span").forEach((s) => (s.style.opacity = "1"));
      return;
    }
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    const boot = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const spans = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("span"));
        gsap.fromTo(
          spans,
          { opacity: 0.55 },
          {
            opacity: 1,
            stagger: 0.35,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 78%",
              end: "bottom 45%",
              scrub: true,
            },
          },
        );
      }, el);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          void boot();
        }
      },
      { rootMargin: "320px 0px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <p ref={ref} className="display text-ink">
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block">
          {w}
          {i < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
}
