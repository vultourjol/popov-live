type Props = {
  items: string[];
  dark?: boolean;
  duration?: number;
};

export default function Marquee({ items, dark = false, duration = 35 }: Props) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className={`display px-8 text-[12vw] md:text-[8vw] ${i % 2 ? "outline-text" : ""}`}>{t}</span>
          <span className="text-[4vw] opacity-60">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div
      aria-hidden
      className={`overflow-hidden py-6 md:py-10 ${dark ? "bg-[#0a0a0a] text-[#f2f2f0]" : "bg-[#f2f2f0] text-[#0a0a0a]"}`}
    >
      <div className="marquee" style={{ "--dur": `${duration}s` } as React.CSSProperties}>
        {row}
        {row}
        {row}
        {row}
      </div>
    </div>
  );
}
