import { createFileRoute } from "@tanstack/react-router";
import { absUrl } from "@/lib/site";
import { LegalPage } from "@/components/layout/LegalPage";
import { COMPANY } from "@/lib/shopify";

export const Route = createFileRoute("/retur")({
  staticData: { sitemap: true },
  component: Page,
  head: () => ({
    meta: [
      { title: "Politica de retragere — Restaurant Marketing Kit RO" },
      { name: "description", content: "Politica de retragere pentru produs digital livrat imediat. Conform OUG 34/2014, dreptul de retragere nu se aplica." },
      { property: "og:title", content: "Politica de retragere" },
      { property: "og:url", content: absUrl("/retur") },
    ],
    links: [{ rel: "canonical", href: absUrl("/retur") }],
  }),
});

function Page() {
  return (
    <LegalPage eyebrow="Legal" title="Politica de retragere" updated="1 iulie 2026">
      <h2>1. Natura produsului</h2>
      <p>Comercializam un <strong>produs digital</strong> (continut digital care nu este furnizat pe un suport material) — pachete de sabloane livrate electronic imediat dupa plata.</p>

      <h2>2. Dreptul legal de retragere</h2>
      <p>Conform art. 16 lit. m din <strong>OUG 34/2014</strong> (transpunere a Directivei 2011/83/UE), consumatorul <strong>nu isi mai poate exercita dreptul de retragere de 14 zile</strong> pentru continut digital care nu este furnizat pe un suport material, daca executarea a inceput cu acordul prealabil expres al consumatorului si cu confirmarea acestuia ca a luat cunostinta de pierderea acestui drept.</p>
      <p>La checkout, cumparatorul bifeaza acordul expres pentru livrarea imediata a produsului digital si confirmarea pierderii dreptului de retragere; livrarea are loc automat imediat dupa plata.</p>

      <h2>3. Fara garantie si fara retur</h2>
      <p>Avand in vedere natura produsului digital livrat imediat, <strong>nu oferim garantie comerciala de satisfactie si nu acceptam retururi sau rambursari</strong>. Recomandam sa citesti cu atentie descrierea pachetului inainte de cumparare si sa ne scrii la <strong>{COMPANY.email}</strong> daca ai intrebari inainte de a plasa comanda — raspundem cu drag.</p>

      <h2>4. Reclamatii</h2>
      <p>Pentru orice reclamatie ne poti scrie la {COMPANY.email}. Raspundem in maxim 30 de zile. Vezi si <a href="/anpc">informatiile ANPC si SAL</a>.</p>
    </LegalPage>
  );
}
