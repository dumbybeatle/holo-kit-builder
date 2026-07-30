import { motion } from "motion/react";

type Item = {
  tag: string;
  title: string;
  desc: string;
  bg: string;
  fg: string;
  span: string;
  rotate: number;
};

const ITEMS: Item[] = [
  {
    tag: "Meniuri",
    title: "50 de meniuri care vând",
    desc: "Layout-uri Canva pentru restaurant, pizzerie, cafenea, wine bar. Editezi în 5 minute, printezi azi.",
    bg: "var(--pop-red)",
    fg: "var(--paper)",
    span: "sm:col-span-3 lg:col-span-4 lg:row-span-2",
    rotate: -1,
  },
  {
    tag: "Social",
    title: "365 postări",
    desc: "Un an întreg de feed, story-uri și reels covers, cu textele scrise în română.",
    bg: "var(--pop-lime)",
    fg: "var(--ink0)",
    span: "sm:col-span-3 lg:col-span-4",
    rotate: 1.5,
  },
  {
    tag: "Video",
    title: "Reels & TikTok",
    desc: "Template-uri video verticale, hook-uri gata scrise, subtitrări animate.",
    bg: "var(--pop-blue)",
    fg: "var(--paper)",
    span: "sm:col-span-3 lg:col-span-4",
    rotate: -2,
  },
  {
    tag: "Print",
    title: "Flyere & afișe CMYK",
    desc: "40+ fișiere print-ready la 300 DPI: deschidere, happy hour, livrare, angajări.",
    bg: "var(--pop-sun)",
    fg: "var(--ink0)",
    span: "sm:col-span-3 lg:col-span-5",
    rotate: 1,
  },
  {
    tag: "Calendar",
    title: "12 luni de campanii",
    desc: "Ce postezi de Dragobete, în Post, de Halloween, de Crăciun. Idei + texte, lună de lună.",
    bg: "var(--pop-mint)",
    fg: "var(--ink0)",
    span: "sm:col-span-3 lg:col-span-4",
    rotate: -1.5,
  },
  {
    tag: "AI",
    title: "Prompturi AI",
    desc: "Bibliotecă de prompturi pentru descrieri de preparate, răspunsuri la recenzii și idei de promoții.",
    bg: "var(--pop-pink)",
    fg: "var(--paper)",
    span: "sm:col-span-6 lg:col-span-3",
    rotate: 2,
  },
];

export function CreationsShowcase() {
  return (
    <section id="creatii" className="relative overflow-hidden bg-[color:var(--ink0)] py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="font-condensed text-[clamp(40px,7vw,88px)] font-bold uppercase leading-[0.88] tracking-[-0.03em] text-[color:var(--paper)]"
          >
            Creații,
            <br />
            <span style={{ color: "var(--pop-lime)" }}>nu template-uri goale.</span>
          </motion.h2>
          <p className="max-w-[340px] text-[15px] leading-relaxed text-[color:var(--paper)]/60">
            Fiecare fișier vine cu text scris, cu ofertă gândită și cu un motiv clar pentru care
            clientul intră pe ușă.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-6 lg:grid-cols-12">
          {ITEMS.map((it, i) => (
            <motion.article
              key={it.title}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: it.rotate }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ rotate: 0, y: -6 }}
              className={`hard-card flex flex-col justify-between p-7 sm:p-8 ${it.span}`}
              style={{ background: it.bg, color: it.fg }}
            >
              <span className="hard-card-sm inline-flex w-fit bg-[color:var(--paper)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[color:var(--ink0)]">
                {it.tag}
              </span>
              <div className="mt-10">
                <h3 className="font-condensed text-[30px] font-bold uppercase leading-[0.95] tracking-tight sm:text-[38px]">
                  {it.title}
                </h3>
                <p className="mt-3 max-w-[420px] text-[14px] leading-[1.6] opacity-80">{it.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
