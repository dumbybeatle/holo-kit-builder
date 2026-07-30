import { motion } from "motion/react";
import { useState } from "react";

const IDEAS = [
  { m: "IAN", t: "„Detox după sărbători” — meniu light, 3 feluri, promovat 7 zile.", c: "var(--pop-mint)" },
  { m: "FEB", t: "Dragobete: masă pentru doi + desert din partea casei. Story countdown.", c: "var(--pop-pink)" },
  { m: "MAR", t: "Mărțișor pe farfurie — reel cu prep-ul din bucătărie, sunet trending.", c: "var(--pop-sun)" },
  { m: "APR", t: "Meniu de Paște, comandă în avans. Flyer A5 + campanie de vecinătate.", c: "var(--pop-lime)" },
  { m: "MAI", t: "Deschidem terasa: afiș, 10 postări, cocktail semnătură.", c: "var(--pop-blue)" },
  { m: "IUN", t: "Happy hour 17–19. Poster vitrină + reminder zilnic în story.", c: "var(--pop-red)" },
];

export function IdeaEngine() {
  const [active, setActive] = useState(0);
  return (
    <section className="relative overflow-hidden bg-[color:var(--paper)] py-24 sm:py-32">
      <div className="paper-grid absolute inset-0 opacity-60" aria-hidden />
      <div className="relative z-10 mx-auto max-w-[1100px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <span className="hard-card-sm inline-block -rotate-2 bg-[color:var(--pop-pink)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[color:var(--paper)]">
            Motorul de idei
          </span>
          <h2 className="mt-6 max-w-[820px] font-condensed text-[clamp(38px,7vw,80px)] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-[color:var(--ink0)]">
            Nu mai stai duminică seara fără idei de postat.
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-wrap gap-2 lg:col-span-4 lg:flex-col">
            {IDEAS.map((it, i) => (
              <button
                key={it.m}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className="hard-card-sm px-5 py-2.5 text-left font-condensed text-[18px] font-bold uppercase tracking-wide transition-transform hover:-translate-y-0.5"
                style={{
                  background: active === i ? it.c : "var(--paper)",
                  color: "var(--ink0)",
                }}
              >
                {it.m}
              </button>
            ))}
          </div>

          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.4 }}
            className="hard-card flex min-h-[260px] flex-col justify-between p-8 lg:col-span-8"
            style={{ background: IDEAS[active].c }}
          >
            <p className="font-condensed text-[64px] font-bold leading-none text-[color:var(--ink0)]/25">
              {String(active + 1).padStart(2, "0")}
            </p>
            <p className="mt-6 font-display text-[26px] leading-[1.2] text-[color:var(--ink0)] sm:text-[34px]">
              {IDEAS[active].t}
            </p>
            <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.18em] text-[color:var(--ink0)]/60">
              + text gata scris pentru Facebook, Instagram și TikTok
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
