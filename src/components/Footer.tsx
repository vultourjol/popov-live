"use client";

import Link from "next/link";
import { RiTerminalBoxFill } from "react-icons/ri";
import { profile } from "@/lib/content";
import { scrollToTarget } from "@/lib/lenis";

const legalLinks = [
  { label: "Политика конфиденциальности", href: "/privacy" },
  { label: "Условия использования", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#0a0a0a] px-6 pb-6 pt-16 text-[#f2f2f0] md:px-10 md:pt-24">
      <div className="mb-10 flex flex-col justify-between gap-6 text-xs uppercase tracking-[0.2em] text-white/60 md:flex-row md:items-center">
        <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href} className="link-u hover:text-white">
              {link.label}
            </Link>
          ))}
          <a
            href="https://vultourjol-website.vercel.app/"
            className="link-u inline-flex items-center gap-2 hover:text-white"
          >
            created by vultourjol
            <RiTerminalBoxFill aria-hidden className="h-4 w-4" />
          </a>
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
