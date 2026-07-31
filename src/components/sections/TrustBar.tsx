import { ShieldCheck, Zap, Headphones, Sparkles } from "lucide-react";
import { FadeUp, Stagger, StaggerItem } from "@/components/motion/FadeUp";

const BADGES = [
  { icon: ShieldCheck, title: "Plată securizată", desc: "Prin Shopify, 3D Secure, TLS 1.3." },
  { icon: Zap, title: "Livrare instant", desc: "Primești fișierele imediat după plată." },
  { icon: Headphones, title: "Suport în română", desc: "Răspundem la orice întrebare pe email." },
  { icon: Sparkles, title: "Update-uri gratuite", desc: "Noi șabloane adăugate în timp, fără costuri ascunse." },
];

export function TrustBar() {
  return (
    <section className="border-y border-[color:var(--gold)]/10 bg-carbon/60 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BADGES.map((b) => {
            const Icon = b.icon;
            return (
              <StaggerItem key={b.title}>
                <div className="flex gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[color:var(--gold)]/30 text-gold">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="font-medium text-cream">{b.title}</p>
                    <p className="mt-1 text-sm text-cream/60">{b.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
        <FadeUp className="mt-6 text-center text-[11px] text-muted-warm">
          *Garanția se aplică conform Politicii de retur. Produs digital — a se consulta secțiunea despre livrarea imediată.
        </FadeUp>
      </div>
    </section>
  );
}
