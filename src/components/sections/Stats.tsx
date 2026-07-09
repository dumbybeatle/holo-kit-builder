import { CountUp } from "@/components/motion/CountUp";
import { FadeUp } from "@/components/motion/FadeUp";

const STATS = [
  { to: 1000, suffix: "+", label: "fișiere editabile" },
  { to: 365, suffix: "", label: "postări pentru un an" },
  { to: 50, suffix: "+", label: "modele de meniu" },
  { to: 12, suffix: "", label: "categorii HoReCa" },
];

export function Stats() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATS.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.08} className="text-center">
              <p className="font-num text-5xl text-gold sm:text-6xl">
                <CountUp to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm uppercase tracking-widest text-muted-warm">
                {s.label}
              </p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
