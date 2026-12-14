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
        text="Я снимаю кино о людях, которые молчат громче, чем говорят. Двенадцать лет в индустрии — от первых короткометражек до международных фестивалей."
      />

      <div className="mt-20 grid gap-12 md:mt-32 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-5">
          <ParallaxImage src="/images/set.jpg" alt="Съёмочная площадка" className="aspect-[4/5]" />
        </Reveal>

        <div className="flex flex-col justify-end gap-8 md:col-span-6 md:col-start-7">
          <Reveal className="text-lg leading-relaxed text-black/75 md:text-xl">
            Начинал как оператор-постановщик, затем перешёл в режиссуру и продюсирование. Верю, что хорошее кино
            рождается из точной драматургии, честного взгляда и команды, которой доверяешь.
          </Reveal>
          <Reveal delay={100} className="text-base leading-relaxed text-black/60">
            Сегодня работаю над полнометражными проектами, документальными фильмами и бренд-историями. Как продюсер
            помогаю авторам пройти путь от идеи до фестивальной премьеры и проката.
          </Reveal>
          <Reveal delay={200} className="grid grid-cols-2 gap-6 border-t border-black/15 pt-8 text-sm">
            <div>
              <div className="mb-2 text-xs uppercase tracking-[0.2em] text-black/50">Образование</div>
              ВГИК, режиссёрский факультет
            </div>
            <div>
              <div className="mb-2 text-xs uppercase tracking-[0.2em] text-black/50">Языки</div>
              Русский, English, Deutsch
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
