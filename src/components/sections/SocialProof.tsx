const LOGOS = [
  "LA BELLA", "CAFE CENTRAL", "BISTRO NORD", "SHAORMA KING",
  "TERRA WINE BAR", "CASA LUPU", "BURGER UNION", "MOLTO BUONO",
  "TRATTORIA VECCHIA", "FISH & CO", "NORD CAFÉ", "PIZZA MADRE",
];

export function SocialProof() {
  return (
    <section className="overflow-hidden border-b-2 border-[color:var(--ink0)] bg-[color:var(--pop-lime)] py-4">
      <div className="marquee-rev flex w-max items-center gap-12">
        {[...LOGOS, ...LOGOS].map((name, i) => (
          <span
            key={i}
            className="whitespace-nowrap font-condensed text-[22px] font-bold uppercase tracking-[0.08em] text-[color:var(--ink0)]/80"
          >
            {name} <span className="text-[color:var(--pop-red)]">●</span>
          </span>
        ))}
      </div>
    </section>
  );
}
