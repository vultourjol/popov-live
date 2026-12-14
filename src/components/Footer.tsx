"use client";

import { profile } from "@/lib/content";
import { scrollToTarget } from "@/lib/lenis";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#0a0a0a] px-6 pb-6 pt-16 text-[#f2f2f0] md:px-10 md:pt-24">
      <div className="mb-10 flex flex-col justify-between gap-6 text-xs uppercase tracking-[0.2em] text-white/60 md:flex-row md:items-center">
        <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
        <div className="flex flex-wrap gap-6">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-u hover:text-white">
              {s.label}
            </a>
          ))}
        </div>
        <button onClick={() => scrollToTarget(0)} className="link-u w-fit hover:text-white">
          Наверх ↑
        </button>
      </div>
      <div className="display select-none whitespace-nowrap text-center text-[24vw] leading-[0.8] text-white/90">
        {profile.lastName}
      </div>
    </footer>
  );
}
