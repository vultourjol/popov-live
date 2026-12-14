"use client";

import { useState } from "react";
import { services } from "@/lib/content";
import Reveal from "./Reveal";

export default function Services() {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="bg-[#0a0a0a] px-6 py-28 text-[#f2f2f0] md:px-10 md:py-44">
      <Reveal className="mb-12 flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-white/60 md:mb-20">
        <span>(04)</span>
        <span className="h-px w-12 bg-white/30" />
        <span>Услуги</span>
      </Reveal>

      <div className="grid gap-16 md:grid-cols-12">
        <h2 className="display text-[clamp(3rem,8vw,8rem)] md:col-span-5">
          <Reveal mask>Чем я</Reveal>
          <Reveal mask delay={100}>
            могу быть
          </Reveal>
          <Reveal mask delay={200} className="outline-text">
            полезен
          </Reveal>
        </h2>

        <div className="md:col-span-7">
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={s.title} delay={i * 80} className="border-t border-white/15 last:border-b">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="flex items-baseline gap-6">
                    <span className="text-xs tracking-[0.2em] text-white/40">0{i + 1}</span>
                    <span
                      className={`display text-3xl transition-opacity duration-500 md:text-5xl ${
                        isOpen ? "opacity-100" : "opacity-50"
                      }`}
                    >
                      {s.title}
                    </span>
                  </span>
                  <span
                    className="relative block h-5 w-5 shrink-0 transition-transform duration-500"
                    style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                  >
                    <span className="absolute left-0 top-1/2 h-px w-full bg-white" />
                    <span className="absolute left-1/2 top-0 h-full w-px bg-white" />
                  </span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-700 [transition-timing-function:var(--ease-out)]"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-8 pl-10 text-base leading-relaxed text-white/60 md:pl-14">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
