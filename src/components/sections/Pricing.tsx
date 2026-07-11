import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { CHECKOUT_URLS } from "@/lib/shopify";

const PLANS = [
  {
    id: "basic" as const,
    name: "Basic",
    number: "I",
    price: 199,
    tagline: "Pentru început",
    features: [
      "20 modele meniuri Canva",
      "100 postări social media",
      "Flyere esențiale",
      "Meniu QR (1 variantă)",
      "Livrare instant",
    ],
  },
  {
    id: "pro" as const,
    name: "Pro",
    number: "II",
    price: 349,
    tagline: "Cel mai ales",
    highlight: true,
    features: [
      "Tot din Basic",
      "50 modele meniuri Canva",
      "365 postări pentru un an",
      "Pachet complet flyere & afișe",
      "Calendar de marketing lunar",
      "AI Prompt Pack",
      "Foto & mockups",
      "Suport email 30 zile",
    ],
  },
  {
    id: "premium" as const,
    name: "Premium",
    number: "III",
    price: 499,
    tagline: "Ediții noi incluse",
    features: [
      "Tot din Pro",
      "Actualizări gratuite 12 luni",
      "Șabloane sezoniere noi",
      "Bonus: calculator cost & adaos",
      "Bonus: planner stocuri și personal",
      "Suport prioritar",
    ],
  },
];

export function Pricing() {
  return (
    <section className="bg-ink py-24 lg:py-32" id="preturi">
      <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-end gap-10 border-b border-cream/10 pb-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.35em] text-cream/40">
              <span className="h-px w-6 bg-cream/30" />
              CAP. 07 — EDIȚII
            </div>
            <p className="mt-6 font-condensed text-[64px] font-medium uppercase leading-[0.9] tracking-[-0.01em] text-cream lg:text-[96px]">
              Trei ediții
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="font-display text-[24px] italic leading-[1.3] text-cream/80 lg:text-[28px]">
              Plată o singură dată. Fără abonament, fără reînnoire —
              <span className="text-cream/50"> factură cu TVA emisă automat.</span>
            </h2>
          </div>
        </motion.header>

        <div className="mt-16 grid grid-cols-1 gap-px bg-cream/10 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col p-10 lg:p-12 ${p.highlight ? "bg-cream text-ink" : "bg-ink text-cream"}`}
            >
              <div className="flex items-baseline justify-between">
                <span className={`font-num text-[11px] uppercase tracking-[0.3em] ${p.highlight ? "text-ink/50" : "text-cream/40"}`}>
                  Ediția {p.number}
                </span>
                <span className={`text-[10px] uppercase tracking-[0.3em] ${p.highlight ? "text-ink/60" : "text-cream/50"}`}>
                  {p.tagline}
                </span>
              </div>

              <p className={`mt-10 font-condensed text-[56px] font-medium uppercase leading-none tracking-[-0.01em] ${p.highlight ? "text-ink" : "text-cream"}`}>
                {p.name}
              </p>

              <div className="mt-8 flex items-baseline gap-2">
                <span className={`font-num text-[72px] leading-none ${p.highlight ? "text-ink" : "text-cream"}`}>
                  {p.price}
                </span>
                <span className={`text-[11px] uppercase tracking-[0.25em] ${p.highlight ? "text-ink/60" : "text-cream/50"}`}>
                  lei · unic
                </span>
              </div>

              <div className={`mt-10 h-px w-full ${p.highlight ? "bg-ink/15" : "bg-cream/15"}`} />

              <ul className="mt-10 flex-1 space-y-4">
                {p.features.map((f, k) => (
                  <li key={f} className="flex items-baseline gap-4 text-[14px] leading-[1.5]">
                    <span className={`font-num text-[10px] shrink-0 ${p.highlight ? "text-ink/40" : "text-cream/35"}`}>
                      {(k + 1).toString().padStart(2, "0")}
                    </span>
                    <span className={p.highlight ? "text-ink/80" : "text-cream/75"}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={CHECKOUT_URLS[p.id]}
                className={`mt-12 inline-flex items-center justify-between border-b pb-3 text-[11px] font-semibold uppercase tracking-[0.3em] transition-all ${
                  p.highlight
                    ? "border-ink/30 text-ink hover:border-ink"
                    : "border-cream/25 text-cream/80 hover:border-cream hover:text-cream"
                }`}
              >
                Cumpără ediția {p.number}
                <span>→</span>
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-[11px] uppercase tracking-[0.3em] text-cream/40">
          Garanție 14 zile ·{" "}
          <Link to="/retur" className="text-cream/70 underline underline-offset-4 hover:text-cream">
            politica de retur
          </Link>
        </p>
      </div>
    </section>
  );
}
