"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/content";

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const duration = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          document.body.style.overflow = "";
          document.documentElement.classList.add("ready");
          setTimeout(() => setGone(true), 1200);
        }, 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[95] flex items-end justify-between bg-[#f2f2f0] p-6 text-[#0a0a0a] md:p-10"
      style={{
        transform: done ? "translateY(-100%)" : "translateY(0)",
        transition: "transform 1.1s var(--ease)",
      }}
    >
      <div className="display text-sm tracking-[0.3em]">
        {profile.firstName} {profile.lastName}
      </div>
      <div className="display text-[28vw] leading-[0.8] md:text-[18vw]">{String(count).padStart(2, "0")}</div>
    </div>
  );
}
