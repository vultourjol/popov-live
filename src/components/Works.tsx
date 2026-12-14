"use client";

import { useEffect, useRef, useState } from "react";
import { RiGalleryLine } from "react-icons/ri";
import { works } from "@/lib/content";
import Reveal from "./Reveal";

export default function Works() {
  const [active, setActive] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [galleryVisible, setGalleryVisible] = useState(false);
  const [photo, setPhoto] = useState(0);
  const preview = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, cx: 0, cy: 0 });
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    };
    const loop = () => {
      const p = pos.current;
      p.cx += (p.x - p.cx) * 0.12;
      p.cy += (p.y - p.cy) * 0.12;
      if (preview.current) {
        const vx = (p.x - p.cx) * 0.04;
        preview.current.style.transform = `translate3d(${p.cx}px, ${p.cy}px, 0) translate(-50%, -50%) rotate(${Math.max(-8, Math.min(8, vx))}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const openWork = (i: number) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(i);
    setPhoto(0);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setGalleryVisible(true));
    });
  };

  const closeWork = () => {
    setGalleryVisible(false);
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setOpen(null);
      closeTimer.current = null;
    }, 320);
  };

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    if (open === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeWork();
      const total = works[open].images.length;
      if (e.key === "ArrowRight") setPhoto((p) => (p + 1) % total);
      if (e.key === "ArrowLeft") setPhoto((p) => (p - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = open !== null ? works[open] : null;

  return (
    <section id="works" className="bg-ink px-6 py-28 text-paper md:px-10 md:py-44">
      <Reveal className="mb-8 flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-white/60">
        <span>(02)</span>
        <span className="h-px w-12 bg-white/30" />
        <span>Избранные работы</span>
      </Reveal>

      <h2 className="display mb-16 text-[clamp(3.5rem,14vw,14rem)] md:mb-28">
        <Reveal mask>Работы</Reveal>
      </h2>

      <ul onMouseLeave={() => setActive(null)} className="border-t border-white/15">
        {works.map((w, i) => (
          <li key={w.title} className="border-b border-white/15">
            <Reveal delay={i * 60}>
              <button
                type="button"
                data-cursor
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => openWork(i)}
                className={`group grid w-full items-center gap-4 py-7 text-left transition-opacity duration-500 md:grid-cols-10 md:py-10 ${
                  active !== null && active !== i ? "md:opacity-30" : "opacity-100"
                }`}
              >
                <span className="text-xs tracking-[0.2em] text-white/50 md:col-span-1">0{i + 1}</span>
                <span className="display text-[clamp(2.2rem,6vw,6rem)] transition-transform duration-700 ease-out group-hover:translate-x-4 md:col-span-6">
                  {w.title}
                </span>
                <span className="text-lg text-white/60 md:col-span-3">
                  {w.type}
                  <br />
                  <span className="text-white/40">{w.role}</span>
                </span>

                {/* mobile image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={w.image}
                  alt={w.title}
                  loading="lazy"
                  className="mt-2 aspect-video w-full object-cover grayscale md:hidden"
                />
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Floating preview stack (desktop) */}
      <div
        ref={preview}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-60 hidden md:block"
        style={{ willChange: "transform" }}
      >
        <div
          className="relative h-[300px] w-[440px] transition-opacity duration-500"
          style={{ opacity: active !== null && open === null ? 1 : 0 }}
        >
          {works.map((w, i) => {
            const visible = active === i;
            const stack = w.images.slice(0, 4);
            return (
              <div
                key={w.title}
                className="absolute inset-0 transition-opacity duration-400"
                style={{ opacity: visible ? 1 : 0 }}
              >
                {stack.map((src, j) => {
                  // back-to-front order: last is on top
                  const order = stack.length - 1 - j;
                  const rotations = [-4, 3, -2, 1];
                  const offsets = [
                    { x: -18, y: 12 },
                    { x: 16, y: -10 },
                    { x: -8, y: -4 },
                    { x: 8, y: 6 },
                  ];
                  const o = offsets[order] || { x: 0, y: 0 };
                  const r = rotations[order] || 0;
                  const isTop = j === stack.length - 1;
                  return (
                    <div
                      key={`${w.title}-${j}`}
                      className="absolute left-1/2 top-1/2 h-60 w-[360px] overflow-hidden bg-[#1a1a1a] shadow-[0_20px_60px_rgba(0,0,0,0.45)] transition-all duration-500 ease-out"
                      style={{
                        transform: visible
                          ? `translate(-50%, -50%) translate(${o.x}px, ${o.y}px) rotate(${r}deg)`
                          : "translate(-50%, -50%) translate(0px, 0px) rotate(0deg) scale(0.9)",
                        zIndex: j + 1,
                        clipPath: visible ? "inset(0 0 0 0)" : "inset(12% 12% 12% 12%)",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={isTop ? w.title : ""}
                        className="h-full w-full object-cover grayscale"
                      />
                      {isTop && (
                        <>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/45 bg-black/35 text-white shadow-[0_6px_20px_rgba(0,0,0,0.35)] backdrop-blur-[2px]">
                              <RiGalleryLine className="h-5 w-5" aria-hidden />
                            </div>
                          </div>
                          <div className="absolute bottom-3 right-3 bg-black/60 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-white/80">
                            {stack.length} фото
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Gallery modal */}
      {current && open !== null && (
        <div
          className={`fixed inset-0 z-120 flex items-center justify-center bg-black/92 p-4 transition-opacity duration-300 ease-out md:p-8 ${
            galleryVisible ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeWork();
          }}
        >
          <div
            className={`relative flex max-h-full w-full max-w-5xl flex-col transition-all duration-300 ease-out ${
              galleryVisible ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-[0.985] opacity-0"
            }`}
          >
            <div className="mb-3 flex shrink-0 items-start justify-between gap-4 text-paper md:mb-4">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.22em] text-white/50">
                  0{open + 1} / {current.type}
                </p>
                <h3 className="display mt-2 max-w-3xl text-[clamp(1.5rem,3.8vw,3rem)] leading-[0.95]">
                  {current.title}
                </h3>
                <p className="mt-2 text-xs text-white/55 md:text-sm">{current.role}</p>
              </div>
              <button
                type="button"
                data-cursor
                onClick={closeWork}
                className="shrink-0 border border-white/25 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-white/80 transition hover:bg-white hover:text-black"
              >
                Закрыть
              </button>
            </div>

            <div className="relative min-h-0 overflow-hidden bg-[#111]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.images[photo]}
                alt={`${current.title} — ${photo + 1}`}
                className="mx-auto max-h-[52dvh] w-full object-contain md:max-h-[62dvh]"
              />
            </div>

            <div className="mt-3 flex shrink-0 items-center justify-between gap-4">
              <p className="text-[11px] tracking-[0.2em] text-white/50">
                {String(photo + 1).padStart(2, "0")} / {String(current.images.length).padStart(2, "0")}
              </p>
              {current.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {current.images.map((src, idx) => (
                    <button
                      key={`${src}-${idx}`}
                      type="button"
                      data-cursor
                      onClick={() => setPhoto(idx)}
                      className={`h-11 w-16 shrink-0 overflow-hidden border transition md:h-12 md:w-18 ${
                        idx === photo ? "border-white opacity-100" : "border-white/20 opacity-45 hover:opacity-80"
                      }`}
                      aria-label={`Фото ${idx + 1}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
