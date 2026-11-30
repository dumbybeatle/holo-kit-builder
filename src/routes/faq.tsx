import { createFileRoute } from "@tanstack/react-router";
import { absUrl } from "@/lib/site";
import { PageShell } from "@/components/layout/PageShell";
import { FAQ } from "@/components/sections/FAQ";

export const Route = createFileRoute("/faq")({
  staticData: { sitemap: true },
  component: Page,
  head: () => ({
    meta: [
      { title: "Întrebări frecvente — Restaurant Marketing Kit" },
      { name: "description", content: "Răspunsuri la cele mai frecvente întrebări: livrare, licență, formate." },
      { property: "og:title", content: "Întrebări frecvente" },
      { property: "og:description", content: "Tot ce trebuie să știi despre pachet." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absUrl("/faq") },
    ],
    links: [{ rel: "canonical", href: absUrl("/faq") }],
  }),
});

function Page() {
  return (
    <PageShell>
      <FAQ />
    </PageShell>
  );
}
