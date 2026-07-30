import { motion } from "motion/react";

const REVIEWS = [
  {
    q: "Am scos primul flyer în două ore și weekendul următor terasa era plină. Nu am mai plătit agenție de atunci.",
    n: "Andrei M.",
    r: "Bistro Nord, Cluj",
    c: "var(--pop-sun)",
  },
  {
    q: "Cel mai mult m-a ajutat calendarul. Știu luni dimineața ce postez toată săptămâna.",
    n: "Ioana P.",
    r: "Café Central, Iași",
    c: "var(--pop-mint)",
  },
  {
    q: "Meniurile arată ca la localurile din centru. Prețul mediu pe masă a crescut cu 14%.",
    n: "Radu T.",
    r: "Trattoria Vecchia, București",
    c: "var(--pop-pink)",
  },
  {
    q: "Reels-urile au prins imediat. Primul a făcut 80k vizualizări cu telefonul din bucătărie.",
    n: "Alex D.",
    r: "Burger Union, Timișoara",
    c: "var(--pop-lime)",
  },
];

export function ReviewsWritten() {
  return (
    <section className="relative overflow-hidden bg-[color:var(--paper)] py-24 sm:py-32">
      <div className="paper-grid absolute inset-0 opacity-60" aria-hidden />
      <div className="relative z-10 mx-auto max-w-[1100px] px-6">
        <h2 className="font-condensed text-[clamp(38px,7vw,80px)] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-[color:var(--ink0)]">
          Ce zic
          <span className="ml-3 inline-block -rotate-1 bg-[color:var(--pop-blue)] px-3 text-[color:var(--paper)]">
            localurile
          </span>
        </h2>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {REVIEWS.map((r, i) => (
            <motion.figure
              key={r.n}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.2 : -1.2 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.07 }}
              whileHover={{ rotate: 0, y: -6 }}
              className="hard-card flex flex-col justify-between p-8"
              style={{ background: r.c }}
            >
              <blockquote className="font-display text-[22px] leading-[1.3] text-[color:var(--ink0)] sm:text-[26px]">
                „{r.q}”
              </blockquote>
              <figcaption className="mt-8 text-[12px] font-bold uppercase tracking-[0.16em] text-[color:var(--ink0)]/70">
                {r.n} — {r.r}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
