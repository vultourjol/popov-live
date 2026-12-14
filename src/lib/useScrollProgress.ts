"use client";

import { useEffect, type RefObject } from "react";

/**
 * Writes a CSS variable (default `--p`) on the element: 0 → 1 while the element
 * travels through the viewport (0 = top of element enters at bottom, 1 = bottom leaves at top).
 * Avoids React re-renders for smooth, scroll-linked animation.
 */
export function useScrollProgress<T extends HTMLElement>(ref: RefObject<T | null>, name = "--p") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      el.style.setProperty(name, p.toFixed(4));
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
  }, [ref, name]);
}
