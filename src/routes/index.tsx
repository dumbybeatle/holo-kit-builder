import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Hero } from "@/components/sections/Hero";
import { SocialProof } from "@/components/sections/SocialProof";
import { Stats } from "@/components/sections/Stats";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { Bento } from "@/components/sections/Bento";
import { MarqueeGallery } from "@/components/sections/Marquee";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TestimonialsAudio } from "@/components/sections/TestimonialsAudio";
import { ReviewsWritten } from "@/components/sections/ReviewsWritten";
import { Pricing } from "@/components/sections/Pricing";
import { RoiCalculator } from "@/components/sections/RoiCalculator";
import { TrustBar } from "@/components/sections/TrustBar";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Restaurant Marketing Kit România — 1.000+ șabloane Canva pentru HoReCa" },
      { name: "description", content: "50 modele meniuri, 365 postări, flyere, calendar marketing și AI Prompt Pack. Un an întreg de materiale pentru restaurantul tău. Livrare instant, de la 199 lei." },
      { property: "og:title", content: "Restaurant Marketing Kit România — 1.000+ șabloane Canva pentru HoReCa" },
      { property: "og:description", content: "50 modele meniuri, 365 postări, flyere, calendar marketing și AI Prompt Pack. Un an întreg de materiale pentru restaurantul tău. Livrare instant, de la 199 lei." },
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
      <Stats />
      <ProblemSolution />
      <Bento />
      <MarqueeGallery />
      <HowItWorks />
      <TestimonialsAudio />
      <ReviewsWritten />
      <Pricing />
      <RoiCalculator />
      <TrustBar />
      <FAQ />
      <FinalCTA />
    </PageShell>
  );
}
