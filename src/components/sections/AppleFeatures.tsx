import { motion } from "motion/react";

const FEATURES = [
  {
    title: "Meniuri editoriale.",
    desc: "50 de layout-uri Canva pentru restaurant, pizzerie, cafenea, wine bar. Editezi în 5 minute, printezi în aceeași zi.",
    accent: "50 modele",
    color: "var(--terracotta)",
    bg: "var(--cream-soft)",
  },
  {
    title: "Un an de conținut.",
    desc: "365 de postări gata scrise în română — feed, story-uri, reels covers, promoții sezoniere.",
    accent: "365 postări",
    color: "var(--olive)",
    bg: "color-mix(in oklab, var(--olive) 8%, white)",
  },
  {
    title: "Print premium.",
    desc: "Flyere și afișe CMYK 300 DPI care ridică prețul mediu. Design tipografic sobru, print-ready.",
    accent: "40+ fișiere",
    color: "var(--saffron)",
    bg: "color-mix(in oklab, var(--saffron) 9%, white)",
  },
  {
    title: "Calendar 12 luni.",
    desc: "Idei de promoții, texte pentru fiecare platformă, evenimente sezoniere — nu mai stai fără idei duminică seara.",
    accent: "12 luni",
    color: "var(--wine)",
    bg: "color-mix(in oklab, var(--wine) 7%, white)",
  },
];


export function AppleFeatures() {
  return (
    <section id="features" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-[1000px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-[720px]"
        >
          <p className="text-[13px] font-medium text-[color:var(--accent)]">Ce primești</p>
          <h2 className="mt-3 text-[36px] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-[52px]">
            Totul într-un singur kit. <span className="text-foreground/50">Fără abonamente.</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {FEATURES.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="rounded-3xl p-8 sm:p-10"
              style={{ background: f.bg }}
            >
              <p className="text-[13px] font-medium" style={{ color: f.color }}>{f.accent}</p>
              <h3 className="mt-2 text-[24px] font-semibold tracking-tight text-foreground sm:text-[28px]">
                {f.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground/65">{f.desc}</p>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
