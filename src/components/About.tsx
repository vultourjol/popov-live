import Reveal from "./Reveal";
import ScrollText from "./ScrollText";
import ParallaxImage from "./ParallaxImage";

export default function About() {
  return (
    <section id="about" className="bg-[#f2f2f0] px-6 py-28 text-[#0a0a0a] md:px-10 md:py-44">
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
          <ParallaxImage src="/images/set.jpg" alt="Съёмочная площадка" className="aspect-[4/5]" />
        </Reveal>

        <div className="flex flex-col justify-end gap-8 md:col-span-6 md:col-start-7">
          <Reveal className="text-lg leading-relaxed text-black/75 md:text-xl">
            От рекламы - до документальных фильмов.   
            Прямые трансляции мероприятий любой сложности.
            От небольших подкастов вплоть до масштабных форумов и концертов,
            а также спортивных игр.
          </Reveal>
          <Reveal delay={100} className="text-base leading-relaxed text-black/60">
            2006–2018 / ВГТРК
          </Reveal>
          <Reveal delay={100} className="text-base leading-relaxed text-black/60">
            Режиссёр и выпускающий режиссёр новостных и тематических программ.
          </Reveal>
          <Reveal delay={100} className="text-base leading-relaxed text-black/60">
            С 2017 года / Собственный продакшн 
          </Reveal>
          <Reveal delay={100} className="text-base leading-relaxed text-black/60">
            Производство контента, прямые эфиры, организация съёмок и технические решения.
          </Reveal>
          <Reveal delay={200} className="grid grid-cols-2 gap-6 border-t border-black/15 pt-8 text-sm">
            <div>
              <div className="mb-2 text-xs uppercase tracking-[0.2em] text-black/50">Языки</div>
              Русский, English
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
