import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/layout/LegalPage";
import { COMPANY } from "@/lib/shopify";

export const Route = createFileRoute("/confidentialitate")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Politica de confidentialitate (GDPR) — Restaurant Marketing Kit RO" },
      { name: "description", content: "Cum colectam, folosim si protejam datele tale personale conform GDPR." },
      { property: "og:title", content: "Politica de confidentialitate" },
      { property: "og:url", content: "/confidentialitate" },
    ],
    links: [{ rel: "canonical", href: "/confidentialitate" }],
  }),
});

function Page() {
  return (
    <LegalPage eyebrow="GDPR" title="Politica de confidentialitate" updated="1 iulie 2026">
      <p>Prezenta politica descrie modul in care <strong>{COMPANY.name}</strong> (CUI {COMPANY.cui}), in calitate de operator de date cu caracter personal, prelucreaza datele tale in conformitate cu Regulamentul (UE) 2016/679 (GDPR) si Legea 190/2018.</p>

      <h2>1. Operator si contact</h2>
      <p>{COMPANY.name}, {COMPANY.address}. Email: {COMPANY.email}. Telefon: {COMPANY.phone}.</p>

      <h2>2. Ce date colectam</h2>
      <ul>
        <li><strong>Date de contact:</strong> nume, email, telefon (cand ni le oferi prin formular sau la comanda).</li>
        <li><strong>Date de facturare:</strong> denumire firma, CUI, adresa (la comanda).</li>
        <li><strong>Date de plata:</strong> procesate direct de Shopify si procesatorii sai — nu stocam date de card.</li>
        <li><strong>Date tehnice:</strong> adresa IP, tipul de browser, cookies (cu consimtamant, vezi <a href="/cookies">Politica de cookies</a>).</li>
      </ul>

      <h2>3. Scopurile si temeiul legal</h2>
      <ul>
        <li>Executarea comenzii si livrarea produsului — <em>temei: executarea contractului</em>.</li>
        <li>Emitere factura si obligatii contabile/fiscale — <em>temei: obligatie legala</em>.</li>
        <li>Trimiterea de mostre si comunicari comerciale — <em>temei: consimtamant</em>, retractabil oricand.</li>
        <li>Analytics anonimizat pentru imbunatatirea site-ului — <em>temei: consimtamant</em>.</li>
        <li>Suport clienti — <em>temei: interes legitim</em>.</li>
      </ul>

      <h2>4. Destinatari (imputerniciti si terti)</h2>
      <ul>
        <li><strong>Shopify Inc.</strong> — procesarea comenzilor si a platilor.</li>
        <li><strong>Resend Inc.</strong> — trimiterea email-urilor tranzactionale si de marketing.</li>
        <li><strong>Google LLC</strong> — Google Analytics 4 (doar cu consimtamant), Google Sheets pentru evidenta lead-urilor.</li>
        <li><strong>ElevenLabs</strong> — generarea vocilor pentru testimoniale (nu se trimit date personale ale utilizatorilor).</li>
        <li><strong>ANAF, contabilitate</strong> — cand exista obligatie legala.</li>
      </ul>

      <h2>5. Transferuri in afara UE</h2>
      <p>Unii subimputerniciti (Google, Shopify) pot procesa date in SUA. Transferurile sunt protejate prin Clauze Contractuale Standard (SCC) aprobate de Comisia Europeana.</p>

      <h2>6. Perioada de pastrare</h2>
      <ul>
        <li>Date de facturare: 10 ani (obligatie fiscala).</li>
        <li>Date de contact / marketing: pana la retragerea consimtamantului sau maxim 3 ani de la ultima interactiune.</li>
        <li>Logs tehnice: 12 luni.</li>
      </ul>

      <h2>7. Drepturile tale</h2>
      <p>Ai dreptul de: acces, rectificare, stergere, restrictionare, portabilitate, opozitie, retragere consimtamant (oricand, fara sa afecteze prelucrarea anterioara). Iti poti exercita drepturile trimitand un email la <strong>{COMPANY.email}</strong>. Raspundem in maxim 30 de zile.</p>
      <p>Ai dreptul de a depune plangere la <strong>ANSPDCP</strong> (Autoritatea Nationala de Supraveghere a Prelucrarii Datelor cu Caracter Personal), <a href="https://www.dataprotection.ro" target="_blank" rel="noopener">dataprotection.ro</a>.</p>

      <h2>8. Securitate</h2>
      <p>Aplicam masuri tehnice si organizatorice adecvate: TLS 1.3, control acces, backup regulate.</p>

      <h2>9. Modificari</h2>
      <p>Politica poate fi actualizata. Data ultimei actualizari e afisata mai sus.</p>
    </LegalPage>
  );
}
