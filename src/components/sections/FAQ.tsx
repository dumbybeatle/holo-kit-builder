import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { FadeUp } from "@/components/motion/FadeUp";

export const FAQ_ITEMS = [
  { q: "Cum primesc fișierele după plată?", a: "Imediat după confirmarea plății prin Shopify primești pe email link-urile Canva și o arhivă zip cu toate fișierele. Ai acces permanent." },
  { q: "Am nevoie de cont Canva plătit?", a: "Nu. Toate șabloanele funcționează perfect pe contul Canva gratuit. Dacă ai Canva Pro, câștigi acces la elemente premium suplimentare." },
  { q: "Pot folosi fișierele pentru mai multe locații?", a: "Da. Licența acoperă utilizare comercială nelimitată pentru afacerea ta (una sau mai multe locații deținute de aceeași firmă)." },
  { q: "Primesc actualizări?", a: "Pachetul Premium include 12 luni de actualizări gratuite: șabloane sezoniere noi, tendințe și materiale pentru sărbători." },
  { q: "Ce cuprinde exact Calendarul de marketing?", a: "Pentru fiecare lună primești idei de promoții, texte gata pentru Facebook și Instagram, idei de clipuri TikTok și evenimente sezoniere relevante pentru HoReCa RO." },
  { q: "Fișierele conțin poze cu drepturi comerciale?", a: "Da, toate imaginile incluse au licență pentru utilizare comercială sau sunt create de noi." },
  { q: "Se emite factură cu TVA?", a: "Da, factura fiscală este emisă automat prin sistemul Shopify pe firma ta (introduci datele la checkout)." },
  { q: "Există garanție?", a: "Ai 14 zile garanție a satisfacției — dacă nu ești mulțumit primești banii înapoi, conform politicii noastre de retur (produs digital)." },
  { q: "Pot revinde șabloanele?", a: "Nu. Licența este pentru folosirea în afacerea ta, nu pentru revânzare sau redistribuire ca produs propriu." },
  { q: "Cum vă contactez pentru suport?", a: "Pe email la contact@[completeaza].ro sau prin formularul de contact. Răspundem în maxim 24h în zilele lucrătoare." },
];

export function FAQ() {
  return (
    <section className="py-24" id="faq">
      <div className="mx-auto max-w-3xl px-6">
        <FadeUp className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Întrebări frecvente</p>
          <h2 className="mt-4 font-display text-4xl text-cream sm:text-5xl">Ce vrei să știi?</h2>
        </FadeUp>

        <Accordion.Root type="single" collapsible className="mt-14 space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <Accordion.Item
              key={i}
              value={`item-${i}`}
              className="overflow-hidden rounded-2xl border border-[color:var(--gold)]/15 bg-carbon"
            >
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-medium text-cream transition-colors hover:text-gold">
                <span>{item.q}</span>
                <ChevronDown size={18} className="shrink-0 text-gold transition-transform duration-300 group-data-[state=open]:rotate-180" />
              </Accordion.Trigger>
              <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                <div className="px-6 pb-5 text-sm leading-relaxed text-cream/70">{item.a}</div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
