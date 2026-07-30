import { motion } from "motion/react";
import { Utensils, Pizza, Coffee, Wine, Beer, CakeSlice } from "lucide-react";

const TYPES = [
  { icon: Utensils, label: "Restaurant", color: "var(--pop-red)" },
  { icon: Pizza, label: "Pizzerie", color: "var(--pop-sun)" },
  { icon: Coffee, label: "Cafenea", color: "var(--pop-mint)" },
  { icon: Wine, label: "Wine bar", color: "var(--pop-pink)" },
  { icon: Beer, label: "Pub", color: "var(--pop-blue)" },
  { icon: CakeSlice, label: "Cofetărie", color: "var(--pop-lime)" },
];

export function HorecaStrip() {
  return (
    <section className="border-y-2 border-[color:var(--ink0)] bg-[color:var(--paper)] py-14">
      <div className="mx-auto max-w-[1100px] px-6">
        <p className="text-center text-[12px] font-bold uppercase tracking-[0.24em] text-[color:var(--ink0)]/50">
          Făcut pentru fiecare tip de local
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {TYPES.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, y: 14, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 2 : -2 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                whileHover={{ rotate: 0, y: -4 }}
                className="hard-card-sm inline-flex items-center gap-2 px-5 py-2.5 font-condensed text-[18px] font-bold uppercase tracking-wide text-[color:var(--ink0)]"
                style={{ background: t.color }}
              >
                <Icon size={18} />
                {t.label}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
