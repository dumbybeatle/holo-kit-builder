import { motion } from "motion/react";
import { BigDoodles, type BigDoodleItem } from "@/components/motion/BigDoodles";

const STEPS = [
  { n: "01", t: "Cumperi", d: "O singură plată, livrare instant pe email. Fără abonament, fără negocieri.", c: "var(--pop-sun)" },
  { n: "02", t: "Editezi", d: "Deschizi în Canva gratuit, schimbi logo, poze și prețuri. 5 minute per creație.", c: "var(--pop-mint)" },
  { n: "03", t: "Publici", d: "Trimiți la print sau postezi direct. Calendarul îți spune ce urmează.", c: "var(--pop-pink)" },
];

const DOODLES: BigDoodleItem[] = [
  { name: "Waiter", top: "10%", left: "-2%", size: 190, rotate: -10, color: "var(--paper)" },
  { name: "Heart", top: "60%", left: "88%", size: 170, rotate: 12, color: "var(--paper)" },
];

export function ProcessSteps() {
  return (
    <section className="relative overflow-hidden bg-[color:var(--pop-blue)] py-24 sm:py-32">
      <BigDoodles items={DOODLES} opacity={0.18} />
      <div className="relative z-10 mx-auto max-w-[1100px] px-6">
        <h2 className="text-center font-condensed text-[clamp(38px,7vw,84px)] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-[color:var(--paper)]">
          De la plată la postare
          <br />
          <span style={{ color: "var(--pop-lime)" }}>în aceeași zi.</span>
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="hard-card p-8"
              style={{ background: s.c }}
            >
              <p className="font-condensed text-[56px] font-bold leading-none text-[color:var(--ink0)]/25">
                {s.n}
              </p>
              <h3 className="mt-5 font-condensed text-[32px] font-bold uppercase leading-none text-[color:var(--ink0)]">
                {s.t}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[color:var(--ink0)]/75">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
