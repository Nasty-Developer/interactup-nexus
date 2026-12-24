"use client";

import { useEffect, useRef } from "react";

/**
 * Theme-aware pointer: a violet dot with a spring-tracked outer ring.
 * Only activates for fine pointers with motion allowed; the native cursor stays
 * for touch, reduced motion, inputs and any failure, so nothing is ever lost.
 */
export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reduced motion opts out. Otherwise the cursor arms itself on the first real
    // mouse movement and stands down on touch, so touch-first devices never get it
    // and hybrid laptops still do.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const dotEl = dot.current;
    const ringEl = ring.current;
    if (!dotEl || !ringEl) return;

    const root = document.documentElement;

    // Spring state: position, velocity, and a magnetic offset target.
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let scale = 1;
    let targetScale = 1;
    let magnetX = 0;
    let magnetY = 0;
    let magnetTargetX = 0;
    let magnetTargetY = 0;
    let hover: HTMLElement | null = null;
    let overPrism = false;
    let pressed = false;
    let raf = 0;

    const setHover = (el: HTMLElement | null) => {
      hover = el;
      const isPrism = !!el && el.dataset.cursor === "prism";
      overPrism = isPrism;
      const isLink = !!el && (el.dataset.cursor === "link" || el.tagName === "BUTTON");
      targetScale = isPrism ? 1.9 : isLink ? 1.55 : 1;
      ringEl.dataset.state = isPrism ? "prism" : isLink ? "link" : "idle";
    };

    let active = false;
    const activate = () => {
      if (active) return;
      // Touch-first devices keep the native pointer even if they emit stray
      // compatibility mouse events.
      if (navigator.maxTouchPoints > 0 && !window.matchMedia("(any-hover: hover)").matches) return;
      active = true;
      root.classList.add("cursor-on");
      onEnter();
      raf = window.requestAnimationFrame(frame);
    };
    const standDown = () => {
      if (!active) return;
      active = false;
      root.classList.remove("cursor-on");
      onLeave();
      window.cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        standDown();
        return;
      }
      activate();
      x = e.clientX;
      y = e.clientY;
      const node = e.target as Element | null;
      const el =
        node && typeof node.closest === "function"
          ? node.closest<HTMLElement>("a, button, [data-cursor], [role='button']")
          : null;
      if (el !== hover) setHover(el);

      // Magnetic pull: the ring leans toward the centre of the element under it.
      if (el && el.dataset.cursor !== "prism") {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = cx - x;
        const dy = cy - y;
        const dist = Math.hypot(dx, dy);
        const reach = Math.max(r.width, r.height) / 2 + 90;
        if (dist < reach) {
          const pull = 1 - dist / reach;
          magnetTargetX = dx * 0.22 * pull;
          magnetTargetY = dy * 0.22 * pull;
        } else {
          magnetTargetX = 0;
          magnetTargetY = 0;
        }
      } else {
        magnetTargetX = 0;
        magnetTargetY = 0;
      }
    };

    const onDown = () => {
      pressed = true;
      dotEl.dataset.state = "down";
    };
    const onUp = () => {
      pressed = false;
      delete dotEl.dataset.state;
    };
    const onLeave = () => {
      dotEl.style.opacity = "0";
      ringEl.style.opacity = "0";
    };
    const onEnter = () => {
      dotEl.style.opacity = "1";
      ringEl.style.opacity = "1";
    };

    const frame = () => {
      // Dot follows tightly; ring uses a damped spring so it trails elegantly.
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;

      magnetX += (magnetTargetX - magnetX) * 0.12;
      magnetY += (magnetTargetY - magnetY) * 0.12;

      const wanted = pressed ? targetScale * 0.82 : targetScale;
      scale += (wanted - scale) * 0.18;

      dotEl.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${
        pressed ? 0.62 : 1
      })`;
      ringEl.style.transform = `translate3d(${rx + magnetX}px, ${
        ry + magnetY
      }px, 0) translate(-50%, -50%) scale(${scale})`;

      if (overPrism) {
        ringEl.style.setProperty("--spin", `${performance.now() / 26}deg`);
      }

      raf = window.requestAnimationFrame(frame);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("touchstart", standDown, { passive: true });

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("touchstart", standDown);
      standDown();
    };
  }, []);

  return (
    <div className="cursor-layer" aria-hidden="true">
      <div ref={ring} className="cursor-ring" data-state="idle" />
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
