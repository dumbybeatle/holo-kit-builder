import { FadeUp } from "@/components/motion/FadeUp";

const MOCKS = [
  { title: "Pizza Napoletana", subtitle: "Menu Card · A4", tone: "from-[#4a2617] to-[#1a0d08]" },
  { title: "Happy Hour", subtitle: "Instagram Story", tone: "from-[#2b1f14] to-[#0e0906]" },
  { title: "Cafenea Fall", subtitle: "Post square", tone: "from-[#3a2818] to-[#150c07]" },
  { title: "Burger Night", subtitle: "Flyer A5", tone: "from-[#2f1d10] to-[#0f0705]" },
  { title: "QR Meniu", subtitle: "Tabletop card", tone: "from-[#241a12] to-[#0c0805]" },
  { title: "Meniu zilei", subtitle: "Story vertical", tone: "from-[#33211a] to-[#100907]" },
  { title: "Angajăm", subtitle: "Poster A3", tone: "from-[#3d2b1a] to-[#161008]" },
  { title: "Live Music", subtitle: "Event flyer", tone: "from-[#2a1e15] to-[#0e0906]" },
];

export function MarqueeGallery() {
  return (
    <section className="overflow-hidden py-24" id="mostre">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <FadeUp>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Vezi cu ochii tăi</p>
          <h2 className="mt-4 font-display text-4xl text-cream sm:text-5xl">
            Fiecare fișier — <em className="text-gold">gata de folosit</em>.
          </h2>
        </FadeUp>
      </div>
      <div className="relative mt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-ink to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-ink to-transparent"
        />
        <div className="marquee flex w-max gap-6 py-2">
          {[...MOCKS, ...MOCKS].map((m, i) => (
            <MockPreview key={i} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MockPreview({ title, subtitle, tone }: { title: string; subtitle: string; tone: string }) {
  return (
    <div
      className={`relative aspect-[3/4] w-52 shrink-0 overflow-hidden rounded-xl border border-[color:var(--gold)]/15 bg-gradient-to-br ${tone} transition-transform duration-500 hover:scale-[1.03]`}
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 60% 30%, rgba(240,217,168,0.2), transparent 55%)" }}
      />
      <div className="absolute inset-x-4 top-4 text-[10px] uppercase tracking-widest text-gold/80">
        {subtitle}
      </div>
      <div className="absolute inset-x-4 bottom-6">
        <p className="font-display text-lg text-cream">{title}</p>
        <div className="mt-3 h-1.5 w-14 rounded bg-cream/20" />
        <div className="mt-1.5 h-1.5 w-10 rounded bg-cream/10" />
      </div>
    </div>
  );
}
