"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The supplied prism sequence, played on one persistent canvas.
 *
 * Rendering rules that keep it flicker-free:
 * - every frame of a theme is fetched and decoded before playback starts
 * - exactly one frame is composited per tick, never a cross-fade of two
 *   (blending two alpha frames double-exposes the glow and reads as flicker)
 * - the canvas is never cleared without a frame being drawn in the same tick
 * - frame selection is time-based, so a slow device drops frames instead of
 *   slowing the loop down
 */

const FRAME_COUNT = 30;
// The supplied Muse render is 30 frames at 10 fps (3.0s loop). Playing the same
// frames faster compresses the glow pulse and reads as flicker, so match the source.
const FPS = 10;
const FRAME_MS = 1000 / FPS;
const ASPECT = 860 / 757;

type Theme = "light" | "dark";

const src = (theme: Theme, i: number) =>
  `/animations/prism/${theme}/frame-${String(i + 1).padStart(3, "0")}.webp`;

export function PrismHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<Record<Theme, HTMLImageElement[] | null>>({ light: null, dark: null });
  const wantRef = useRef<Theme>("light");
  const drawThemeRef = useRef<Theme>("light");
  const clockRef = useRef(0);
  const lastIndexRef = useRef(-1);
  const rafRef = useRef(0);
  const lastTsRef = useRef(0);
  const paintedRef = useRef(false);
  const reduceRef = useRef(false);
  const [poster, setPoster] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  /* --------------------------------------------------------------- loading */
  const loadTheme = useCallback(async (theme: Theme) => {
    if (framesRef.current[theme]) return;
    const images = Array.from({ length: FRAME_COUNT }, (_, i) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src(theme, i);
      return img;
    });
    const results = await Promise.allSettled(images.map((img) => img.decode()));
    const decoded = results.filter((r) => r.status === "fulfilled").length;
    if (decoded === FRAME_COUNT) framesRef.current[theme] = images;
    else framesRef.current[theme] = images.filter((_, i) => results[i].status === "fulfilled");
  }, []);

  /* -------------------------------------------------------------- painting */
  const paint = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const frames = framesRef.current[drawThemeRef.current];
    if (!canvas || !frames || frames.length === 0) return false;
    const img = frames[Math.min(index, frames.length - 1)];
    if (!img || !img.complete || img.naturalWidth === 0) return false;

    const ctx = canvas.getContext("2d");
    if (!ctx) return false;

    // Clear and draw inside one synchronous tick: the canvas is never blank
    // between paints because nothing else is rendered in between.
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    lastIndexRef.current = index;
    paintedRef.current = true;
    return true;
  }, []);

  /* ---------------------------------------------------------------- sizing */
  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.width / ASPECT * dpr);
    if (canvas.width === w && canvas.height === h) return;
    canvas.width = w;
    canvas.height = h;
    // Repaint immediately after a resize so no blank frame is ever shown.
    paint(Math.max(lastIndexRef.current, 0));
  }, [paint]);

  /* ------------------------------------------------------------- main loop */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const theme: Theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    wantRef.current = theme;
    drawThemeRef.current = theme;

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let cancelled = false;

    const tick = (ts: number) => {
      if (cancelled) return;
      const last = lastTsRef.current || ts;
      const dt = Math.min(ts - last, 250); // ignore long gaps (tab hidden)
      lastTsRef.current = ts;
      clockRef.current += dt;

      const index = Math.floor(clockRef.current / FRAME_MS) % FRAME_COUNT;
      if (index !== lastIndexRef.current) paint(index);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (cancelled || reduceRef.current) return;
      cancelAnimationFrame(rafRef.current);
      lastTsRef.current = 0;
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const boot = window.requestAnimationFrame(() => setPoster(theme));

    // Playback only begins once every frame of the active theme is decoded.
    loadTheme(theme).then(() => {
      if (cancelled) return;
      if (reduceRef.current) {
        paint(0);
        setReady(true);
        return;
      }
      paint(Math.max(lastIndexRef.current, 0));
      setReady(true);
      start();
    });

    // The other theme is fetched quietly once the first is on screen.
    const idle = window.setTimeout(() => {
      void loadTheme(theme === "light" ? "dark" : "light");
    }, 2500);

    /* theme switching: swap only when the target theme is fully decoded */
    const observer = new MutationObserver(() => {
      const next: Theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      if (next === wantRef.current) return;
      wantRef.current = next;
      const apply = () => {
        if (cancelled || !framesRef.current[next]) return;
        drawThemeRef.current = next;
        setPoster(next);
        paint(Math.floor(clockRef.current / FRAME_MS) % FRAME_COUNT);
        start();
      };
      if (framesRef.current[next]) apply();
      else loadTheme(next).then(apply);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        cancelAnimationFrame(rafRef.current);
      } else if (!reduceRef.current) {
        lastTsRef.current = 0;
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafRef.current);
      cancelAnimationFrame(boot);
      window.clearTimeout(idle);
      ro.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [loadTheme, paint, resize]);

  return (
    <div className="relative h-full w-full" data-cursor="prism">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/animations/prism/${poster}/prism-${poster}-poster.webp`}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain transition-opacity duration-500"
        style={{ opacity: ready ? 0 : 1 }}
      />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="InteractUp prism, a slowly turning crystal that represents accelerating potential"
        className="relative h-full w-full object-contain transition-opacity duration-500"
        style={{ opacity: ready ? 1 : 0 }}
      />
    </div>
  );
}
