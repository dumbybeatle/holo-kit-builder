import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { TrustBar } from "@/components/sections/TrustBar";

export const Route = createFileRoute("/preturi")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Prețuri — Restaurant Marketing Kit RO (199 / 349 / 499 lei)" },
      { name: "description", content: "Trei pachete: Basic 199 lei, Pro 349 lei, Premium 499 lei. Plată o singură dată, fără abonament, cu factură TVA. Garanție 14 zile." },
      { property: "og:title", content: "Prețuri — de la 199 lei, plată unică" },
      { property: "og:description", content: "Basic, Pro sau Premium — alege ce se potrivește localului tău." },
      { property: "og:url", content: "/preturi" },
    ],
    links: [{ rel: "canonical", href: "/preturi" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        name: "Restaurant Marketing Kit România",
        description: "Sistem complet de marketing pentru HoReCa: 1.000+ fișiere editabile.",
        brand: { "@type": "Brand", name: "Restaurant Marketing Kit RO" },
        offers: [
          { "@type": "Offer", name: "Basic", price: "199", priceCurrency: "RON" },
          { "@type": "Offer", name: "Pro", price: "349", priceCurrency: "RON" },
          { "@type": "Offer", name: "Premium", price: "499", priceCurrency: "RON" },
        ],
        aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "187" },
      }),
    }],
  }),
});

function Page() {
  return (
    <PageShell>
      <Pricing />
      <TrustBar />
      <FAQ />
    </PageShell>
  );
}
