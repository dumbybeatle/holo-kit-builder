import { HorecaDoodles } from "@/components/motion/HorecaDoodles";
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
    q: "Există garanție?",
    a: "Da — 14 zile, banii înapoi dacă nu ești mulțumit. Fără întrebări, doar un email.",
  },
  {
    q: "Primesc facturare cu TVA?",
    a: "Da. Firmă românească, factură emisă automat după plată.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32">
      <HorecaDoodles opacity={0.1} count={4} />
      <div className="relative z-10 mx-auto max-w-[760px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-[13px] font-medium text-[color:var(--accent)]">Întrebări frecvente</p>
          <h2 className="mt-3 text-[36px] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-[48px]">
            Bun de știut.
          </h2>
        </motion.div>

        <div className="mt-12">
          {ITEMS.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} className="border-b border-black/[0.08]">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-[16px] font-medium text-foreground sm:text-[18px]">{it.q}</span>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[color:var(--carbon)] text-foreground/70">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-6 text-[15px] leading-relaxed text-foreground/70">{it.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
