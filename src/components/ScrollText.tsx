"use client";

import { useEffect, useRef } from "react";

/** Paragraph whose words light up one by one as it scrolls through the viewport. */
export default function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // starts when top hits 85% of the viewport, ends when bottom hits 45%
      const start = vh * 0.85;
      const end = vh * 0.45;
      const total = r.height + (start - end);
      const progress = Math.min(1, Math.max(0, (start - r.top) / total));
      const lit = progress * spans.length;
      spans.forEach((s, i) => {
        const v = Math.min(1, Math.max(0, lit - i));
        s.style.opacity = String(0.16 + v * 0.84);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} data-w style={{ opacity: 0.16 }} className="inline-block whitespace-pre">
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
