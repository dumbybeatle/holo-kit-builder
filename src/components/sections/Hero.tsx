import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import heroMenu from "@/assets/hero-menu.jpg";
import { Award, Sparkles, ShieldCheck, Star, Flame } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink pb-20 pt-16 lg:pb-32 lg:pt-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-16">
        {/* Left column — editorial copy */}
        <div className="relative z-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.35em] text-cream/50"
          >
            <span className="h-px w-8 bg-cream/30" />
            Ediția 2026 · România
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-condensed text-[15vw] font-medium uppercase leading-[0.9] tracking-[-0.01em] text-[color:var(--cream)] sm:text-[10vw] lg:text-[6.5vw] xl:text-[104px]"
          >
            Restaurant
            <br />
            Marketing
            <br />
            <span className="italic font-display font-normal text-[color:var(--cream)]/95" style={{ letterSpacing: "-0.02em" }}>
              Kit.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="mt-8 max-w-lg text-[15px] leading-[1.75] text-cream/70"
          >
            Restaurantele cu identitate nu se construiesc cu template-uri generice. Îți dăm{" "}
            <strong className="font-medium text-cream">1.000+ fișiere editabile</strong> și un{" "}
            <strong className="font-medium text-cream">calendar de marketing pe 12 luni</strong> — meniuri, postări, flyere, calendar și AI prompts. De la strategie la execuție.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-8"
          >
            <Link
              to="/preturi"
              className="group relative inline-flex items-center gap-3 bg-[color:var(--cream)] px-10 py-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink transition-colors duration-500 hover:bg-white"
            >
              Cumpără Kit-ul
              <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </Link>
            <a href="#testimoniale" className="group inline-flex items-center gap-2 border-b border-cream/20 pb-1 text-[11px] font-medium uppercase tracking-[0.25em] text-cream/70 transition-colors hover:text-cream">
              🎧 Ascultă recenziile
            </a>
          </motion.div>

          {/* Ribbon badges — Christoph Gey style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.75 }}
            className="mt-14 flex flex-wrap gap-2.5"
          >
            {[
              { Icon: Award, label: "Awwwards" },
              { Icon: Star, label: "4.9/5" },
              { Icon: Flame, label: "500+" },
              { Icon: ShieldCheck, label: "SSL" },
              { Icon: Sparkles, label: "AI" },
            ].map(({ Icon, label }, i) => (
              <Ribbon key={i} label={label} Icon={Icon} />
            ))}
          </motion.div>
        </div>

        {/* Right column — portrait/hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src={heroMenu}
              alt="Meniu editorial restaurant premium"
              width={1024}
              height={1280}
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(11,11,12,0.6) 0%, rgba(11,11,12,0) 30%, rgba(11,11,12,0) 100%)",
              }}
            />
          </div>
          {/* corner mark */}
          <div className="absolute right-4 top-4 rotate-90 text-[9px] font-medium uppercase tracking-[0.5em] text-cream/40">
            Editorial · 2026
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Ribbon({ label, Icon }: { label: string; Icon: React.ComponentType<{ size?: number }> }) {
  return (
    <div className="group relative">
      <div
        className="flex flex-col items-center justify-center gap-1 border border-cream/15 bg-cream/[0.03] px-3 py-3 text-cream/70 transition-all hover:border-cream/40 hover:text-cream"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)", minWidth: "58px", minHeight: "68px" }}
      >
        <Icon size={14} />
        <span className="text-[8px] font-medium uppercase tracking-[0.15em]">{label}</span>
      </div>
    </div>
  );
}
