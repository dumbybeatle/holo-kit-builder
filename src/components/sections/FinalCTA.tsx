import { HorecaDoodles } from "@/components/motion/HorecaDoodles";
import { motion } from "motion/react";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[color:var(--carbon)] py-24 sm:py-32">
      <HorecaDoodles opacity={0.12} count={5} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-[720px] px-6 text-center"
      >
        <h2 className="text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-[64px]">
          Începe astăzi.
          <br />
          <span className="text-foreground/50">Publică mâine.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[520px] text-[17px] leading-relaxed text-foreground/65">
          Un an de marketing gata scris, printabil și publicabil — la un preț mai mic decât o zi de agenție.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#preturi"
            className="rounded-full bg-[color:var(--accent)] px-6 py-3 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
          >
            Cumpără kit-ul
          </a>
          <a
            href="/contact"
            className="rounded-full border border-black/10 bg-white px-6 py-3 text-[15px] font-medium text-foreground transition-colors hover:bg-white/80"
          >
            Vorbește cu noi
          </a>
        </div>
      </motion.div>
    </section>
  );
}
