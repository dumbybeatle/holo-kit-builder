import { motion } from "motion/react";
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
    <section className="bg-ink py-24 lg:py-32">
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
              CAP. 06 — SCRISORI
            </div>
            <p className="mt-6 font-condensed text-[64px] font-medium uppercase leading-[0.9] tracking-[-0.01em] text-cream lg:text-[88px]">
              4,9 <span className="text-cream/40">/</span> 5
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="font-display text-[24px] italic leading-[1.3] text-cream/80 lg:text-[28px]">
              Din <span className="font-num not-italic text-cream">187</span> de recenzii verificate — proprietari din toată România.
            </h2>
          </div>
        </motion.header>

        <div className="mt-16 grid grid-cols-1 divide-y divide-cream/10 border-b border-cream/10 md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`p-8 lg:p-10 ${i >= 3 ? "md:border-t md:border-cream/10" : ""}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-1 text-cream">
                  {Array.from({ length: r.stars }).map((_, k) => <Star key={k} size={12} fill="currentColor" />)}
                </div>
                <span className="font-num text-[11px] text-cream/40">Nº {(i + 1).toString().padStart(3, "0")}</span>
              </div>
              <p className="mt-8 font-display text-[19px] italic leading-[1.5] text-cream/85">
                "{r.text}"
              </p>
              <div className="mt-8 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.3em] text-cream/50">
                <span className="h-px w-6 bg-cream/20" />
                <span className="text-cream">{r.name}</span>
                <span>·</span>
                <span>{r.type}, {r.city}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
