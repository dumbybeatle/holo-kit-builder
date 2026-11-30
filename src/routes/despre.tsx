import { createFileRoute } from "@tanstack/react-router";
import { absUrl } from "@/lib/site";
import { PageShell } from "@/components/layout/PageShell";
import { FadeUp } from "@/components/motion/FadeUp";

export const Route = createFileRoute("/despre")({
  staticData: { sitemap: true },
  component: Page,
  head: () => ({
    meta: [
      { title: "Despre noi — Restaurant Marketing Kit RO" },
      { name: "description", content: "Suntem o echipă de designeri și consultanți HoReCa care ajută restaurantele din România să arate profesionist fără să plătească o mie de lei pe lună la agenție." },
      { property: "og:title", content: "Despre noi" },
      { property: "og:description", content: "Ce ne motivează și pe cine ajutăm." },
      { property: "og:url", content: absUrl("/despre") },
    ],
    links: [{ rel: "canonical", href: absUrl("/despre") }],
  }),
});

function Page() {
  return (
    <PageShell>
      <section className="py-24">
        <div className="mx-auto max-w-3xl px-6">
          <FadeUp>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Despre noi</p>
            <h1 className="mt-4 font-display text-5xl text-cream sm:text-6xl">
              Ridicăm barul pentru <em className="text-gold">HoReCa română</em>.
            </h1>
          </FadeUp>
          <FadeUp delay={0.1} className="mt-10 space-y-6 text-lg leading-relaxed text-cream/80">
            <p>
              Suntem o mică echipă de designeri și oameni de marketing care lucrează cu restaurante de peste 8 ani. Am văzut de aproape aceeași problemă: proprietari talentați, mâncare excelentă, dar comunicare vizuală slabă și haotică.
            </p>
            <p>
              Restaurant Marketing Kit s-a născut din nevoia de a strânge tot ce funcționează într-un singur pachet. Fără agenție, fără abonamente, fără să reinventezi roata.
            </p>
            <p>
              Fiecare șablon din pachet a fost folosit real, într-un local real. Nimic decorativ.
            </p>
          </FadeUp>
        </div>
      </section>
    </PageShell>
  );
}
