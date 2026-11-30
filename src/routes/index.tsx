import { createFileRoute } from "@tanstack/react-router";
import { absUrl } from "@/lib/site";
import { PageShell } from "@/components/layout/PageShell";
import { PosterHero } from "@/components/sections/PosterHero";
import { SocialProof } from "@/components/sections/SocialProof";
import { CreationsShowcase } from "@/components/sections/CreationsShowcase";
import { IdeaEngine } from "@/components/sections/IdeaEngine";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { HorecaStrip } from "@/components/sections/HorecaStrip";
import { ReviewsWritten } from "@/components/sections/ReviewsWritten";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Restaurant Marketing Kit România — 1.000+ creații pentru HoReCa" },
      {
        name: "description",
        content:
          "Meniuri, postări, reels, flyere și un calendar de campanii pe 12 luni pentru restaurante. Livrare instant, de la 399 lei.",
      },
      { property: "og:title", content: "Vindem marketing pentru HoReCa — Restaurant Marketing Kit" },
      {
        property: "og:description",
        content: "1.000+ creații editabile, calendar 12 luni, texte în română. De la 399 lei.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: absUrl("/") },
    ],
    links: [{ rel: "canonical", href: absUrl("/") }],
  }),
});

function HomePage() {
  return (
    <PageShell>
      <PosterHero />
      <SocialProof />
      <CreationsShowcase />
      <IdeaEngine />
      <ProcessSteps />
      <HorecaStrip />
      <ReviewsWritten />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </PageShell>
  );
}
