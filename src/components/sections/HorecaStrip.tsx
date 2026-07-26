import { motion } from "motion/react";
import { Utensils, Pizza, Coffee, Wine, Beer, CakeSlice } from "lucide-react";

const TYPES = [
  { icon: Utensils, label: "Restaurant", color: "var(--terracotta)" },
  { icon: Pizza, label: "Pizzerie", color: "var(--saffron)" },
  { icon: Coffee, label: "Cafenea", color: "var(--olive)" },
  { icon: Wine, label: "Wine bar", color: "var(--wine)" },
  { icon: Beer, label: "Pub", color: "var(--accent)" },
  { icon: CakeSlice, label: "Cofetărie", color: "var(--terracotta)" },
];

export function HorecaStrip() {
  return (
    <section className="bg-[color:var(--cream-soft)] py-16 sm:py-20">
      <div className="mx-auto max-w-[1000px] px-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="text-center text-[13px] font-medium text-foreground/50"
        >
          Făcut pentru fiecare tip de local
        </motion.p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {TYPES.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[14px] font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
              >
                <Icon size={16} style={{ color: t.color }} />
                {t.label}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
