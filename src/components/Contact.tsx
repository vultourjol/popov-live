"use client";

import { useState, type FormEvent } from "react";
import { profile, subjects } from "@/lib/content";
import Reveal from "./Reveal";

type Status = "idle" | "sent";

export default function Contact() {
  const [subject, setSubject] = useState(subjects[0]);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    const nextErrors: Record<string, string> = {};
    if (name.length < 2) nextErrors.name = "Укажите имя";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Укажите корректный email";
    if (message.length < 10) nextErrors.message = "Сообщение должно быть от 10 символов";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const body = `${message}\n\n—\n${name}\n${email}`;
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(`${subject} — ${name}`)}&body=${encodeURIComponent(body)}`;

    window.location.href = href;
    setStatus("sent");
  }

  return (
    <section id="contact" className="bg-[#f2f2f0] px-6 pb-28 pt-28 text-[#0a0a0a] md:px-10 md:pb-44 md:pt-44">
      <Reveal className="mb-12 flex items-center gap-4 text-xs uppercase tracking-[0.25em] md:mb-20">
        <span>(06)</span>
        <span className="h-px w-12 bg-black/40" />
        <span>Контакт</span>
      </Reveal>

      <h2 className="display mb-20 text-[clamp(3.2rem,12vw,12rem)] md:mb-32">
        <Reveal mask>Давайте</Reveal>
        <Reveal mask delay={120} className="outline-text">
          снимать кино
        </Reveal>
      </h2>

      <div className="grid gap-16 md:grid-cols-12 md:gap-10">
        <div className="flex flex-col gap-10 md:col-span-4">
          <Reveal>
            <div className="mb-2 text-xs uppercase tracking-[0.2em] text-black/50">Email</div>
            <a href={`mailto:${profile.email}`} className="link-u text-xl">
              {profile.email}
            </a>
          </Reveal>
          <Reveal delay={80}>
            <div className="mb-2 text-xs uppercase tracking-[0.2em] text-black/50">Телефон</div>
            <a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`} className="link-u text-xl">
              {profile.phone}
            </a>
          </Reveal>
          <Reveal delay={160}>
            <div className="mb-3 text-xs uppercase tracking-[0.2em] text-black/50">Соцсети</div>
            <div className="flex flex-col gap-2 text-xl">
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-u w-fit">
                  {s.label} ↗
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="md:col-span-7 md:col-start-6" delay={100}>
          {status === "sent" ? (
            <div className="flex min-h-[24rem] flex-col justify-center gap-6 border border-black/15 p-8 md:p-12">
              <div className="display text-5xl md:text-7xl">Готово!</div>
              <p className="max-w-md text-lg text-black/70">
                Открыл почтовый клиент с готовым письмом. Если он не открылся — напишите напрямую на{" "}
                <a href={`mailto:${profile.email}`} className="link-u">
                  {profile.email}
                </a>
                .
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="link-u w-fit text-xs uppercase tracking-[0.2em]"
              >
                Написать ещё
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
              <div>
                <div className="mb-4 text-xs uppercase tracking-[0.2em] text-black/50">Тема</div>
                <div className="flex flex-wrap gap-2">
                  {subjects.map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setSubject(s)}
                      aria-pressed={subject === s}
                      className={`rounded-full border px-5 py-2 text-sm transition-colors duration-300 ${
                        subject === s
                          ? "border-[#0a0a0a] bg-[#0a0a0a] text-[#f2f2f0]"
                          : "border-black/25 hover:border-black"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.2em] text-black/50">Имя</span>
                  <input name="name" className="field" placeholder="Как вас зовут" autoComplete="name" />
                  {errors.name && <span className="text-sm text-black">— {errors.name}</span>}
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.2em] text-black/50">Email</span>
                  <input
                    name="email"
                    type="email"
                    className="field"
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                  {errors.email && <span className="text-sm text-black">— {errors.email}</span>}
                </label>
              </div>

              <label className="block">
                <span className="text-xs uppercase tracking-[0.2em] text-black/50">Сообщение</span>
                <textarea
                  name="message"
                  rows={4}
                  className="field resize-none"
                  placeholder="Расскажите о вашем проекте"
                />
                {errors.message && <span className="text-sm text-black">— {errors.message}</span>}
              </label>

              <button
                type="submit"
                className="group relative flex w-full items-center justify-between overflow-hidden bg-[#0a0a0a] px-8 py-6 text-[#f2f2f0] md:w-fit md:min-w-[22rem]"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-white/15 transition-transform duration-700 [transition-timing-function:var(--ease)] group-hover:scale-x-100" />
                <span className="display relative text-2xl">Отправить</span>
                <span className="relative text-2xl transition-transform duration-500 group-hover:translate-x-2">→</span>
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
