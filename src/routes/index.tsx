import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Hero } from "@/components/sections/Hero";
import { SocialProof } from "@/components/sections/SocialProof";
import { HorecaStrip } from "@/components/sections/HorecaStrip";
import { AppleFeatures } from "@/components/sections/AppleFeatures";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { MuffinScene } from "@/components/motion/MuffinScene";


export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Restaurant Marketing Kit România — 1.000+ șabloane pentru HoReCa" },
      { name: "description", content: "Meniuri, postări, flyere și calendar marketing pentru restaurante. Livrare instant, de la 199 lei." },
      { property: "og:title", content: "Restaurant Marketing Kit România" },
      { property: "og:description", content: "1.000+ șabloane editabile, calendar 12 luni, texte în română. De la 199 lei." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function HomePage() {
  return (
    <PageShell>
      <Hero />
      <SocialProof />
      <AppleFeatures />
      <MuffinScene />
      <HorecaStrip />


      <Pricing />
      <FAQ />
      <FinalCTA />
    </PageShell>
  );
}
