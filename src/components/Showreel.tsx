"use client";

import { useRef } from "react";
import { useScrollProgress } from "@/lib/useScrollProgress";
import Reveal from "./Reveal";

export default function Showreel() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref);

  return (
    <section
      id="showreel"
      ref={ref}
      className="relative h-[170svh] bg-[#0a0a0a] text-[#f2f2f0]"
      style={{ "--p": 0 } as React.CSSProperties}
    >
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        {/* expanding frame: p 0.2 → 0.6 */}
        <div
          className="absolute inset-0"
          style={{
            clipPath:
              "inset(calc(clamp(0, 1 - (var(--p) - 0.36) * 4, 1) * 22%) calc(clamp(0, 1 - (var(--p) - 0.36) * 4, 1) * 28%))",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/work-1.jpg"
            alt="Showreel"
            loading="lazy"
            className="h-full w-full object-cover grayscale"
            style={{ transform: "scale(calc(1.35 - var(--p) * 0.3))" }}
          />
          <div className="absolute inset-0 bg-black/35" />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-8 text-center mix-blend-difference">
          <Reveal className="text-xs uppercase tracking-[0.3em] text-white">(03) Showreel</Reveal>
          <h2 className="display text-[clamp(4rem,17vw,18rem)] text-white">
            <Reveal mask>2025</Reveal>
          </h2>
        </div>

        <a
          href="https://vimeo.com"
          target="_blank"
          rel="noreferrer"
          data-cursor
          className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-4 border border-white/60 px-6 py-3 text-xs uppercase tracking-[0.25em] text-white backdrop-blur-sm transition-colors duration-500 hover:bg-white hover:text-black"
        >
          <span className="block h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-current" />
          Смотреть
        </a>
      </div>
    </section>
  );
}
