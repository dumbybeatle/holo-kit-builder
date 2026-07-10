import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import caseMenu from "@/assets/case-menu.jpg";
import caseSocial from "@/assets/case-social.jpg";
import casePrint from "@/assets/case-print.jpg";
import caseCalendar from "@/assets/case-calendar.jpg";

type Case = {
  image: string;
  eyebrow: string;
  title: string;
  headline: string;
  body: string;
  link: { to: string; label: string };
  reverse?: boolean;
};

const CASES: Case[] = [
  {
    image: caseMenu,
    eyebrow: "MODUL 01",
    title: "Meniuri",
    headline: "50 de meniuri editoriale — pentru fiecare tip de local.",
    body:
      "Modele Canva pentru restaurant, pizzerie, burger, cafenea, pub, shaormerie și wine bar. Tipografie serif, ierarhie curată, aliniere la standardele Michelin. Editezi în 5 minute, imprimi în aceeași zi.",
    link: { to: "/ce-include", label: "VEZI MODULUL" },
  },
  {
    image: caseSocial,
    eyebrow: "MODUL 02",
    title: "Social",
    headline: "365 de postări — un an întreg de conținut planificat.",
    body:
      "Feed grid, story-uri, reels covers, promoții, happy hour, meniul zilei. Text în română gata scris. Un calendar editorial cap-coadă, nu doar template-uri goale.",
    link: { to: "/demo", label: "VEZI DEMO" },
    reverse: true,
  },
  {
    image: casePrint,
    eyebrow: "MODUL 03",
    title: "Print",
    headline: "Flyere & afișe care ridică prețul mediu.",
    body:
      "Deschidere, angajări, livrare gratuită, cocktail night, Black Friday. Design tipografic sobru — nu clip-art, nu WordArt. Print-ready CMYK 300 DPI.",
    link: { to: "/ce-include", label: "VEZI COLECȚIA" },
  },
  {
    image: caseCalendar,
    eyebrow: "MODUL 04",
    title: "Calendar",
    headline: "Un calendar de marketing pe 12 luni — cu texte gata scrise.",
    body:
      "Idei promoții, texte FB/IG/TikTok, evenimente sezoniere. Ce postezi în Postul Paștelui, la Dragobete, la Halloween. Nu mai stai fără idei duminică seara.",
    link: { to: "/preturi", label: "VEZI PREȚURI" },
    reverse: true,
  },
];

export function EditorialCases() {
  return (
    <section className="bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] space-y-24 px-8 lg:space-y-32 lg:px-16">
        {CASES.map((c) => (
          <CaseBlock key={c.title} c={c} />
        ))}
      </div>
    </section>
  );
}

function CaseBlock({ c }: { c: Case }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
    >
      <div className={`lg:col-span-7 ${c.reverse ? "lg:order-2" : ""}`}>
        <Link to={c.link.to} className="group block overflow-hidden">
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <img
              src={c.image}
              alt={c.headline}
              width={1400}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          </div>
        </Link>
      </div>

      <div className={`lg:col-span-5 ${c.reverse ? "lg:order-1" : ""}`}>
        <div className="mb-4 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.35em] text-cream/40">
          <span className="h-px w-6 bg-cream/30" />
          {c.eyebrow}
        </div>
        <p className="font-condensed text-[42px] font-medium uppercase leading-none tracking-[-0.01em] text-cream">
          {c.title}
        </p>
        <h3 className="mt-6 font-display text-[28px] italic leading-[1.2] text-cream lg:text-[34px]">
          {c.headline}
        </h3>
        <p className="mt-6 max-w-md text-[15px] leading-[1.75] text-cream/65">{c.body}</p>
        <Link
          to={c.link.to}
          className="mt-8 inline-flex items-center gap-3 border-b border-cream/25 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-cream/80 transition-all hover:border-cream hover:text-cream"
        >
          {c.link.label}
          <span>→</span>
        </Link>
      </div>
    </motion.article>
  );
}
