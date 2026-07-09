import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { FAQ, FAQ_ITEMS } from "@/components/sections/FAQ";

export const Route = createFileRoute("/faq")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Întrebări frecvente — Restaurant Marketing Kit RO" },
      { name: "description", content: "Răspunsuri la cele mai frecvente întrebări: livrare, licență, actualizări, retur, TVA și suport." },
      { property: "og:title", content: "Întrebări frecvente" },
      { property: "og:description", content: "Tot ce trebuie să știi despre pachet." },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    }],
  }),
});

function Page() {
  return (
    <PageShell>
      <FAQ />
    </PageShell>
  );
}
