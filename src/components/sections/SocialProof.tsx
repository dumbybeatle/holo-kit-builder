const LOGOS = [
  "La Bella Pizzeria", "Cafe Central", "Bistro Nord", "Shaorma King",
  "Terra Wine Bar", "Casa Lupu", "Burger Union", "Molto Buono",
];

export function SocialProof() {
  return (
    <section className="border-y border-[color:var(--gold)]/10 bg-carbon/60 py-10">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-muted-warm">
          Ales de peste 500 de restaurante din România
        </p>
        <div className="mt-8 overflow-hidden">
          <div className="marquee flex w-max gap-14">
            {[...LOGOS, ...LOGOS].map((name, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-display text-2xl tracking-tight text-cream/40 transition-colors hover:text-gold"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
