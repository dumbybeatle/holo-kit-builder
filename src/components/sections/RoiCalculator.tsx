import { useState } from "react";
import { FadeUp } from "@/components/motion/FadeUp";

export function RoiCalculator() {
  const [postsPerMonth, setPostsPerMonth] = useState(20);
  const [designerRate, setDesignerRate] = useState(80);
  const yearlyCost = postsPerMonth * 12 * designerRate;
  const savings = Math.max(0, yearlyCost - 349);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-4xl px-6">
        <FadeUp className="rounded-3xl border border-[color:var(--gold)]/20 bg-carbon p-8 sm:p-12">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Calculator ROI</p>
          <h2 className="mt-3 font-display text-3xl text-cream sm:text-4xl">
            Cât economisești într-un an?
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <Slider
              label="Materiale pe lună"
              value={postsPerMonth}
              min={5} max={60} step={1}
              onChange={setPostsPerMonth}
              suffix=" postări/flyere"
            />
            <Slider
              label="Cost mediu designer freelance"
              value={designerRate}
              min={30} max={200} step={5}
              onChange={setDesignerRate}
              suffix=" lei / material"
            />
          </div>

          <div className="mt-10 grid gap-4 rounded-2xl border border-[color:var(--gold)]/15 bg-ink p-6 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-warm">Cost anual designer</p>
              <p className="mt-1 font-num text-3xl text-cream/80">{yearlyCost.toLocaleString("ro-RO")} lei</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-gold">Economie cu pachetul Pro</p>
              <p className="mt-1 font-num text-3xl gold-text">{savings.toLocaleString("ro-RO")} lei</p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function Slider({ label, value, min, max, step, onChange, suffix }: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; suffix: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label className="text-sm text-cream/70">{label}</label>
        <span className="font-num text-lg text-gold">{value}<span className="ml-1 text-xs text-muted-warm">{suffix}</span></span>
      </div>
      <input
        type="range"
        min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-[color:var(--gold)]"
      />
    </div>
  );
}
