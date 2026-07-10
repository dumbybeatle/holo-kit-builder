import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Hero } from "@/components/sections/Hero";
import { SocialProof } from "@/components/sections/SocialProof";
import { PullQuote } from "@/components/sections/PullQuote";
import { EditorialCases } from "@/components/sections/EditorialCases";
import { TestimonialsAudio } from "@/components/sections/TestimonialsAudio";
import { ReviewsWritten } from "@/components/sections/ReviewsWritten";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Restaurant Marketing Kit România — 1.000+ șabloane editoriale pentru HoReCa" },
      { name: "description", content: "50 modele meniuri, 365 postări, flyere, calendar marketing și AI Prompt Pack. Un an întreg de materiale pentru restaurantul tău. Livrare instant, de la 199 lei." },
      { property: "og:title", content: "Restaurant Marketing Kit România — editorial pentru HoReCa" },
      { property: "og:description", content: "Sistem complet de marketing pentru restaurante — 1.000+ fișiere editabile, calendar 12 luni, texte în română. De la 199 lei." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function HomePage() {
  return (
    <PageShell>
      <Hero />
      <SocialProof />
      <PullQuote />
      <EditorialCases />
      <TestimonialsAudio />
      <ReviewsWritten />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </PageShell>
  );
}
