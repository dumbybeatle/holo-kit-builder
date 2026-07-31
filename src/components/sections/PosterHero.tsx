import { motion } from "motion/react";
import { BigDoodles, type BigDoodleItem } from "@/components/motion/BigDoodles";
import { TemplateWall } from "@/components/motion/TemplateWall";

const DOODLES: BigDoodleItem[] = [
  { name: "Pizza", top: "6%", left: "-3%", size: 210, rotate: -12, color: "var(--pop-red)" },
  { name: "Coffee", top: "58%", left: "2%", size: 170, rotate: 8, color: "var(--pop-blue)" },
  { name: "Megaphone", top: "8%", left: "84%", size: 220, rotate: 10, color: "var(--pop-pink)" },
  { name: "Burger", top: "64%", left: "86%", size: 180, rotate: -8, color: "var(--pop-mint)" },
  { name: "Chef", top: "36%", left: "92%", size: 130, rotate: 14, color: "var(--pop-sun)" },
];

const WORDS = ["MENIURI", "POSTĂRI", "FLYERE", "REELS", "CAMPANII", "AFIȘE"];

export function PosterHero() {
  return (
    <section className="relative overflow-hidden bg-[color:var(--paper)] pt-16 pb-14 sm:pt-24">
      <div className="paper-grid absolute inset-0 opacity-70" aria-hidden />
      <TemplateWall opacity={0.09} />
      <BigDoodles items={DOODLES} opacity={0.9} />

      {/* blob de culoare */}
      <div
        aria-hidden
        className="blob absolute left-1/2 top-[18%] h-[420px] w-[560px] -translate-x-1/2 opacity-[0.18]"
        style={{ background: "radial-gradient(closest-side, var(--pop-sun), transparent)" }}
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -10, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: -3 }}
          transition={{ duration: 0.6 }}
          className="hard-card-sm inline-flex items-center gap-2 bg-[color:var(--pop-lime)] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[color:var(--ink0)]"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[color:var(--pop-red)]" />
          Ediția 2026 · România
        </motion.div>

        <h1 className="mt-7 font-condensed text-[clamp(52px,11vw,140px)] font-bold uppercase leading-[1.02] tracking-[-0.03em] text-[color:var(--ink0)]">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="block"
          >
            VINDEM
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="block"
          >
            <span
              className="inline-block -rotate-1 px-4 pb-1 text-[color:var(--paper)]"
              style={{ background: "var(--pop-red)" }}
            >
              MARKETING
            </span>
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="block outline-type"
          >
            PENTRU HORECA
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mx-auto mt-8 max-w-[600px] text-[18px] leading-[1.55] text-[color:var(--ink0)]/75"
        >
          1.000+ creații gata făcute: meniuri, postări, reels, flyere și un calendar de campanii pe
          12 luni. Deschizi, editezi, publici. Fără agenție, fără abonament.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#preturi"
            className="hard-card-sm bg-[color:var(--ink0)] px-7 py-3.5 text-[15px] font-bold uppercase tracking-wide text-[color:var(--paper)] transition-transform hover:-translate-y-0.5"
          >
            Vreau kit-ul →
          </a>
          <a
            href="#creatii"
            className="hard-card-sm bg-[color:var(--pop-sun)] px-7 py-3.5 text-[15px] font-bold uppercase tracking-wide text-[color:var(--ink0)] transition-transform hover:-translate-y-0.5"
          >
            Vezi creațiile
          </a>
        </motion.div>

        {/* cifre sticker */}
        <div className="relative z-20 mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { n: "1.000+", t: "creații", c: "var(--pop-pink)" },
            { n: "365", t: "postări", c: "var(--pop-blue)" },
            { n: "50", t: "meniuri", c: "var(--pop-mint)" },
            { n: "12", t: "luni de campanii", c: "var(--pop-sun)" },
          ].map((k, i) => (
            <motion.div
              key={k.t}
              initial={{ opacity: 0, y: 20, rotate: i % 2 ? 2 : -2 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.08 }}
              whileHover={{ rotate: i % 2 ? -2 : 2, y: -4 }}
              className="hard-card px-4 py-6"
              style={{ background: k.c }}
            >
              <p className="font-condensed text-[40px] font-bold leading-none text-[color:var(--ink0)] sm:text-[52px]">
                {k.n}
              </p>
              <p className="mt-1 text-[12px] font-bold uppercase tracking-[0.14em] text-[color:var(--ink0)]/70">
                {k.t}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* cuvinte în bandă */}
      <div className="relative z-10 mt-16 overflow-hidden border-y-2 border-[color:var(--ink0)] bg-[color:var(--pop-blue)] py-3">
        <div className="marquee flex w-max items-center gap-10">
          {[...WORDS, ...WORDS, ...WORDS].map((w, i) => (
            <span
              key={i}
              className="font-condensed text-[28px] font-bold uppercase tracking-tight text-[color:var(--paper)]"
            >
              {w} <span className="text-[color:var(--pop-lime)]">✳</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
