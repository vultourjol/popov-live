"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { nav, profile } from "@/lib/content";
import { scrollToTarget, startScroll, stopScroll } from "@/lib/lenis";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) stopScroll();
    else startScroll();
    return () => startScroll();
  }, [open]);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    // let lenis restart before scrolling
    setTimeout(() => scrollToTarget(href), 60);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-80 flex items-center justify-between bg-[#0a0a0a]/25 px-6 pb-5 pt-[calc(env(safe-area-inset-top)+1.25rem)] text-white backdrop-blur-md md:px-10 md:py-7">
        <a
          href="#top"
          onClick={(e) => go(e, "#top")}
          className="display text-lg tracking-[0.08em] md:text-xl"
          aria-label="В начало"
        >
          {profile.firstName[0]}.{profile.lastName}
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="group flex items-center gap-3 text-xs uppercase tracking-[0.2em]"
          aria-expanded={open}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
        >
          <span>{open ? "Закрыть" : "Меню"}</span>
          <span className="relative block h-3 w-7">
            <span
              className="absolute left-0 h-px w-full bg-white transition-all duration-500"
              style={{
                top: open ? "calc(50% - 0.5px)" : "0",
                transform: open ? "rotate(45deg)" : "none",
              }}
            />
            <span
              className="absolute left-0 h-px w-full bg-white transition-all duration-500"
              style={{
                top: open ? "calc(50% - 0.5px)" : "calc(100% - 1px)",
                transform: open ? "rotate(-45deg)" : "none",
              }}
            />
          </span>
        </button>

        <div
          className="absolute inset-x-0 bottom-0 h-1 origin-left bg-white/70"
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      {/* Fullscreen menu */}
      <div
        className="fixed inset-0 z-70 flex flex-col justify-between gap-8 overflow-y-auto overscroll-contain bg-paper px-6 pb-[calc(env(safe-area-inset-bottom)+2rem)] pt-[calc(env(safe-area-inset-top)+7rem)] text-ink md:px-10 md:pb-8 md:pt-28"
        style={{
          clipPath: open ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
          transition: "clip-path 0.9s var(--ease)",
          pointerEvents: open ? "auto" : "none",
        }}
        aria-hidden={!open}
      >
        <ul className="flex flex-col">
          {nav.map((n, i) => (
            <li key={n.href} className="overflow-hidden border-b border-black/10">
              <a
                href={n.href}
                tabIndex={open ? 0 : -1}
                onClick={(e) => go(e, n.href)}
                className="display group flex items-baseline justify-between py-2 text-[8.5vw] transition-transform duration-700 md:text-[4.2vw]"
                style={{
                  transform: open ? "none" : "translateY(100%)",
                  transitionDelay: open ? `${250 + i * 60}ms` : "0ms",
                  transitionTimingFunction: "var(--ease-out)",
                }}
              >
                <span className="transition-transform duration-500 group-hover:translate-x-4">{n.label}</span>
                <span className="text-sm tracking-[0.2em] opacity-40">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col justify-between gap-6 text-xs uppercase tracking-[0.2em] md:flex-row md:items-end">
          <a href={`mailto:${profile.email}`} className="link-u w-fit">
            {profile.email}
          </a>
          <div className="flex flex-wrap gap-6">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-u">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
