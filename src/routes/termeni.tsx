import { createFileRoute } from "@tanstack/react-router";
import { absUrl } from "@/lib/site";
import { LegalPage } from "@/components/layout/LegalPage";
import { COMPANY } from "@/lib/shopify";

export const Route = createFileRoute("/termeni")({
  staticData: { sitemap: true },
  component: Page,
  head: () => ({
    meta: [
      { title: "Termeni si conditii — Restaurant Marketing Kit RO" },
      { name: "description", content: "Termenii si conditiile de utilizare a site-ului si de cumparare a pachetului." },
      { property: "og:title", content: "Termeni si conditii" },
      { property: "og:url", content: absUrl("/termeni") },
    ],
    links: [{ rel: "canonical", href: absUrl("/termeni") }],
  }),
});

function Page() {
  return (
    <LegalPage eyebrow="Legal" title="Termeni si conditii" updated="1 iulie 2026">
      <p>Prezentul document reglementeaza utilizarea site-ului si conditiile de cumparare a produsului digital <strong>{COMPANY.brand}</strong>, comercializat de <strong>{COMPANY.name}</strong> (CUI {COMPANY.cui}, {COMPANY.regCom}), cu sediul in {COMPANY.address}.</p>

      <h2>1. Obiect</h2>
      <p>Vindem un pachet digital cu sabloane editabile (Canva si zip) pentru marketingul unitatilor HoReCa. Livrarea se face electronic, prin email, imediat dupa confirmarea platii.</p>

      <h2>2. Comanda si plata</h2>
      <p>Platile sunt procesate prin Shopify, care asigura procesarea securizata prin furnizori autorizati de plati (Stripe, PayPal etc.). Pretul afisat este final, cu TVA inclus.</p>


      <h2>3. Livrare</h2>
      <p>Produsul se livreaza electronic, la adresa de email introdusa la comanda, imediat dupa validarea platii (de regula in cateva minute). Daca dupa 2 ore nu ai primit email-ul, verifica spam si contacteaza-ne la {COMPANY.email}.</p>

      <h2>4. Licenta de utilizare</h2>
      <ul>
        <li>Licenta este comerciala, personala si nelimitata in timp, pentru afacerea cumparatorului.</li>
        <li>Fisierele pot fi editate si folosite pentru una sau mai multe locatii detinute de aceeasi firma.</li>
        <li>Este interzisa revanzarea, redistribuirea publica sau incorporarea sabloanelor intr-un produs concurent.</li>
      </ul>

      <h2>5. Dreptul de retragere (produs digital)</h2>
      <p>Conform art. 16 lit. m din <strong>OUG 34/2014</strong> (transpunere a Directivei 2011/83/UE), consumatorul <strong>nu isi mai poate exercita dreptul de retragere de 14 zile</strong> pentru continut digital care nu este furnizat pe un suport material, daca executarea a inceput cu acordul prealabil expres al consumatorului. La checkout, cumparatorul bifeaza acordul expres pentru livrarea imediata a produsului digital. Prin urmare, <strong>nu oferim garantie comerciala si nu acceptam retururi</strong>. Detalii in <a href="/retur">Politica de retragere</a>.</p>


      <h2>6. Raspundere</h2>
      <p>Rezultatele obtinute prin folosirea materialelor depind de contextul si efortul cumparatorului. Nu garantam un anumit numar de clienti sau o crestere concreta de vanzari.</p>

      <h2>7. Modificari</h2>
      <p>Ne rezervam dreptul de a modifica termenii. Modificarile intra in vigoare la publicarea pe site.</p>

      <h2>8. Legea aplicabila</h2>
      <p>Contractul este guvernat de legea romana. Litigiile se solutioneaza pe cale amiabila sau in fata instantelor competente din Romania. Vezi si <a href="/anpc">informatiile ANPC</a>.</p>

      <h2>9. Contact</h2>
      <p>{COMPANY.email} · {COMPANY.phone}</p>
    </LegalPage>
  );
}
