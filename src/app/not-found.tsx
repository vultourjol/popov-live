import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Страница не найдена — Макс Попов",
  description: "Запрошенная страница не существует или была перемещена.",
};

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col justify-between bg-ink px-6 pb-[calc(env(safe-area-inset-bottom)+2rem)] pt-[calc(env(safe-area-inset-top)+2rem)] text-paper md:px-10 md:py-24">
      <div>
        <Link
          href="/"
          className="link-u text-xs uppercase tracking-[0.2em] text-white/60 hover:text-white"
        >
          ← На главную
        </Link>
      </div>

      <div className="mx-auto w-full max-w-5xl py-16">
        <p className="text-xs uppercase tracking-[0.25em] text-white/50">(404)</p>
        <h1 className="display mt-6 text-[clamp(4.5rem,18vw,16rem)] leading-[0.85]">
          Не найдено
        </h1>
        <p className="mt-10 max-w-xl text-base leading-relaxed text-white/65 md:text-lg">
          Страница, которую вы ищете, не существует, была перемещена или адрес введён неверно.
        </p>
        <Link
          href="/"
          data-cursor
          className="mt-10 inline-flex items-center border border-white/25 px-5 py-3 text-xs uppercase tracking-[0.2em] text-white/85 transition hover:bg-white hover:text-black"
        >
          Вернуться на главную
        </Link>
      </div>

      <div className="border-t border-white/15 pt-6 text-xs uppercase tracking-[0.2em] text-white/40">
        © {new Date().getFullYear()} Максим Попов
      </div>
    </main>
  );
}
