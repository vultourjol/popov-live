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
    <section className="bg-ink px-6 py-28 text-paper md:px-10 md:py-22">
      <Reveal className="mb-12 text-xs uppercase tracking-[0.25em] text-white/60">Отзывы</Reveal>

      <div className="relative min-h-72 md:min-h-96">
        {quotes.map((q, idx) => (
          <figure
            key={idx}
            className="absolute inset-0 transition-all duration-1000 ease-out"
            style={{
              opacity: idx === i ? 1 : 0,
              transform: idx === i ? "none" : "translateY(30px)",
              pointerEvents: idx === i ? "auto" : "none",
            }}
            aria-hidden={idx !== i}
          >
            <blockquote className="display max-w-[20ch] text-[clamp(2rem,6vw,6rem)] leading-none">
              «{q.text}»
            </blockquote>
          </figure>
        ))}
      </div>

      <div className="mt-6 flex gap-3">
        {quotes.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Отзыв ${idx + 1}`}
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
