"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The supplied 30-frame prism sequence, played as a seamless loop.
 *
 * - Both themes share one clock, so switching theme never restarts the motion.
 * - Frames stream in: the first six start the loop, the rest follow.
 * - The other theme is fetched when the browser is idle.
 * - A static poster sits underneath as the instant paint and the failure fallback.
 */

const FRAME_COUNT = 30;
const LOOP_MS = 4200;
const FIRST_BATCH = 6;
const CONCURRENCY = 6;

type Theme = "light" | "dark";

const frameSrc = (theme: Theme, index: number) =>
  `/animations/prism/${theme}/frame-${String(index + 1).padStart(3, "0")}.webp`;

const posterSrc = (theme: Theme) => `/animations/prism/${theme}/prism-${theme}-poster.webp`;

export function PrismHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const images = useRef<Record<Theme, (HTMLImageElement | undefined)[]>>({
    light: new Array(FRAME_COUNT),
    dark: new Array(FRAME_COUNT),
  });
  const started = useRef<Record<Theme, boolean>>({ light: false, dark: false });
  const drawTheme = useRef<Theme>("light");
  const wantTheme = useRef<Theme>("light");
  const clock = useRef(0);
  const raf = useRef(0);
  const reduce = useRef(false);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const painted = useRef(false);
  const [poster, setPoster] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  /* ---------------------------------------------------------------- loading */
  const loadTheme = useCallback((theme: Theme) => {
    const list = images.current[theme];
    if (started.current[theme]) return Promise.resolve();
    started.current[theme] = true;

    let cursor = 0;
    const worker = async () => {
      while (cursor < FRAME_COUNT) {
        const index = cursor++;
        if (list[index]) continue;
        await new Promise<void>((resolve) => {
          const img = new Image();
          img.decoding = "async";
          img.onload = () => {
            list[index] = img;
            if (theme === wantTheme.current && !painted.current && index < FIRST_BATCH) setReady(true);
            resolve();
          };
          img.onerror = () => resolve();
          img.src = frameSrc(theme, index);
        });
      }
    };
    return Promise.all(Array.from({ length: CONCURRENCY }, worker)).then(() => undefined);
  }, []);

  /* ----------------------------------------------------------------- drawing */
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    if (!w || !h) return;

    const theme = drawTheme.current;
    const list = images.current[theme];
    const index = (clock.current / LOOP_MS) % 1;
    const scaled = index * FRAME_COUNT;
    const base = Math.floor(scaled) % FRAME_COUNT;
    const blend = scaled - Math.floor(scaled);
    const a = list[base];
    const b = list[(base + 1) % FRAME_COUNT];

    ctx.clearRect(0, 0, w, h);
    if (a) {
      ctx.globalAlpha = 1;
      ctx.drawImage(a, 0, 0, w, h);
      if (b && blend > 0.001) {
        ctx.globalAlpha = blend;
        ctx.drawImage(b, 0, 0, w, h);
        ctx.globalAlpha = 1;
      }
      if (!painted.current) {
        painted.current = true;
        setReady(true);
      }
    }

    // Gentle parallax, never more than a few pixels.
    const p = pointer.current;
    p.x += (p.tx - p.x) * 0.06;
    p.y += (p.ty - p.y) * 0.06;
    wrap.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0) scale(${(1 + Math.abs(p.x) / 900).toFixed(4)})`;

  }, []);

  /* ------------------------------------------------------------------ sizing */
  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2, 860 / box.width);
    canvas.width = Math.round(box.width * Math.max(dpr, 1));
    canvas.height = Math.round(box.height * Math.max(dpr, 1));
    if (reduce.current) draw();
  }, [draw]);

  /* ------------------------------------------------------------------ effects */
  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tick = () => {
      clock.current += 16.7;
      draw();
      raf.current = requestAnimationFrame(tick);
    };
    const start = () => {
      clock.current = 0;
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(tick);
    };

    resize();
    const theme: Theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    wantTheme.current = theme;
    drawTheme.current = theme;

    // Frames start downloading immediately, while the intro overlay is still up.
    loadTheme(theme).then(() => {
      // Reduced motion: paint the first frame once, then hold it.
      if (reduce.current && !painted.current) draw();
    });

    const ro = new ResizeObserver(() => resize());
    if (canvasRef.current) ro.observe(canvasRef.current);

    const boot = window.requestAnimationFrame(() => {
      setPoster(theme);
      if (!reduce.current) start();
      else draw();
    });

    const onMove = (event: PointerEvent) => {
      if (reduce.current || event.pointerType === "touch") return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointer.current.tx = ((event.clientX - w / 2) / w) * 14;
      pointer.current.ty = ((event.clientY - h / 2) / h) * 10;
    };
    const onScroll = () => {
      if (reduce.current) return;
      pointer.current.ty = Math.max(-18, Math.min(18, -window.scrollY * 0.04));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const mo = new MutationObserver(() => {
      const next: Theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      if (next === wantTheme.current) return;
      wantTheme.current = next;
      setPoster(next);
      loadTheme(next).then(() => {
        // Swap only once the new sequence can draw, so the prism never blinks.
        if (wantTheme.current === next) drawTheme.current = next;
      });
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const idle = window.setTimeout(() => loadTheme(theme === "light" ? "dark" : "light"), 2600);

    return () => {
      cancelAnimationFrame(raf.current);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(boot);
      clearTimeout(idle);
    };
  }, [draw, loadTheme, resize]);

  return (
    <div className="relative h-full w-full" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={posterSrc(poster)}
        alt=""
        width={860}
        height={757}
        className="absolute inset-0 h-full w-full object-contain transition-opacity duration-700"
        style={{ opacity: ready ? 0 : 1 }}
        fetchPriority="high"
        decoding="async"
      />
      <div ref={wrapRef} className="absolute inset-0 will-change-transform">
        <canvas
          ref={canvasRef}
          className="h-full w-full transition-opacity duration-700"
          style={{ opacity: ready ? 1 : 0 }}
        />
      </div>
    </div>
  );
}
