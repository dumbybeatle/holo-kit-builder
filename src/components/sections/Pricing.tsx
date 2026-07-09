import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { FadeUp } from "@/components/motion/FadeUp";
import { CHECKOUT_URLS } from "@/lib/shopify";

const PLANS = [
  {
    id: "basic" as const,
    name: "Basic",
    price: 199,
    tagline: "Perfect ca să încerci",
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
    price: 349,
    tagline: "Cel mai popular",
    highlight: true,
    features: [
      "Toate din Basic +",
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
    price: 499,
    tagline: "Ediții noi incluse",
    features: [
      "Tot din Pro +",
      "Actualizări gratuite 12 luni",
      "Șabloane sezoniere noi",
      "Bonus: calculator cost & adaos",
      "Bonus: planner stocuri și personal",
      "Suport prioritar",
    ],
  },
];

export function Pricing({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "py-16" : "py-24"} id="preturi">
      <div className="mx-auto max-w-6xl px-6">
        <FadeUp className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Prețuri</p>
          <h2 className="mt-4 font-display text-4xl text-cream sm:text-5xl">
            Alege ce se potrivește <em className="text-gold">localului tău</em>.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-cream/70">
            Plată o singură dată. Fără abonament, fără costuri ascunse. Facturare cu TVA.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <FadeUp key={p.id} delay={i * 0.1}>
              <div
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-8 transition-all duration-500 ${
                  p.highlight
                    ? "border-[color:var(--gold)]/60 bg-gradient-to-b from-[#1a1611] to-carbon shadow-[0_30px_80px_-30px_rgba(212,175,106,0.4)]"
                    : "border-[color:var(--gold)]/15 bg-carbon hover:border-[color:var(--gold)]/40"
                }`}
              >
                {p.highlight && (
                  <>
                    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px shimmer" />
                    <span className="absolute right-6 top-6 rounded-full bg-gold px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-ink">
                      {p.tagline}
                    </span>
                  </>
                )}
                {!p.highlight && (
                  <span className="text-xs uppercase tracking-widest text-muted-warm">{p.tagline}</span>
                )}
                <h3 className="mt-4 font-display text-3xl text-cream">{p.name}</h3>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-num text-6xl text-cream">{p.price}</span>
                  <span className="text-sm text-muted-warm">lei · o singură dată</span>
                </div>
                <ul className="mt-8 flex-1 space-y-3 text-sm text-cream/80">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={CHECKOUT_URLS[p.id]}
                  className={`mt-8 ${p.highlight ? "btn-gold" : "btn-ghost-gold"} w-full justify-center`}
                >
                  Cumpără {p.name}
                </a>
              </div>
            </FadeUp>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-muted-warm">
          Garanție satisfacție 14 zile · <Link to="/retur" className="text-cream/80 underline underline-offset-4 hover:text-gold">vezi politica de retur</Link>
        </p>
      </div>
    </section>
  );
}
