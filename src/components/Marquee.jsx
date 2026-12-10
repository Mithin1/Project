export default function Marquee({ items, tone = "sand" }) {
  const row = [...items, ...items, ...items];
  const toneClass =
    tone === "deep"
      ? "border-white/10 bg-[#285943] text-[#F8F3E6]/70"
      : "border-[#29352B]/10 bg-[#F1EAD8] text-[#29352B]/60";

  return (
    <div className={`relative overflow-hidden border-y py-3.5 ${toneClass}`}>
      <div className="flex w-max animate-marquee items-center gap-7 whitespace-nowrap">
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-7 text-[10.5px] font-semibold uppercase tracking-[0.22em]"
          >
            {item}
            <span className="text-[#C99A45]">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}
