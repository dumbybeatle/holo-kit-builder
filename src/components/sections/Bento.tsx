import { FadeUp, Stagger, StaggerItem } from "@/components/motion/FadeUp";
import {
  Utensils, Instagram, Megaphone, QrCode, CalendarDays,
  Camera, FileText, Sparkles, Gift,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Item = { icon: LucideIcon; title: string; desc: string; span?: string };

const ITEMS: Item[] = [
  { icon: Utensils, title: "Meniuri editabile", desc: "30-50 modele Canva: restaurant, pizzerie, burger, cafenea, pub, shaormerie.", span: "md:col-span-2 md:row-span-2" },
  { icon: Instagram, title: "365 postări social", desc: "Story-uri, reels covers, promoții, happy hour, meniul zilei." },
  { icon: Megaphone, title: "Flyere & afișe", desc: "Deschidere, angajări, livrare gratuită, cocktail night, Black Friday." },
  { icon: QrCode, title: "Meniu QR", desc: "Design + instrucțiuni implementare, variante masă și vitrină." },
  { icon: CalendarDays, title: "Calendar marketing", desc: "Idei promoții, texte FB/IG, TikTok și evenimente sezoniere lunar." },
  { icon: Camera, title: "Foto & mockups", desc: "Imagini pentru meniuri, fundaluri, pictograme preparate și băuturi." },
  { icon: FileText, title: "Texte gata scrise", desc: "Lansare, reducere, mulțumire, răspuns recenzii, meniul zilei." },
  { icon: Sparkles, title: "AI Prompt Pack", desc: "Prompts pentru postări, reclame Meta/TikTok, email, descrieri produse." },
  { icon: Gift, title: "Bonus", desc: "Checklist deschidere, calculator cost & adaos, planner stocuri și personal." },
];

export function Bento() {
  return (
    <section className="relative py-24" id="ce-include">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Ce primești</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-cream sm:text-5xl">
            Un sistem complet, <em className="text-gold">nu doar template-uri</em>.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-cream/70">
            Nouă module care acoperă tot ce înseamnă marketing pentru un local — de la meniu până la reclame TikTok.
          </p>
        </FadeUp>

        <Stagger className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-5">
          {ITEMS.map((it) => (
            <StaggerItem key={it.title} className={it.span}>
              <BentoCard item={it} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function BentoCard({ item }: { item: Item }) {
  const Icon = item.icon;
  return (
    <div className="group relative h-full min-h-[220px] overflow-hidden rounded-2xl border border-[color:var(--gold)]/15 bg-carbon p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-[color:var(--gold)]/60 hover:shadow-[0_25px_60px_-20px_rgba(212,175,106,0.35)]">
      <div
        aria-hidden
        className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-60"
        style={{ background: "var(--gradient-gold)" }}
      />
      <div className="relative flex h-full flex-col">
        <div className="mb-6 grid h-11 w-11 place-items-center rounded-xl border border-[color:var(--gold)]/30 bg-ink text-gold transition-transform duration-500 group-hover:rotate-6">
          <Icon size={20} />
        </div>
        <h3 className="font-display text-2xl text-cream">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-cream/65">{item.desc}</p>
      </div>
    </div>
  );
}
