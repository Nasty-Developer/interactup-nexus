"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation, site } from "@/content/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { BrandMark } from "@/components/brand-mark";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const raf = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Adjust state during render when the route changes: the documented pattern,
  // and it avoids an effect that would trigger a second render pass.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    document.documentElement.classList.toggle("no-scroll", mobile);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("no-scroll");
    };
  }, [mobile]);

  const hoverOpen = (label: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const hoverClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 140);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || open
          ? "border-b border-line bg-paper/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3">
          <span className="block h-9 w-9 shrink-0 transition-[transform,filter] duration-500 ease-out group-hover:scale-[1.06] group-hover:drop-shadow-[0_0_14px_rgba(91,33,182,0.3)] sm:h-11 sm:w-11">
            <BrandMark className="text-ink" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-label text-[0.82rem] font-bold tracking-[0.18em] text-ink transition-[letter-spacing] duration-500 group-hover:tracking-[0.22em]">
              INTERACTUP
            </span>
            <span className="mt-1 font-label text-[0.53rem] font-medium tracking-[0.24em] text-muted uppercase">
              {site.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary" onMouseLeave={hoverClose}>
          {navigation.map((group) =>
            group.items ? (
              <div key={group.label} className="relative" onMouseEnter={() => hoverOpen(group.label)}>
                <button
                  type="button"
                  aria-expanded={open === group.label}
                  aria-controls={`panel-${group.label}`}
                  onClick={() => setOpen(open === group.label ? null : group.label)}
                  onFocus={() => hoverOpen(group.label)}
                  className={`rounded-full px-3.5 py-2 font-label text-[0.77rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    open === group.label ? "text-violet" : "text-soft hover:text-ink"
                  }`}
                >
                  {group.label}
                </button>
                <div
                  id={`panel-${group.label}`}
                  className={`absolute left-0 top-full w-[330px] origin-top border border-line bg-raised p-2 shadow-[var(--shadow-lift)] transition-all duration-300 ${
                    open === group.label
                      ? "pointer-events-auto visible translate-y-0 opacity-100"
                      : "pointer-events-none invisible -translate-y-1 opacity-0"
                  }`}
                  style={{ borderRadius: 12 }}
                >
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group/item flex items-start justify-between gap-4 rounded-lg px-3 py-3 transition-colors hover:bg-deep"
                    >
                      <span>
                        <span className="block text-[0.95rem] font-medium text-ink">{item.label}</span>
                        {item.note && <span className="mt-0.5 block text-[0.76rem] text-muted">{item.note}</span>}
                      </span>
                      <ArrowUpRight size={15} className="mt-1 shrink-0 text-muted transition-transform duration-300 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5" />
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={group.label}
                href={group.href ?? "/"}
                className={`rounded-full px-3.5 py-2 font-label text-[0.77rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
                  pathname === group.href ? "text-violet" : "text-soft hover:text-ink"
                }`}
              >
                {group.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <Link href="/community/circles" className="btn btn-solid btn-sm hidden md:inline-flex">
            Find your circle
            <ArrowUpRight size={14} className="btn-arrow" />
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line lg:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile((v) => !v)}
          >
            {mobile ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-line bg-paper transition-all duration-300 lg:hidden ${
          mobile
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="wrap flex flex-col gap-8 py-8">
          {navigation.map((group) => (
            <div key={group.label}>
              {group.items ? (
                <>
                  <p className="eyebrow mb-3">{group.label}</p>
                  <ul className="flex flex-col">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                          <span className="h3">{item.label}</span>
                          <ArrowUpRight size={16} className="shrink-0 text-muted" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link href={group.href ?? "/"} className="flex items-center justify-between border-b border-line py-4">
                  <span className="h3">{group.label}</span>
                  <ArrowUpRight size={16} className="text-muted" />
                </Link>
              )}
            </div>
          ))}
          <div className="flex items-center justify-between gap-4 pt-2">
            <Link href="/portal" className="btn btn-solid">
              Application portal
              <ArrowUpRight size={14} className="btn-arrow" />
            </Link>
            <ThemeToggle compact />
          </div>
        </div>
      </div>
    </header>
  );
}
