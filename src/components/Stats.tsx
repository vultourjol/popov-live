"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/content";
import Reveal from "./Reveal";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1800;
        const tick = (now: number) => {
          const t = Math.min((now - start) / dur, 1);
          setN(Math.round((1 - Math.pow(1 - t, 4)) * value));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="bg-[#f2f2f0] px-6 py-24 text-[#0a0a0a] md:px-10 md:py-36">
      <div className="grid grid-cols-2 gap-y-16 border-t border-black/15 pt-12 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 100} className="md:border-l md:border-black/15 md:pl-8 md:first:border-l-0 md:first:pl-0">
            <div className="display text-[clamp(4rem,12vw,11rem)]">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-3 text-xs uppercase tracking-[0.2em] text-black/60">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
