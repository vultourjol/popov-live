"use client";

import { useRef } from "react";
import { profile } from "@/lib/content";
import { useScrollProgress } from "@/lib/useScrollProgress";
import Reveal from "./Reveal";
import { scrollToTarget } from "@/lib/lenis";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0a0a0a] px-6 pb-8 pt-28 md:px-10"
      style={{ "--p": 0 } as React.CSSProperties}
    >
      {/* Portrait — full-bleed background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-x-0 -top-[10%] h-[120%]"
          style={{ transform: "translateY(calc(var(--p) * 6vh))" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/portrait.jpg"
            alt={`${profile.firstName} ${profile.lastName}`}
            className="h-full w-full object-cover grayscale contrast-125"
            fetchPriority="high"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/40" />
      </div>

      {/* Top meta */}
      <div className="relative z-10 flex items-start justify-between text-[11px] uppercase tracking-[0.25em] text-white/70 md:text-xs">
        <Reveal hero delay={100}>{profile.role}</Reveal>
        <Reveal hero delay={200} className="text-right">
          {profile.city}
        </Reveal>
      </div>

      {/* Name */}
      <div
        className="relative z-10 mix-blend-difference"
        style={{ transform: "translateY(calc(var(--p) * -12vh))" }}
      >
        <h1 className="display text-white">
          <Reveal mask hero delay={150} className="text-[clamp(2rem,6vw,5rem)] tracking-[0.15em]">
            {profile.firstName}
          </Reveal>
          <Reveal mask hero delay={300} className="text-[clamp(4.5rem,25.5vw,26rem)] leading-[0.85]">
            {profile.lastName}
          </Reveal>
        </h1>
      </div>

      {/* Bottom */}
      <div className="relative z-10 mt-6 flex items-end justify-between text-[11px] uppercase tracking-[0.25em] text-white/70 md:text-xs">
        <Reveal hero delay={600} className="max-w-[16rem] leading-relaxed normal-case tracking-normal md:text-sm">
          Истории, которые остаются в тишине после титров.
        </Reveal>
        <Reveal hero delay={700}>
          <button
            onClick={() => scrollToTarget("#about")}
            className="flex items-center gap-3 uppercase tracking-[0.25em]"
          >
            Листайте
            <span className="relative block h-10 w-px overflow-hidden bg-white/20">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[drop_1.8s_ease-in-out_infinite] bg-white" />
            </span>
          </button>
        </Reveal>
      </div>

      <style>{`@keyframes drop{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
