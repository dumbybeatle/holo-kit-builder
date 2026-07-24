import { motion } from "motion/react";
import { Check } from "lucide-react";

const PLANS = [
  {
    name: "Starter",
    price: "199",
    tagline: "Pentru un singur local",
    features: [
      "50 meniuri editabile în Canva",
      "60 postări social media",
      "10 flyere print-ready",
      "Livrare instant după plată",
    ],
    cta: "Cumpără Starter",
    featured: false,
  },
  {
    name: "Pro",
    price: "499",
    tagline: "Un an complet, cel mai ales",
    features: [
      "Toate cele din Starter",
      "365 postări planificate anual",
      "Calendar marketing 12 luni",
      "40+ flyere & afișe sezoniere",
      "Pachet AI prompts inclus",
    ],
    cta: "Cumpără Pro",
    featured: true,
  },
  {
    name: "Studio",
    price: "899",
    tagline: "Pentru grupuri de restaurante",
    features: [
      "Toate cele din Pro",
      "Licență pentru 5 locații",
      "Sesiune 1-la-1 de onboarding",
      "Update-uri gratuite 12 luni",
    ],
    cta: "Cumpără Studio",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="preturi" className="bg-[color:var(--carbon)] py-24 sm:py-32">
      <div className="mx-auto max-w-[1000px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-[13px] font-medium text-[color:var(--accent)]">Prețuri</p>
          <h2 className="mx-auto mt-3 max-w-[640px] text-[36px] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-[52px]">
            O singură plată. <span className="text-foreground/50">Fără abonament.</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {PLANS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className={`flex flex-col rounded-3xl p-8 ${
                p.featured
                  ? "bg-foreground text-background shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]"
                  : "bg-white text-foreground"
              }`}
            >
              <div>
                <p className={`text-[13px] font-medium ${p.featured ? "text-white/70" : "text-[color:var(--accent)]"}`}>
                  {p.name}
                </p>
                <p className={`mt-1 text-[13px] ${p.featured ? "text-white/60" : "text-foreground/60"}`}>
                  {p.tagline}
                </p>
                <p className="mt-6 text-[48px] font-semibold leading-none tracking-tight">
                  {p.price}
                  <span className={`ml-1 text-[16px] font-normal ${p.featured ? "text-white/60" : "text-foreground/50"}`}>
                    lei
                  </span>
                </p>
              </div>

              <ul className="mt-8 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[14px]">
                    <Check
                      size={16}
                      className={`mt-0.5 shrink-0 ${p.featured ? "text-white" : "text-[color:var(--accent)]"}`}
                    />
                    <span className={p.featured ? "text-white/85" : "text-foreground/75"}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`mt-8 inline-flex items-center justify-center rounded-full px-4 py-3 text-[14px] font-medium transition-opacity hover:opacity-90 ${
                  p.featured ? "bg-white text-foreground" : "bg-[color:var(--accent)] text-white"
                }`}
              >
                {p.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
