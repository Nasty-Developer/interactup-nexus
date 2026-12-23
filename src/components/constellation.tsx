"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { initiatives } from "@/content/initiatives";
import { buildNetworkLayout } from "@/lib/network-layout";

const ConstellationCanvas = dynamic(() => import("@/components/constellation-canvas"), { ssr: false });

const LAYOUT = buildNetworkLayout(initiatives.length);
const COUNT = initiatives.length;

function FallbackConstellation({
  hovered,
  onHover,
  onSelect,
}: {
  hovered: number | null;
  onHover: (i: number | null) => void;
  onSelect: (i: number) => void;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className="h-full w-full"
      role="img"
      aria-label={`A network of ${COUNT} InteractUp programmes`}
    >
      <g stroke="currentColor" className="text-violet/30" strokeWidth="0.22" vectorEffect="non-scaling-stroke">
        {LAYOUT.links.map(([a, b], i) => (
          <line
            key={i}
            x1={LAYOUT.points2d[a][0]}
            y1={LAYOUT.points2d[a][1]}
            x2={LAYOUT.points2d[b][0]}
            y2={LAYOUT.points2d[b][1]}
            stroke={hovered === a || hovered === b ? "currentColor" : undefined}
            className={hovered === a || hovered === b ? "text-violet" : undefined}
            opacity={hovered === a || hovered === b ? 0.85 : 0.4}
          />
        ))}
      </g>
      {LAYOUT.points2d.map(([x, y], i) => (
        <g
          key={i}
          onPointerEnter={() => onHover(i)}
          onPointerLeave={() => onHover(null)}
          onClick={() => onSelect(i)}
          className="cursor-pointer"
        >
          <title>{initiatives[i].name}</title>
          <circle cx={x} cy={y} r={hovered === i ? 5.6 : 3.6} className="fill-violet/10 transition-all duration-300" />
          <circle
            cx={x}
            cy={y}
            r={hovered === i ? 1.9 : 1.15}
            className="fill-violet transition-all duration-300"
          >
            <animate attributeName="opacity" values="0.55;1;0.55" dur={`${5 + (i % 4)}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
    </svg>
  );
}

export function Constellation() {
  const router = useRouter();
  const [mode, setMode] = useState<"fallback" | "canvas">("fallback");
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || window.innerWidth < 1024) return;
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (!gl) return;
    // The WebGL layer is an enhancement: it loads after the SVG has already painted.
    const id = window.setTimeout(() => setMode("canvas"), 320);
    return () => window.clearTimeout(id);
  }, []);

  const active = hovered !== null ? initiatives[hovered] : null;
  const go = (i: number) => router.push(`/initiatives/${initiatives[i].slug}`);

  return (
    <div className="relative h-full w-full">
      <div className={`absolute inset-0 p-6 transition-opacity duration-700 ${mode === "canvas" ? "opacity-40" : "opacity-90"}`}>
        <FallbackConstellation hovered={hovered} onHover={setHovered} onSelect={go} />
      </div>
      {mode === "canvas" && (
        <div className="absolute inset-0">
          <ConstellationCanvas hovered={hovered} onHover={setHovered} onSelect={go} />
        </div>
      )}

      <div
        aria-live="polite"
        className={`pointer-events-none absolute bottom-16 left-4 right-4 transition-all duration-500 ${
          active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {active && (
          <div className="pointer-events-auto inline-flex max-w-full items-center gap-3 rounded-full border border-line bg-raised/90 px-4 py-2 backdrop-blur">
            <span className="h-2 w-2 shrink-0 rounded-full bg-violet" />
            <span className="truncate text-[0.82rem] text-ink">{active.name}</span>
            <span className="hidden text-[0.8rem] text-muted sm:inline">{active.cadence}</span>
            <ArrowUpRight size={13} className="shrink-0 text-muted" aria-hidden="true" />
          </div>
        )}
      </div>

      <details className="group absolute bottom-2 left-4 right-4">
        <summary className="cursor-pointer list-none text-[0.72rem] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink">
          {mode === "canvas" ? "Move your pointer · click a node" : `${COUNT} programmes`}
          <span className="ml-2 text-[0.62rem] normal-case tracking-normal text-muted/70 group-open:hidden">
            · or list them
          </span>
        </summary>
        <ul className="mt-2 flex max-h-[120px] flex-wrap gap-1.5 overflow-y-auto">
          {initiatives.map((item) => (
            <li key={item.slug}>
              <button
                type="button"
                onClick={() => router.push(`/initiatives/${item.slug}`)}
                onPointerEnter={() => setHovered(initiatives.indexOf(item))}
                onPointerLeave={() => setHovered(null)}
                className="rounded-full border border-line px-2.5 py-1 text-[0.7rem] text-soft transition-colors hover:border-ink hover:text-ink"
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
