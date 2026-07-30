import { motion } from "motion/react";
import { BigDoodles, type BigDoodleItem } from "@/components/motion/BigDoodles";

const DOODLES: BigDoodleItem[] = [
  { name: "Megaphone", top: "8%", left: "-4%", size: 230, rotate: -14, color: "var(--ink0)" },
  { name: "Pizza", top: "55%", left: "86%", size: 210, rotate: 12, color: "var(--ink0)" },
  { name: "Coffee", top: "12%", left: "82%", size: 140, rotate: 8, color: "var(--ink0)" },
];

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[color:var(--pop-red)] py-28 sm:py-36">
      <BigDoodles items={DOODLES} opacity={0.18} />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-[900px] px-6 text-center"
      >
        <h2 className="font-condensed text-[clamp(46px,10vw,120px)] font-bold uppercase leading-[0.86] tracking-[-0.04em] text-[color:var(--paper)]">
          Începe azi.
          <br />
          <span style={{ color: "var(--pop-lime)" }}>Publică mâine.</span>
        </h2>
        <p className="mx-auto mt-7 max-w-[540px] text-[17px] leading-relaxed text-[color:var(--paper)]/85">
          Un an de marketing gata gândit, scris și designat — la un preț mai mic decât o zi de
          agenție.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#preturi"
            className="hard-card-sm bg-[color:var(--paper)] px-7 py-3.5 text-[15px] font-bold uppercase tracking-wide text-[color:var(--ink0)] transition-transform hover:-translate-y-0.5"
          >
            Cumpără kit-ul
          </a>
          <a
            href="/contact"
            className="hard-card-sm bg-[color:var(--pop-sun)] px-7 py-3.5 text-[15px] font-bold uppercase tracking-wide text-[color:var(--ink0)] transition-transform hover:-translate-y-0.5"
          >
            Vorbește cu noi
          </a>
        </div>
      </motion.div>
    </section>
  );
}
