import { awards } from "@/lib/content";
import Reveal from "./Reveal";

export default function Awards() {
  return (
    <section id="awards" className="bg-[#f2f2f0] px-6 py-28 text-[#0a0a0a] md:px-10 md:py-44">
      <Reveal className="mb-12 flex items-center gap-4 text-xs uppercase tracking-[0.25em] md:mb-20">
        <span>(05)</span>
        <span className="h-px w-12 bg-black/40" />
        <span>За кадром больших событий</span>
      </Reveal>

      <h2 className="display mb-16 text-[clamp(3rem,10vw,10rem)] md:mb-24">
        <Reveal mask>Профессиональный архив</Reveal>
      </h2>

      <ul className="border-t border-black/20">
        {awards.map((a, i) => (
          <li key={a.name + a.year} className="border-b border-black/20">
            <Reveal delay={i * 70}>
              <div className="group relative grid items-baseline gap-2 overflow-hidden py-6 md:grid-cols-12 md:py-8">
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-[#0a0a0a] transition-transform duration-500 [transition-timing-function:var(--ease)] group-hover:scale-y-100" />
                <span className="relative text-sm tracking-[0.2em] transition-colors duration-500 group-hover:text-white md:col-span-2 md:pl-4">
                  {a.year}
                </span>
                <span className="display relative text-2xl transition-colors duration-500 group-hover:text-white md:col-span-6 md:text-4xl">
                  {a.name}
                </span>
                <span className="relative text-sm text-black/60 transition-colors duration-500 group-hover:text-white/70 md:col-span-4 md:pr-4 md:text-right">
                  {a.place}
                </span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
