"use client";

import { useRef } from "react";
import { useScrollProgress } from "@/lib/useScrollProgress";

export default function ParallaxImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollProgress(ref);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`} style={{ "--p": 0.5 } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute left-0 top-[-12%] h-[124%] w-full object-cover grayscale"
        style={{ transform: "translateY(calc((var(--p) - 0.5) * 12%))" }}
      />
    </div>
  );
}
