import { FadeUp } from "@/components/motion/FadeUp";
import { Star } from "lucide-react";

const REVIEWS = [
  { name: "Mihai T.", type: "Burger House", city: "Brașov", stars: 5, text: "Cel mai bun pachet pentru bani. Am făcut recuperarea investiției într-o săptămână." },
  { name: "Diana V.", type: "Pastry & More", city: "Constanța", stars: 5, text: "Postările sunt frumoase și ușor de personalizat. Chiar arată profesionist." },
  { name: "Cătălin B.", type: "Sports Pub", city: "Sibiu", stars: 5, text: "AI Prompt Pack e genial. Îmi scoate texte de reclame în două minute." },
  { name: "Ana R.", type: "Cofetărie", city: "Oradea", stars: 4, text: "Ar fi util un modul pentru evenimente private. Restul — impecabil." },
  { name: "George D.", type: "Food Truck", city: "București", stars: 5, text: "Flyerele de deschidere mi-au adus coadă în prima zi. Recomand!" },
  { name: "Simona L.", type: "Cafenea", city: "Cluj", stars: 5, text: "Calendarul lunar e o binecuvântare. Nu mai stau cu telefonul înainte de postare." },
];

export function ReviewsWritten() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeUp className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Recenzii scrise</p>
          <h2 className="mt-4 font-display text-4xl text-cream sm:text-5xl">
            4.9 ★ din <span className="font-num">187</span> recenzii verificate.
          </h2>
        </FadeUp>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <FadeUp key={i} delay={(i % 3) * 0.08}>
              <article className="h-full rounded-2xl border border-[color:var(--gold)]/15 bg-carbon p-6">
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: r.stars }).map((_, k) => <Star key={k} size={14} fill="currentColor" />)}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-cream/80">"{r.text}"</p>
                <p className="mt-5 text-xs uppercase tracking-widest text-muted-warm">
                  <span className="text-cream">{r.name}</span> · {r.type} · {r.city}
                </p>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
