import { createFileRoute } from "@tanstack/react-router";
import { absUrl } from "@/lib/site";
import { PageShell } from "@/components/layout/PageShell";
import { Bento } from "@/components/sections/Bento";
import { MarqueeGallery } from "@/components/sections/Marquee";
import { TrustBar } from "@/components/sections/TrustBar";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { FadeUp } from "@/components/motion/FadeUp";

export const Route = createFileRoute("/ce-include")({
  staticData: { sitemap: true },
  component: Page,
  head: () => ({
    meta: [
      { title: "Ce conține pachetul — Restaurant Marketing Kit RO" },
      { name: "description", content: "Detaliat: meniuri editabile, 365 postări, flyere, meniu QR, calendar marketing, foto, texte, AI Prompt Pack și bonusuri pentru restaurantul tău." },
      { property: "og:title", content: "Ce conține pachetul" },
      { property: "og:description", content: "Un sistem complet de marketing pentru HoReCa: peste 1.000 de fișiere editabile." },
      { property: "og:url", content: absUrl("/ce-include") },
    ],
    links: [{ rel: "canonical", href: absUrl("/ce-include") }],
  }),
});

function Page() {
  return (
    <PageShell>
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <FadeUp>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Pachetul complet</p>
            <h1 className="mt-4 font-display text-5xl leading-tight text-cream sm:text-6xl">
              Fiecare fișier are un <em className="text-gold">rol clar</em>.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-cream/70">
              Nu îți vindem un teanc de PDF-uri. Îți dăm un sistem pe care îl poți folosi luni de zile fără să te blochezi.
            </p>
          </FadeUp>
        </div>
      </section>
      <Bento />
      <MarqueeGallery />
      <TrustBar />
      <FinalCTA />
    </PageShell>
  );
}
