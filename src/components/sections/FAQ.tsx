import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { motion } from "motion/react";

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
    <section className="bg-ink py-24 lg:py-32" id="faq">
      <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-end gap-10 border-b border-cream/10 pb-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.35em] text-cream/40">
              <span className="h-px w-6 bg-cream/30" />
              CAP. 08 — ÎNTREBĂRI
            </div>
            <p className="mt-6 font-condensed text-[64px] font-medium uppercase leading-[0.9] tracking-[-0.01em] text-cream lg:text-[88px]">
              Ce vrei să știi
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="font-display text-[22px] italic leading-[1.4] text-cream/70 lg:text-[26px]">
              Zece răspunsuri clare — livrare, licență, actualizări, facturare.
            </h2>
          </div>
        </motion.header>

        <Accordion.Root type="single" collapsible className="mt-8">
          {FAQ_ITEMS.map((item, i) => (
            <Accordion.Item
              key={i}
              value={`item-${i}`}
              className="group border-b border-cream/10"
            >
              <Accordion.Trigger className="flex w-full items-center gap-8 py-8 text-left transition-colors hover:text-cream">
                <span className="font-num text-[11px] uppercase tracking-[0.3em] text-cream/40 shrink-0 w-12">
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-[20px] italic leading-[1.3] text-cream lg:text-[24px]">
                  {item.q}
                </span>
                <Plus
                  size={20}
                  className="shrink-0 text-cream/60 transition-transform duration-500 group-data-[state=open]:rotate-45"
                />
              </Accordion.Trigger>
              <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12">
                  <div className="lg:col-span-8 lg:col-start-3">
                    <p className="text-[15px] leading-[1.75] text-cream/65">{item.a}</p>
                  </div>
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
