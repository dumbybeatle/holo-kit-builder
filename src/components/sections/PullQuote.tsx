import { motion } from "motion/react";

export function PullQuote() {
  return (
    <section className="bg-ink py-32 lg:py-40">
      <div className="mx-auto max-w-5xl px-8 text-center lg:px-16">
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[32px] italic leading-[1.25] text-cream sm:text-[42px] lg:text-[54px]"
        >
          „Un restaurant cu identitate nu se construiește cu template-uri generice — se construiește cu <span className="not-italic font-normal">grijă editorială</span>, sistem și consecvență."
        </motion.blockquote>
        <div className="mt-10 space-y-1">
          <p className="text-sm font-medium tracking-wide text-cream">Restaurant Marketing Kit</p>
          <p className="text-[10px] uppercase tracking-[0.35em] text-cream/40">— Ediția de colecție 2026 —</p>
        </div>
      </div>
    </section>
  );
}
