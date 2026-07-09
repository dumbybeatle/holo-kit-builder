import { FadeUp, Stagger, StaggerItem } from "@/components/motion/FadeUp";
import { CreditCard, MousePointerClick, Download } from "lucide-react";

const STEPS = [
  { icon: MousePointerClick, title: "1. Alegi pachetul", desc: "Basic, Pro sau Premium — comparație transparentă, fără costuri ascunse." },
  { icon: CreditCard, title: "2. Plătești securizat", desc: "Prin Shopify: card, Google Pay, Apple Pay. Facturare cu TVA emisă automat." },
  { icon: Download, title: "3. Descarci instant", desc: "Primești pe email link-urile Canva + arhiva zip cu toate fișierele." },
];

export function HowItWorks() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeUp className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Cum funcționează</p>
          <h2 className="mt-4 font-display text-4xl text-cream sm:text-5xl">
            Trei pași până la <em className="text-gold">primul flyer</em>.
          </h2>
        </FadeUp>

        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <StaggerItem key={s.title}>
                <div className="relative h-full rounded-2xl border border-[color:var(--gold)]/15 bg-carbon p-8">
                  <div className="mb-6 grid h-12 w-12 place-items-center rounded-full border border-[color:var(--gold)]/40 text-gold">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-xl text-cream">{s.title}</h3>
                  <p className="mt-2 text-sm text-cream/65">{s.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
