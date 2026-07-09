import { FadeUp } from "@/components/motion/FadeUp";
import { X, Check } from "lucide-react";

export function ProblemSolution() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeUp className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">De ce contează</p>
          <h2 className="mt-4 font-display text-4xl text-cream sm:text-5xl">
            Marketing pentru restaurante e <em className="text-gold">greu</em>. Nu mai trebuie să fie.
          </h2>
        </FadeUp>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <FadeUp>
            <div className="h-full rounded-3xl border border-white/5 bg-carbon/60 p-8">
              <p className="text-xs uppercase tracking-widest text-muted-warm">Fără pachet</p>
              <ul className="mt-6 space-y-4 text-sm text-cream/70">
                {[
                  "Plătești 300-500 lei / lună unui designer freelance",
                  "Stai ore întregi pe Canva să pornești de la zero",
                  "Ești blocat când nu ai idei de postări",
                  "Postezi haotic, fără plan pe termen lung",
                  "Meniul arată amator față de concurență",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <X size={16} className="mt-0.5 shrink-0 text-destructive/80" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="h-full rounded-3xl border border-[color:var(--gold)]/40 bg-gradient-to-b from-[#1a1611] to-carbon p-8">
              <p className="text-xs uppercase tracking-widest text-gold">Cu pachetul Restaurant Marketing Kit</p>
              <ul className="mt-6 space-y-4 text-sm text-cream">
                {[
                  "O singură plată — sub prețul unei luni de designer",
                  "Editezi în 5 minute, gata de tipar sau postat",
                  "365 de postări planificate pentru un an întreg",
                  "Calendar lunar cu idei + texte pentru RO",
                  "Meniuri profesionale care ridică prețul mediu",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
