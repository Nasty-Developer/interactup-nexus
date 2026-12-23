"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import { gallery, galleryCategories, type GalleryCategory } from "@/content/gallery";

export function GalleryGrid() {
  const [cat, setCat] = useState<GalleryCategory | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const items = useMemo(() => (cat === "all" ? gallery : gallery.filter((g) => g.category === cat)), [cat]);
  const active = openIndex !== null ? items[openIndex] : null;

  const close = useCallback(() => {
    setOpenIndex(null);
    triggerRef.current?.focus();
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setOpenIndex((i) => {
        if (i === null) return i;
        return (i + dir + items.length) % items.length;
      });
    },
    [items.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [openIndex, close, step]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {galleryCategories.map((c) => (
            <button
              key={c.key}
              type="button"
              className="chip"
              aria-pressed={cat === c.key}
              onClick={() => {
                setCat(c.key);
                setOpenIndex(null);
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
        <p className="text-[0.8rem] uppercase tracking-[0.14em] text-muted" aria-live="polite">
          {items.length} session{items.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={(e) => {
              triggerRef.current = e.currentTarget;
              setOpenIndex(i);
            }}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-[12px] border border-line bg-raised text-left"
          >
            <div className={`relative ${item.aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
              <Image
                src={item.poster}
                alt={`${item.title} poster from the InteractUp archive`}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 420px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading={i < 3 ? "eager" : "lazy"}
              />
              {item.type === "video" && (
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur">
                  <Play size={13} fill="currentColor" />
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4 pt-12">
                <p className="text-[0.76rem] uppercase tracking-[0.16em] text-white/65">
                  {galleryCategories.find((c) => c.key === item.category)?.label}
                </p>
                <p className="mt-1 text-[0.92rem] leading-snug text-white">{item.title}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="relative flex max-h-[92vh] w-full max-w-[1000px] flex-col overflow-hidden rounded-[14px] bg-paper">
            <div className="flex items-start justify-between gap-4 border-b border-line p-4">
              <div>
                <p className="text-[0.76rem] uppercase tracking-[0.16em] text-muted">
                  {galleryCategories.find((c) => c.key === active.category)?.label}
                </p>
                <h3 className="mt-1 text-[1rem] text-ink">{active.title}</h3>
              </div>
              <button ref={closeRef} type="button" onClick={close} aria-label="Close preview" className="rounded-full border border-line p-2 text-ink hover:bg-deep">
                <X size={16} />
              </button>
            </div>

            <div className="relative min-h-0 flex-1 bg-black">
              {active.type === "video" && active.videoUrl ? (
                <video
                  key={active.id}
                  controls
                  autoPlay
                  playsInline
                  preload="none"
                  poster={active.poster}
                  className="max-h-[64vh] w-full"
                >
                  <source src={active.videoUrl} type="video/mp4" />
                  Your browser cannot play this clip.
                </video>
              ) : (
                <div className="relative mx-auto h-[64vh] w-full">
                  <Image src={active.poster} alt={`${active.title} poster`} fill sizes="1000px" className="object-contain" />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line p-4">
              <p className="max-w-[60ch] text-[0.84rem] leading-relaxed text-soft">{active.description}</p>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => step(-1)} aria-label="Previous item" className="rounded-full border border-line p-2 hover:bg-deep">
                  <ArrowLeft size={15} />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next item" className="rounded-full border border-line p-2 hover:bg-deep">
                  <ArrowRight size={15} />
                </button>
                {active.type === "video" && active.videoUrl && (
                  <a href={active.videoUrl} target="_blank" rel="noopener noreferrer" className="link-line ml-2 text-[0.76rem]">
                    Original <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
