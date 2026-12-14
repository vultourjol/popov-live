import Reveal from "./Reveal";
import ScrollText from "./ScrollText";
import ParallaxImage from "./ParallaxImage";

const directions = [
  "Прямые трансляции мероприятий любой сложности",
  "Подкасты, форумы, концерты и спортивные игры",
  "Репортажная съёмка и документальные проекты",
];

export default function About() {
  return (
    <section id="about" className="bg-paper px-6 py-28 text-ink md:px-10 md:py-44">
      <Reveal className="mb-12 flex items-center gap-4 text-xs uppercase tracking-[0.25em] md:mb-20">
        <span>(01)</span>
        <span className="h-px w-12 bg-black/40" />
        <span>Обо мне</span>
      </Reveal>

      <ScrollText
        className="display max-w-[22ch] text-[clamp(2rem,6.2vw,6.5rem)] leading-[0.98]"
        text="Я снимаю ВИДЕО и ФОТО. Все что может позволить запечатлеть момент жизни. Про людей, чьи судьбы меняли ход истории, но об этом широко не говорили."
      />

      <div className="mt-20 grid gap-12 md:mt-32 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-5">
          <ParallaxImage src="/images/set.jpg" alt="Съёмочная площадка" className="aspect-4/5" />
        </Reveal>

        <div className="flex flex-col justify-end md:col-span-6 md:col-start-7">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-black/45">Направление</p>
            <p className="display mt-5 text-[clamp(1.9rem,3.5vw,3.6rem)] leading-[1] text-black/90">
              От рекламы
              <br />
              <span className="text-black/35">до документальных фильмов</span>
            </p>
          </Reveal>

          <Reveal delay={80} className="mt-10 border-t border-black/15">
            {directions.map((item, i) => (
              <div
                key={item}
                className="grid grid-cols-[auto_1fr] gap-4 border-b border-black/15 py-4 text-[15px] leading-relaxed text-black/70 md:text-base"
              >
                <span className="pt-0.5 text-[11px] tracking-[0.18em] text-black/35">0{i + 1}</span>
                <span>{item}</span>
              </div>
            ))}
          </Reveal>

          <div className="mt-10 grid gap-8 border-t border-black/15 pt-8 sm:grid-cols-2">
            <Reveal delay={120}>
              <p className="text-[11px] uppercase tracking-[0.2em] text-black/45">2006–2018</p>
              <p className="mt-3 text-lg font-medium leading-snug text-black/85">ВГТРК</p>
              <p className="mt-3 text-sm leading-relaxed text-black/60">
                Режиссёр и выпускающий режиссёр новостных и тематических программ.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p className="text-[11px] uppercase tracking-[0.2em] text-black/45">С 2017 года</p>
              <p className="mt-3 text-lg font-medium leading-snug text-black/85">Собственный продакшн</p>
              <p className="mt-3 text-sm leading-relaxed text-black/60">
                Производство контента, прямые эфиры, организация съёмок и технические решения.
              </p>
            </Reveal>
          </div>

          <Reveal delay={220} className="mt-8 border-t border-black/15 pt-6">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-black/45">Языки</p>
                <p className="mt-3 text-base text-black/75">Русский, English</p>
              </div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-black/35">Москва</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
