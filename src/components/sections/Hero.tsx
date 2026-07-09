import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SplitText } from "@/components/motion/SplitText";
import { Sparkles, Download, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section className="grain relative overflow-hidden pb-24 pt-16 lg:pb-32 lg:pt-24">
      {/* Radial gold glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(1000px 500px at 50% 0%, color-mix(in oklab, var(--gold) 12%, transparent) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 text-center lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto inline-flex items-center gap-2 rounded-full border border-[color:var(--gold)]/30 bg-white/[0.02] px-4 py-1.5 text-xs tracking-widest text-gold uppercase"
        >
          <Sparkles size={12} /> Ediția 2026 · Pentru HoReCa România
        </motion.div>

        <SplitText
          as="h1"
          text="Un an întreg de marketing pentru restaurantul tău."
          className="mt-8 font-display text-4xl leading-[1.05] text-cream sm:text-5xl md:text-6xl lg:text-7xl"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream/70"
        >
          Peste 1.000 de fișiere editabile în Canva — meniuri, postări, flyere, calendare de marketing și AI prompts.
          Livrate instant. Fără designer, fără bătăi de cap.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link to="/preturi" className="btn-gold gold-pulse">
            Cumpără acum — de la 199 lei
          </Link>
          <a href="#testimoniale" className="btn-ghost-gold">
            🎧 Ascultă ce spun clienții
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mx-auto mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-warm"
        >
          <span className="inline-flex items-center gap-1.5"><Download size={12} className="text-gold" /> Descărcare instant</span>
          <span className="inline-flex items-center gap-1.5"><ShieldCheck size={12} className="text-gold" /> Plată securizată Shopify</span>
          <span className="inline-flex items-center gap-1.5">⭐ 4.9 / 187 recenzii</span>
        </motion.div>
      </div>

      {/* Hero mockup composition */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.4, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto mt-20 max-w-5xl px-6"
      >
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-[color:var(--gold)]/25 bg-carbon shadow-elegant">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 30% 40%, rgba(212,175,106,0.15), transparent 50%), radial-gradient(circle at 70% 60%, rgba(184,137,74,0.12), transparent 55%)",
            }}
          />
          <div className="relative grid h-full grid-cols-12 gap-4 p-6 sm:p-10">
            <MockCard className="col-span-5 row-span-2" title="MENIU · Pizzerie" tone="a" />
            <MockCard className="col-span-4" title="Postare IG" tone="b" />
            <MockCard className="col-span-3" title="Story" tone="c" />
            <MockCard className="col-span-3" title="Flyer" tone="d" />
            <MockCard className="col-span-4" title="QR Meniu" tone="e" />
          </div>
        </div>
        <div className="hairline mx-auto mt-6 max-w-md" />
      </motion.div>
    </section>
  );
}

function MockCard({ title, tone, className = "" }: { title: string; tone: string; className?: string }) {
  const tones: Record<string, string> = {
    a: "from-[#3a2418] to-[#1a0f08]",
    b: "from-[#2a1f14] to-[#0f0a06]",
    c: "from-[#241a12] to-[#0d0805]",
    d: "from-[#2f2116] to-[#120b06]",
    e: "from-[#1e1810] to-[#0a0705]",
  };
  return (
    <div className={`relative overflow-hidden rounded-xl border border-white/5 bg-gradient-to-br ${tones[tone]} ${className}`}>
      <div className="absolute left-3 top-3 text-[10px] uppercase tracking-widest text-gold/80">{title}</div>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 70% 30%, rgba(240,217,168,0.25), transparent 50%)",
        }}
      />
      <div className="absolute inset-x-4 bottom-4 space-y-1.5">
        <div className="h-2 w-3/4 rounded bg-cream/20" />
        <div className="h-2 w-1/2 rounded bg-cream/10" />
      </div>
    </div>
  );
}
