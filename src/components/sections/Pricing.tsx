import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { getCheckoutUrl, type Plan } from "@/lib/shopify";


const PLANS = [
  {
    name: "Starter",
    plan: "basic" as Plan,
    price: "399",
    tagline: "Pentru un singur local",
    features: [
      "50 meniuri editabile în Canva",
      "60 postări social media",
      "10 flyere print-ready",
      "Livrare instant după plată",
    ],
    cta: "Vreau Starter",
    color: "var(--pop-sun)",
    featured: false,
  },
  {
    name: "Pro",
    plan: "pro" as Plan,
    price: "899",
    tagline: "Un an complet — cel mai ales",
    features: [
      "Toate cele din Starter",
      "365 postări planificate anual",
      "Calendar marketing 12 luni",
      "40+ flyere & afișe sezoniere",
      "Template-uri reels + prompturi AI",
    ],
    cta: "Vreau Pro",
    color: "var(--pop-red)",
    featured: true,
  },
  {
    name: "Studio",
    plan: "premium" as Plan,
    price: "1999",
    tagline: "Pentru grupuri de restaurante",
    features: [
      "Toate cele din Pro",
      "Licență pentru 5 locații",
      "Sesiune 1-la-1 de onboarding",
      "Update-uri gratuite 12 luni",
    ],
    cta: "Vreau Studio",
    color: "var(--pop-mint)",
    featured: false,
  },
];

export function Pricing({ headingAs: Heading = "h2" }: { headingAs?: "h1" | "h2" } = {}) {
  return (
    <section
      id="preturi"
      className="relative overflow-hidden border-y-2 border-[color:var(--ink0)] bg-[color:var(--paper)] py-24 sm:py-32"
    >
      <div className="paper-grid absolute inset-0 opacity-60" aria-hidden />
      <div className="relative z-10 mx-auto max-w-[1150px] px-6">
        <div className="text-center">
          <span className="hard-card-sm inline-block rotate-2 bg-[color:var(--pop-blue)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[color:var(--paper)]">
            Prețuri
          </span>
          <Heading className="mx-auto mt-6 max-w-[800px] font-condensed text-[clamp(38px,7vw,84px)] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-[color:var(--ink0)]">
            O singură plată. Fără abonament. Fără agenție.
          </Heading>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {PLANS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0, rotate: p.featured ? 0 : i === 0 ? -1.5 : 1.5 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ rotate: 0, y: -8 }}
              className={`hard-card relative flex flex-col p-8 ${p.featured ? "md:-mt-6 md:mb-6" : ""}`}
              style={{
                background: p.featured ? "var(--ink0)" : "var(--paper)",
                color: p.featured ? "var(--paper)" : "var(--ink0)",
              }}
            >
              {p.featured && (
                <span className="hard-card-sm absolute -top-4 left-6 bg-[color:var(--pop-lime)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[color:var(--ink0)]">
                  Cel mai ales
                </span>
              )}
              <p
                className="font-condensed text-[30px] font-bold uppercase leading-none"
                style={{ color: p.color }}
              >
                {p.name}
              </p>
              <p className="mt-2 text-[13px] opacity-70">{p.tagline}</p>
              <p className="mt-6 font-condensed text-[68px] font-bold leading-none">
                {p.price}
                <span className="ml-1 text-[18px] font-normal opacity-60">lei</span>
              </p>

              <ul className="mt-8 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[14px]">
                    <Check size={16} className="mt-0.5 shrink-0" style={{ color: p.color }} />
                    <span className="opacity-85">{f}</span>
                  </li>
                ))}
              </ul>

              {getCheckoutUrl(p.plan) ? (
                <a
                  href={getCheckoutUrl(p.plan)!}
                  className="hard-card-sm mt-8 inline-flex items-center justify-center px-5 py-3 text-[14px] font-bold uppercase tracking-wide text-[color:var(--ink0)] transition-transform hover:-translate-y-0.5"
                  style={{ background: p.color }}
                >
                  {p.cta}
                </a>
              ) : (
                <Link
                  to="/contact"
                  className="hard-card-sm mt-8 inline-flex items-center justify-center px-5 py-3 text-[14px] font-bold uppercase tracking-wide text-[color:var(--ink0)] transition-transform hover:-translate-y-0.5"
                  style={{ background: p.color }}
                >
                  {p.cta}
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
