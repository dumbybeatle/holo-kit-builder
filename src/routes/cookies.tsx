import { createFileRoute } from "@tanstack/react-router";
import { absUrl } from "@/lib/site";
import { LegalPage } from "@/components/layout/LegalPage";
import { openConsentModal } from "@/lib/consent";

export const Route = createFileRoute("/cookies")({
  staticData: { sitemap: true },
  component: Page,
  head: () => ({
    meta: [
      { title: "Politica de cookies — Restaurant Marketing Kit RO" },
      { name: "description", content: "Ce sunt cookies-urile pe care le folosim, in ce scop si cum le poti gestiona." },
      { property: "og:title", content: "Politica de cookies" },
      { property: "og:url", content: absUrl("/cookies") },
    ],
    links: [{ rel: "canonical", href: absUrl("/cookies") }],
  }),
});

function Page() {
  return (
    <LegalPage eyebrow="Cookies" title="Politica de cookies" updated="1 iulie 2026">
      <p>Un cookie este un fisier de mici dimensiuni stocat de browser pe dispozitivul tau, care ne ajuta sa recunoastem preferintele tale sau sa masuram anonimizat modul de folosire a site-ului.</p>

      <h2>Categorii pe care le folosim</h2>
      <h3>Strict necesare (mereu active)</h3>
      <ul>
        <li><code>cookie-consent-v1</code> — memoreaza alegerea ta legata de consimtamant (12 luni).</li>
        <li>Cookies de sesiune Shopify la checkout — necesare pentru procesarea comenzii.</li>
      </ul>

      <h3>Functionale (optional)</h3>
      <ul>
        <li>Preferinte de interfata (tema, limba).</li>
      </ul>

      <h3>Analytics (optional)</h3>
      <ul>
        <li><code>_ga</code>, <code>_ga_*</code> — Google Analytics 4, ne ajuta sa intelegem anonimizat cum e folosit site-ul (25 luni). IP-ul este anonimizat.</li>
      </ul>

      <h3>Marketing (optional)</h3>
      <ul>
        <li>Meta Pixel / TikTok Pixel — folosite doar daca activam campanii; incarcate exclusiv cu consimtamant.</li>
      </ul>

      <h2>Cum gestionezi preferintele</h2>
      <p>Poti reveni oricand asupra alegerii facand click pe butonul de mai jos sau pe linkul <em>Setari cookies</em> din subsolul site-ului.</p>
      <p><button onClick={openConsentModal} className="btn-gold text-sm mt-2">Deschide setarile de cookies</button></p>

      <h2>Cookies terte</h2>
      <p>Serviciile terte (Google, Shopify, Meta) pot seta propriile cookies, guvernate de politicile lor. Vezi si <a href="/confidentialitate">Politica de confidentialitate</a>.</p>
    </LegalPage>
  );
}
