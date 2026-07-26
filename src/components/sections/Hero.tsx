import { HorecaDoodles } from "@/components/motion/HorecaDoodles";
import { motion } from "motion/react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-20 pb-24 sm:pt-28 sm:pb-32">
      <HorecaDoodles opacity={0.14} count={6} />
      <div className="relative z-10 mx-auto max-w-[900px] px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[13px] font-medium text-[color:var(--accent)]"
        >
          Ediția 2026 · România
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 text-[44px] font-semibold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-[72px] lg:text-[88px]"
        >
          Marketing pentru restaurante.
          <br />
          <span className="text-foreground/50">Frumos gândit.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mx-auto mt-6 max-w-[620px] text-[19px] leading-[1.5] text-foreground/65"
        >
          1.000+ șabloane editabile, un calendar de marketing pe 12 luni și texte în română —
          gata de trimis către print sau publicat pe social.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#preturi"
            className="rounded-full bg-[color:var(--accent)] px-6 py-3 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
          >
            Cumpără kit-ul
          </a>
          <a
            href="#features"
            className="inline-flex items-center gap-1 text-[15px] font-medium text-[color:var(--accent)] hover:underline"
          >
            Află mai multe <span aria-hidden>›</span>
          </a>
        </motion.div>
      </div>

      {/* Soft device preview */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-20 max-w-[900px] px-6"
      >
        <div className="relative rounded-[28px] bg-[color:var(--cream-soft)] p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.25)] sm:p-10">
          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            {[
              { t: "Meniuri", n: "50", c: "var(--terracotta)" },
              { t: "Postări", n: "365", c: "var(--olive)" },
              { t: "Flyere", n: "40+", c: "var(--saffron)" },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl bg-white p-5 text-left shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-7">
                <p className="text-[36px] font-semibold tracking-tight sm:text-[52px]" style={{ color: c.c }}>{c.n}</p>
                <p className="mt-1 text-[13px] text-foreground/60">{c.t}</p>
              </div>
            ))}
          </div>
        </div>

      </motion.div>
    </section>
  );
}
