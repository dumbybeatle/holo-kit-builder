import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/layout/LegalPage";
import { COMPANY } from "@/lib/shopify";

export const Route = createFileRoute("/retur")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Politica de retur — Restaurant Marketing Kit RO" },
      { name: "description", content: "Politica de retur pentru produs digital, garantie satisfactie 14 zile si drepturile consumatorului conform OUG 34/2014." },
      { property: "og:title", content: "Politica de retur" },
      { property: "og:url", content: "/retur" },
    ],
    links: [{ rel: "canonical", href: "/retur" }],
  }),
});

function Page() {
  return (
    <LegalPage eyebrow="Legal" title="Politica de retur" updated="1 iulie 2026">
      <h2>1. Natura produsului</h2>
      <p>Comercializam un <strong>produs digital</strong> (continut digital care nu este furnizat pe un suport material) — pachete de sabloane livrate electronic imediat dupa plata.</p>

      <h2>2. Dreptul legal de retragere</h2>
      <p>Conform art. 16 lit. m din <strong>OUG 34/2014</strong> (transpunere a Directivei 2011/83/UE), consumatorul <em>nu isi mai poate exercita dreptul de retragere de 14 zile</em> pentru continut digital care nu este furnizat pe un suport material, daca executarea a inceput cu acordul prealabil expres al consumatorului si cu confirmarea acestuia ca a luat cunostinta de pierderea acestui drept.</p>
      <p>La checkout, cumparatorul bifeaza acordul expres pentru livrarea imediata si confirmarea pierderii dreptului de retragere; livrarea are loc automat imediat dupa plata.</p>

      <h2>3. Garantia noastra de satisfactie (14 zile)</h2>
      <p>Independent de cadrul legal de mai sus, oferim o <strong>garantie comerciala de satisfactie de 14 zile</strong>. Daca in 14 zile calendaristice de la cumparare consideri ca pachetul nu iti este util, ne trimiti un email la <strong>{COMPANY.email}</strong> cu:</p>
      <ul>
        <li>numarul comenzii;</li>
        <li>emailul cu care ai cumparat;</li>
        <li>motivul (util pentru imbunatatire).</li>
      </ul>
      <p>Rambursam integral suma platita in maxim 14 zile lucratoare, pe aceeasi metoda de plata. Iti solicitam sa stergi fisierele descarcate si sa nu le mai folosesti.</p>

      <h2>4. Exceptii de la garantia comerciala</h2>
      <ul>
        <li>daca s-a constatat utilizare comerciala dovedita a materialelor;</li>
        <li>daca solicitarea depaseste 14 zile de la cumparare.</li>
      </ul>

      <h2>5. Reclamatii</h2>
      <p>Pentru orice reclamatie ne poti scrie la {COMPANY.email}. Raspundem in maxim 30 de zile. Vezi si <a href="/anpc">informatiile ANPC si SAL</a>.</p>
    </LegalPage>
  );
}
