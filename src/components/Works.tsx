"use client";

import { useEffect, useRef, useState } from "react";
import { works } from "@/lib/content";
import Reveal from "./Reveal";

export default function Works() {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, cx: 0, cy: 0 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    };
    const loop = () => {
      const p = pos.current;
      p.cx += (p.x - p.cx) * 0.12;
      p.cy += (p.y - p.cy) * 0.12;
      if (preview.current) {
        const vx = (p.x - p.cx) * 0.04;
        preview.current.style.transform = `translate3d(${p.cx}px, ${p.cy}px, 0) translate(-50%, -50%) rotate(${Math.max(-8, Math.min(8, vx))}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="works" className="bg-[#0a0a0a] px-6 py-28 text-[#f2f2f0] md:px-10 md:py-44">
      <Reveal className="mb-8 flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-white/60">
        <span>(02)</span>
        <span className="h-px w-12 bg-white/30" />
        <span>Избранные работы</span>
      </Reveal>

      <h2 className="display mb-16 text-[clamp(3.5rem,14vw,14rem)] md:mb-28">
        <Reveal mask>Работы</Reveal>
        <Reveal mask delay={120} className="outline-text">
          2020—2024
        </Reveal>
      </h2>

      <ul onMouseLeave={() => setActive(null)} className="border-t border-white/15">
        {works.map((w, i) => (
          <li key={w.title} className="border-b border-white/15">
            <Reveal delay={i * 60}>
              <a
                href="#contact"
                data-cursor
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group grid items-center gap-4 py-7 transition-opacity duration-500 md:grid-cols-12 md:py-10 ${
                  active !== null && active !== i ? "md:opacity-30" : "opacity-100"
                }`}
              >
                <span className="text-xs tracking-[0.2em] text-white/50 md:col-span-1">0{i + 1}</span>
                <span className="display text-[clamp(2.2rem,6vw,6rem)] transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:translate-x-4 md:col-span-6">
                  {w.title}
                </span>
                <span className="text-sm text-white/60 md:col-span-3">
                  {w.type}
                  <br />
                  <span className="text-white/40">{w.role}</span>
                </span>
                <span className="display text-xl md:col-span-2 md:text-right">{w.year}</span>

                {/* mobile image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={w.image}
                  alt={w.title}
                  loading="lazy"
                  className="mt-2 aspect-video w-full object-cover grayscale md:hidden"
                />
              </a>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Floating preview (desktop) */}
      <div
        ref={preview}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden md:block"
        style={{ willChange: "transform" }}
      >
        <div
          className="relative h-[280px] w-[420px] overflow-hidden bg-black transition-[clip-path,opacity] duration-700 [transition-timing-function:var(--ease-out)]"
          style={{
            clipPath: active !== null ? "inset(0 0 0 0)" : "inset(50% 50% 50% 50%)",
            opacity: active !== null ? 1 : 0,
          }}
        >
          {works.map((w, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={w.title}
              src={w.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover grayscale transition-opacity duration-500"
              style={{ opacity: active === i ? 1 : 0 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
