import { createFileRoute } from "@tanstack/react-router";
import { absUrl } from "@/lib/site";
import { LegalPage } from "@/components/layout/LegalPage";
import { COMPANY } from "@/lib/shopify";

export const Route = createFileRoute("/anpc")({
  staticData: { sitemap: true },
  component: Page,
  head: () => ({
    meta: [
      { title: "ANPC si SAL — Restaurant Marketing Kit RO" },
      { name: "description", content: "Informatii ANPC si solutionarea alternativa a litigiilor pentru consumatori." },
      { property: "og:title", content: "ANPC si SAL" },
      { property: "og:url", content: absUrl("/anpc") },
    ],
    links: [{ rel: "canonical", href: absUrl("/anpc") }],
  }),
});

function Page() {
  return (
    <LegalPage eyebrow="Consumatori" title="ANPC si SAL" updated="1 iulie 2026">
      <p>In calitate de consumator, ai dreptul sa te adresezi Autoritatii Nationale pentru Protectia Consumatorilor (ANPC) sau sa folosesti mecanismele de solutionare alternativa a litigiilor (SAL).</p>

      <h2>Autoritatea Nationala pentru Protectia Consumatorilor (ANPC)</h2>
      <ul>
        <li>Site: <a href="https://anpc.ro" target="_blank" rel="noopener">anpc.ro</a></li>
        <li>Telefon: 021 9551</li>
      </ul>

      <h2>Solutionarea Alternativa a Litigiilor (SAL)</h2>
      <p>Conform Regulamentului (UE) 524/2013, poti apela la platforma online de solutionare a litigiilor a Comisiei Europene:</p>
      <ul>
        <li><a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener">Platforma SOL</a></li>
        <li>Entitati SAL din Romania: <a href="https://anpc.ro/ce-este-sal/" target="_blank" rel="noopener">anpc.ro/ce-este-sal</a></li>
      </ul>

      <h2>Datele operatorului</h2>
      <p>{COMPANY.name}, CUI {COMPANY.cui}, {COMPANY.regCom}, {COMPANY.address}. Contact: {COMPANY.email} · {COMPANY.phone}.</p>
    </LegalPage>
  );
}
