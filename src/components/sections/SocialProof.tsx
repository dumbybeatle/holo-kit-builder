const LOGOS = [
  "LA BELLA", "CAFE CENTRAL", "BISTRO NORD", "SHAORMA KING",
  "TERRA WINE BAR", "CASA LUPU", "BURGER UNION", "MOLTO BUONO",
  "TRATTORIA VECCHIA", "FISH & CO", "NORD CAFÉ", "PIZZA MADRE",
  "HANUL VECHI", "CRAMA DEALULUI", "BERĂRIA 9", "SUSHI LAB",
  "PATISERIA MARA", "COFETĂRIA DULCE", "GRĂDINA VERDE", "TAVERNA GREACĂ",
  "STREET FOOD CLUJ", "BRUTĂRIA DE COLȚ", "LA MAMA ANA", "CIORBĂRIA",
  "PUB 32", "ESPRESSO BAR", "PLĂCINTE BUNICA", "RESTAURANT DELTA",
  "CANTINA URBANĂ", "MICI & BERE", "VILLA TOSCANA", "SEA BREEZE",
  "BISTRO 8", "BOEMA CAFÉ", "GRILL HOUSE", "PASTA FRESCA",
  "SALT & PEPPER", "TERASA DIN PARC", "KEBAB EXPRESS", "VEGGIE ROOM",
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
