import { createFileRoute } from "@tanstack/react-router";
import { absUrl } from "@/lib/site";
import { PageShell } from "@/components/layout/PageShell";
import { MarqueeGallery } from "@/components/sections/Marquee";
import { TestimonialsAudio } from "@/components/sections/TestimonialsAudio";
import { FadeUp } from "@/components/motion/FadeUp";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const Route = createFileRoute("/demo")({
  staticData: { sitemap: true },
  component: Page,
  head: () => ({
    meta: [
      { title: "Mostre & Demo — vezi șabloanele înainte să cumperi" },
      { name: "description", content: "Galerie de mostre din pachet și recenzii audio de la proprietari de restaurante din România." },
      { property: "og:title", content: "Mostre & Demo" },
      { property: "og:description", content: "Vezi și ascultă înainte să cumperi." },
      { property: "og:url", content: absUrl("/demo") },
    ],
    links: [{ rel: "canonical", href: absUrl("/demo") }],
  }),
});

function Page() {
  return (
    <PageShell>
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <FadeUp>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Demo</p>
            <h1 className="mt-4 font-display text-5xl text-cream">Vezi și ascultă.</h1>
            <p className="mx-auto mt-4 max-w-lg text-cream/70">
              Mostre reale din pachet și recenzii redate de vocea AI ElevenLabs în română.
            </p>
          </FadeUp>
        </div>
      </section>
      <MarqueeGallery />
      <TestimonialsAudio />
      <FinalCTA />
    </PageShell>
  );
}
