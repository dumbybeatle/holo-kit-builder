import { createFileRoute } from "@tanstack/react-router";
import { absUrl } from "@/lib/site";
import { PageShell } from "@/components/layout/PageShell";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { TrustBar } from "@/components/sections/TrustBar";

export const Route = createFileRoute("/preturi")({
  staticData: { sitemap: true },
  component: Page,
  head: () => ({
    meta: [
      { title: "Prețuri — Restaurant Marketing Kit RO (399 / 899 / 1999 lei)" },
      { name: "description", content: "Trei pachete: Starter 399 lei, Pro 899 lei, Studio 1999 lei. Plătești o singură dată, fără abonament, livrare instant." },
      { property: "og:title", content: "Prețuri — de la 399 lei, plată unică" },
      { property: "og:description", content: "Starter, Pro sau Studio — alege ce se potrivește localului tău." },
      { property: "og:url", content: absUrl("/preturi") },
    ],
    links: [{ rel: "canonical", href: absUrl("/preturi") }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        name: "Restaurant Marketing Kit România",
        description: "Sistem complet de marketing pentru HoReCa: 1.000+ fișiere editabile.",
        brand: { "@type": "Brand", name: "Restaurant Marketing Kit RO" },
        offers: [
          { "@type": "Offer", name: "Starter", url: absUrl("/preturi"), availability: "https://schema.org/InStock", price: "399", priceCurrency: "RON" },
          { "@type": "Offer", name: "Pro", url: absUrl("/preturi"), availability: "https://schema.org/InStock", price: "899", priceCurrency: "RON" },
          { "@type": "Offer", name: "Studio", url: absUrl("/preturi"), availability: "https://schema.org/InStock", price: "1999", priceCurrency: "RON" },
        ],
        url: absUrl("/preturi"),
      }),
    }],
  }),
});

function Page() {
  return (
    <PageShell>
      <Pricing headingAs="h1" />
      <TrustBar />
      <FAQ />
    </PageShell>
  );
}
