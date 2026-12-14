"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  mask?: boolean;
  hero?: boolean;
  style?: CSSProperties;
};

/**
 * Reveals children when scrolled into view.
 * mask=true — line-mask slide-up (for big headings).
 */
export default function Reveal({ children, as, className = "", delay = 0, mask, hero, style }: Props) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls = [mask ? "mask" : "reveal", hero ? "hero" : "", visible ? "is-visible" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} className={cls} style={{ "--delay": `${delay}ms`, ...style } as CSSProperties}>
      {mask ? <span>{children}</span> : children}
    </Tag>
  );
}
