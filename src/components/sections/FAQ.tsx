import { motion } from "motion/react";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const ITEMS = [
  {
    q: "Cum primesc fișierele după plată?",
    a: "Imediat. Primești un email cu link-uri de descărcare și acces la toate șabloanele Canva. Fără așteptare, fără curieri.",
  },
  {
    q: "Am nevoie de un cont Canva plătit?",
    a: "Nu. Toate fișierele funcționează cu Canva gratuit. Editezi text, culori, imagini — direct din browser.",
  },
  {
    q: "Pot folosi kit-ul pentru mai multe restaurante?",
    a: "Starter și Pro sunt licențiate pentru un singur local. Studio include licență pentru 5 locații.",
  },
  {
    q: "În ce format primesc fișierele?",
    a: "PDF + șabloane Canva editabile. Le deschizi direct din browser, fără software plătit.",
  },
  {
    q: "Aparate pentru orice tip de local?",
    a: "Da. Restaurant, cafenea, pizzerie, bar, patiserie — toate template-urile sunt adaptabile ușor.",
  },
];

const COLORS = ["var(--pop-sun)", "var(--pop-mint)", "var(--pop-pink)", "var(--pop-lime)", "var(--pop-blue)"];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative overflow-hidden bg-[color:var(--ink0)] py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-[860px] px-6">
        <h2 className="font-condensed text-[clamp(38px,7vw,84px)] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-[color:var(--paper)]">
          Întrebări
          <br />
          <span className="outline-type" style={{ WebkitTextStrokeColor: "var(--pop-lime)" }}>
            frecvente
          </span>
        </h2>

        <div className="mt-12 space-y-3">
          {ITEMS.map((it, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={it.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="hard-card overflow-hidden"
                style={{ background: isOpen ? COLORS[i % COLORS.length] : "var(--paper)" }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-condensed text-[22px] font-bold uppercase leading-none tracking-wide text-[color:var(--ink0)] sm:text-[26px]">
                    {it.q}
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-[color:var(--ink0)] text-[color:var(--ink0)]">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-[15px] leading-relaxed text-[color:var(--ink0)]/80">
                    {it.a}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
