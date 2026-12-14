import Link from "next/link";
import type { ReactNode } from "react";
import { profile } from "@/lib/content";

export type LegalSection = {
  title: string;
  body: ReactNode;
};

type Props = {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export default function LegalPage({ title, updated, intro, sections }: Props) {
  return (
    <main className="min-h-svh bg-ink px-6 pb-[calc(env(safe-area-inset-bottom)+2rem)] pt-[calc(env(safe-area-inset-top)+2rem)] text-paper md:px-10 md:py-24">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="link-u text-xs uppercase tracking-[0.2em] text-white/60 hover:text-white"
        >
          ← На главную
        </Link>

        <h1 className="display mt-12 text-[clamp(2.5rem,7vw,5.5rem)]">{title}</h1>
        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-white/40">Обновлено: {updated}</p>
        <p className="mt-10 text-lg leading-relaxed text-white/75">{intro}</p>

        <div className="mt-12 flex flex-col gap-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="display mb-3 text-2xl text-white md:text-3xl">{section.title}</h2>
              <div className="space-y-3 text-base leading-relaxed text-white/65">{section.body}</div>
            </section>
          ))}
        </div>

        <div className="mt-16 border-t border-white/15 pt-6 text-xs uppercase tracking-[0.2em] text-white/40">
          © {new Date().getFullYear()} Максим Попов
        </div>
      </div>
    </main>
  );
}
