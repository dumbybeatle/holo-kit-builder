const LOGOS = [
  "LA BELLA", "CAFE CENTRAL", "BISTRO NORD", "SHAORMA KING",
  "TERRA WINE BAR", "CASA LUPU", "BURGER UNION", "MOLTO BUONO",
  "TRATTORIA VECCHIA", "FISH & CO", "NORD CAFÉ", "PIZZA MADRE",
];

export function SocialProof() {
  return (
    <section className="bg-[#F4F1EA] py-8">
      <div className="mx-auto max-w-[1400px] overflow-hidden px-6">
        <div className="marquee flex w-max items-center gap-16">
          {[...LOGOS, ...LOGOS].map((name, i) => (
            <span
              key={i}
              className="whitespace-nowrap font-condensed text-[26px] font-medium uppercase tracking-[0.05em] text-ink/70"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
