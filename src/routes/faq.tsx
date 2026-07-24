import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { FAQ } from "@/components/sections/FAQ";

export const Route = createFileRoute("/faq")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Întrebări frecvente — Restaurant Marketing Kit" },
      { name: "description", content: "Răspunsuri la cele mai frecvente întrebări: livrare, licență, retur, TVA." },
      { property: "og:title", content: "Întrebări frecvente" },
      { property: "og:description", content: "Tot ce trebuie să știi despre pachet." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
  }),
});

function Page() {
  return (
    <PageShell>
      <FAQ />
    </PageShell>
  );
}
