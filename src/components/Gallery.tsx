"use client";

import { useEffect, useState } from "react";
import { RiGalleryLine } from "react-icons/ri";
import Reveal from "./Reveal";

const photoFiles = [
  "3A2A2542.JPG",
  "К1.jpg",
  "photo_2026-12-16_19-55-40.jpg",
  "3A2A2941.jpg",
  "photo_2021-06-08_20-21-19.jpg",
  "photo_2026-09-14_19-38-23.jpg",
  "3A2A2950.jpg",
  "photo_2026-11-21_23-28-52.jpg",
  "20200818_184002.jpg",
  "photo_2026-06-10_13-03-25.jpg",
  "3A2A2976.jpg",
  "К2.jpg",
  "photo_2026-12-16_19-56-08.jpg",
  "photo_2020-03-09_23-36-17.jpg",
  "photo_2026-12-16_19-59-13.jpg",
  "3A2A3508.jpg",
  "photo_2021-06-08_20-21-25.jpg",
  "photo_2026-10-08_20-55-08.jpg",
  "photo_2026-12-16_19-57-04.jpg",
  "photo_2026-11-21_23-28-52 (2).jpg",
  "К3.jpg",
  "photo_2026-06-03_15-48-51.jpg",
  "photo_2021-06-08_20-21-30.jpg",
  "photo_2026-12-16_19-55-44.jpg",
  "photo_2026-09-09_17-41-28.jpg",
  "photo_2021-06-08_20-21-52.jpg",
  "photo_2026-12-16_19-56-12.jpg",
  "photo_2026-11-07_19-36-28.jpg",
  "photo_2026-06-03_15-48-52.jpg",
  "photo_2021-06-08_20-21-57.jpg",
  "photo_2026-12-16_19-57-12.jpg",
  "photo_2026-12-14_19-53-40.jpg",
  "photo_2026-11-21_23-29-51.jpg",
  "photo_2026-12-16_19-59-20.jpg",
];

const photos = photoFiles.map((name) => `/images/photo/${encodeURIComponent(name)}`);

const STEP = 12;

export default function Gallery() {
  const [visible, setVisible] = useState(STEP);
  const [open, setOpen] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);

  const shown = photos.slice(0, visible);
  const hasMore = visible < photos.length;

  const close = () => {
    setShowModal(false);
    window.setTimeout(() => setOpen(null), 280);
  };

  const openAt = (idx: number) => {
    setOpen(idx);
    requestAnimationFrame(() => requestAnimationFrame(() => setShowModal(true)));
  };

  useEffect(() => {
    if (open === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setOpen((v) => (v === null ? v : (v + 1) % photos.length));
      if (e.key === "ArrowLeft") setOpen((v) => (v === null ? v : (v - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = open !== null ? photos[open] : null;

  return (
    <section id="gallery" className="bg-paper px-6 py-28 text-ink md:px-10 md:py-44">
      <Reveal className="mb-8 flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-black/55">
        <span>(05)</span>
        <span className="h-px w-12 bg-black/25" />
        <span>Галерея</span>
      </Reveal>

      <div className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
        <h2 className="display text-[clamp(3rem,10vw,9rem)] leading-[0.9]">
          <Reveal mask>Фото</Reveal>
          <Reveal mask delay={100}>
            <span className="text-black/30">графия</span>
          </Reveal>
        </h2>
        <Reveal delay={120} className="max-w-sm text-sm leading-relaxed text-black/55 md:pb-3 md:text-right">
          Моменты, люди и атмосфера за кадром и в самом кадре.
        </Reveal>
      </div>

      <div className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
        {shown.map((src, i) => (
          <Reveal key={src} delay={(i % 6) * 50} className="mb-3 break-inside-avoid md:mb-4">
            <button
              type="button"
              data-cursor
              onClick={() => openAt(i)}
              className="group relative block w-full overflow-hidden bg-[#d8d8d4] text-left"
              aria-label={`Открыть фото ${i + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                loading="lazy"
                className="block h-auto w-full grayscale transition duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/10" />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/45 bg-black/35 text-white shadow-[0_6px_20px_rgba(0,0,0,0.35)] backdrop-blur-[2px]">
                  <RiGalleryLine className="h-5 w-5" aria-hidden />
                </div>
              </div>
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex items-end justify-between p-3 opacity-0 transition duration-500 group-hover:opacity-100">
                <span className="text-[10px] uppercase tracking-[0.22em] text-white/90">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between gap-6 border-t border-black/15 pt-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-black/45">
          {String(Math.min(visible, photos.length)).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
        </p>
        {hasMore ? (
          <button
            type="button"
            data-cursor
            onClick={() => setVisible((v) => Math.min(v + STEP, photos.length))}
            className="group flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-black/70 transition hover:text-black"
          >
            <span className="link-u">Показать ещё</span>
            <span className="flex h-10 w-10 items-center justify-center border border-black/20 transition duration-300 group-hover:bg-black group-hover:text-paper">
              +
            </span>
          </button>
        ) : (
          <span className="text-[11px] uppercase tracking-[0.2em] text-black/35">Все фото</span>
        )}
      </div>

      {/* Lightbox */}
      {open !== null && current && (
        <div
          className={`fixed inset-0 z-[120] flex items-center justify-center bg-black/94 p-4 transition-opacity duration-300 ease-out md:p-8 ${
            showModal ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр фото"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            className={`relative flex max-h-full w-full max-w-6xl flex-col transition-all duration-300 [transition-timing-function:var(--ease-out)] ${
              showModal ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-[0.985] opacity-0"
            }`}
          >
            <div className="mb-3 flex shrink-0 items-center justify-between gap-4 text-white md:mb-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/55">
                Галерея / {String(open + 1).padStart(2, "0")} — {String(photos.length).padStart(2, "0")}
              </p>
              <button
                type="button"
                data-cursor
                onClick={close}
                className="shrink-0 border border-white/25 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-white/80 transition hover:bg-white hover:text-black"
              >
                Закрыть
              </button>
            </div>

            <div className="relative flex min-h-0 items-center justify-center overflow-hidden bg-[#0f0f0f]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current}
                alt={`Фото ${open + 1}`}
                className="mx-auto max-h-[72dvh] w-auto max-w-full object-contain md:max-h-[78dvh]"
              />
            </div>

            <div className="mt-3 flex shrink-0 items-center justify-between gap-4">
              <button
                type="button"
                data-cursor
                onClick={() => setOpen((v) => (v === null ? v : (v - 1 + photos.length) % photos.length))}
                className="text-[11px] uppercase tracking-[0.2em] text-white/55 transition hover:text-white"
              >
                ← Назад
              </button>
              <button
                type="button"
                data-cursor
                onClick={() => setOpen((v) => (v === null ? v : (v + 1) % photos.length))}
                className="text-[11px] uppercase tracking-[0.2em] text-white/55 transition hover:text-white"
              >
                Далее →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
