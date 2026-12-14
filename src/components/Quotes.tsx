"use client";

import { useEffect, useState } from "react";
import { quotes } from "@/lib/content";
import Reveal from "./Reveal";

export default function Quotes() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % quotes.length), 6000);
    return () => clearInterval(t);
  }, [i]);

  return (
    <section className="bg-[#0a0a0a] px-6 py-28 text-[#f2f2f0] md:px-10 md:py-22">
      <Reveal className="mb-12 text-xs uppercase tracking-[0.25em] text-white/60">Пресса о работах</Reveal>

      <div className="relative min-h-[18rem] md:min-h-[24rem]">
        {quotes.map((q, idx) => (
          <figure
            key={q.author}
            className="absolute inset-0 transition-all duration-1000 [transition-timing-function:var(--ease-out)]"
            style={{
              opacity: idx === i ? 1 : 0,
              transform: idx === i ? "none" : "translateY(30px)",
              pointerEvents: idx === i ? "auto" : "none",
            }}
            aria-hidden={idx !== i}
          >
            <blockquote className="display max-w-[20ch] text-[clamp(2rem,6vw,6rem)] leading-[1]">
              «{q.text}»
            </blockquote>
            <figcaption className="mt-8 text-xs uppercase tracking-[0.25em] text-white/60">— {q.author}</figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-6 flex gap-3">
        {quotes.map((q, idx) => (
          <button
            key={q.author}
            onClick={() => setI(idx)}
            aria-label={`Цитата ${idx + 1}`}
            className="group py-3"
          >
            <span className="relative block h-px w-12 bg-white/25 md:w-20">
              <span
                className="absolute inset-y-0 left-0 bg-white transition-all duration-700"
                style={{ width: idx === i ? "100%" : "0%" }}
              />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
