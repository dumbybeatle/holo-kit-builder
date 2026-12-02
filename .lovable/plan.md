# Restaurant Kit → platformă internațională de marketing AI: plan revizuit (v2)

## 1. Audit: ce am confirmat vs. ce presupunem

### Confirmat prin citirea codului și a migrărilor
- **Stack:** React 19, TanStack Start/Router, Vite, Tailwind 4, Lovable Cloud (bază de date + autentificare).
- **Pagini publice (RO, HoReCa):** `/`, `/preturi`, `/ce-include`, `/despre`, `/demo`, `/faq`, `/contact`, `/termeni`, `/confidentialitate`, `/cookies`, `/retur`, `/anpc`, `/blog`, `/blog/$slug`.
- **Autentificare:** `/login`, `/reset-password`, `/auth/callback`, pagina de consimțământ OAuth. Nu există panou de client.
- **MCP:** `src/routes/mcp.ts` și 3 instrumente, toate doar de citire (blog și planuri publice).
- **Baza de date:** doar `blog_likes`, `blog_comments` și funcția `toggle_blog_like`. Nu există tabele pentru organizații, branduri, comenzi, credite, joburi AI sau fișiere. Nu există spațiu de stocare pentru fișiere.
- **Plăți:** nu există niciun cod de plată în proiect.
  - `src/lib/shopify.ts` are doar URL-uri placeholder.
  - Datele firmei din `COMPANY` sunt încă „[COMPLETEAZĂ]”.
  - `src/lib/marketing-plans.ts` are prețurile vechi, neaprobate.
- **`/api/tts`** depinde de un serviciu extern neconfigurat și răspunde 503.
- **`/api/public/lead`** este public, fără limită de cereri. Trimite email doar prin Resend, care nu e configurat, și nu salvează nimic.

### Presupuneri, neverificate sau nedecise
- Furnizorul de plăți și politica de rambursare: decizii viitoare. Le luăm după o comparație separată a opțiunilor și după verificarea condițiilor actuale ale fiecărui furnizor.
- Starea site-ului publicat poate diferi de preview. Nu am verificat-o.

## 2. Blogul și schema nouă
- Tabelele de blog nu au legături cu alte tabele. Schema nouă (organizații, branduri etc.) nu le atinge, deci blogul rămâne funcțional.
- Riscuri existente, pe care **nu** le schimbăm acum:
  - comentariile se publică instant, fără moderare și fără limită de cereri;
  - like-urile se pot umfla generând `visitor_id` noi;
  - oricine poate citi comentariile.
- Remediere propusă ca micro-etapă separată (M-blog, mai jos).

## 3. Arhitectura țintă (Lovable Cloud, fără servicii externe în fazele timpurii)

```text
Browser (UI, limba interfeței)
   │  apeluri autentificate
   ▼
Funcții server (createServerFn)  ── validare, autorizare, limite, audit
   ├─> DB Lovable Cloud (RLS pe organizație ca a doua barieră)
   ├─> Storage privat Lovable Cloud (fișiere generate, link-uri semnate)
   └─> Lovable AI Gateway (text + imagine; singurul procesator AI)

Mai târziu: furnizor de plăți (de ales) ──webhook semnat──> comenzi → drepturi
```

- Interfața nu scrie niciodată direct credite, comenzi sau roluri.
- Drepturile (entitlements) pot fi acordate inițial manual sau din testare internă, independent de plăți. Plata devine o simplă sursă de drepturi.
- Creditele se țin într-un registru append-only (`credit_ledger`), iar soldul se calculează din el.
- Costurile pe tip de generare stau într-un tabel configurabil, nu în cod.
- Limba interfeței este separată de limba conținutului generat. Profilul de brand păstrează țara, orașul, limba de conținut, fusul orar, moneda și formatele locale.

## 4. Pachete: ipoteză comercială, nimic aprobat

Fiecare dimensiune se configurează separat în admin:

| Dimensiune | Launch | Growth | Agency |
|---|---|---|---|
| Preț orientativ (de validat) | mic | mediu | mare |
| Credite incluse | ex. 300 | ex. 1.000 | ex. 3.500 |
| Branduri | 1 | 3 | 10–15 |
| Utilizatori | 1 | 3 | 10 |
| Păstrare fișiere | ex. 6 luni | ex. 12 luni | ex. 24 luni |
| Licență | comercială, un business | comercială | pentru clienții proprii |
| Suport | email | prioritar | prioritar + onboarding |

Plus pachete suplimentare de credite (top-up). Nimic nelimitat. Fără promisiuni de editabilitate în Canva.

### Elemente deschise, toate configurabile
- valabilitatea creditelor;
- costul în credite pe text și pe imagine (diferit după model sau rezoluție);
- monedele;
- prețurile pe regiuni.

Nu presupunem nicio listă fixă de monede.

### Cum validăm marja înainte de a fixa prețurile
1. Înregistrăm pe fiecare job: modelul, tokenii sau imaginile, durata și costul estimat.
2. Rulăm un set fix de generări reprezentative (de exemplu 50 de texte și 50 de imagini pe 5 categorii de business) și calculăm costul mediu și costul de vârf (p95).
3. Calculăm costul unui credit, apoi prețul pachetului pentru o marjă țintă (de exemplu cel puțin 70%), cu plafon pentru generările repetate.
4. Revizuim după primele utilizări reale și ajustăm doar tabelul de costuri, fără modificări de cod.

## 5. Roadmap pe micro-etape

Fiecare micro-etapă e un pas mic, cu propriul test și propriul rollback. Nimic nu se publică fără aprobare separată.

**M0 – Documentar (fără impact)**
- Scope: `docs/architecture.md` cu modelul de autorizare (proprietar / membru / rol de platformă), matricea RLS, lista de teste, glosarul de drepturi și credite.
- Acceptare: proprietarul aprobă documentul.
- Rollback: ștergerea fișierului.

**M1 – Tenancy minim**
- Scope: `organizations` (cu `owner_id`) și `organization_members` (rol în organizație: owner/editor/viewer), plus funcția `is_org_member`.
- Proprietarul organizației se adaugă automat ca membru.
- Fără admin de platformă.
- Teste: un utilizator nu vede organizația altuia; un non-membru nu se poate adăuga singur; un anonim nu vede nimic.
- Rollback: o migrare inversă care șterge doar tabelele noi.
- Fără UI public.

**M2 – UI „Organizația mea”**
- Scope: rută protejată `/app` (creare și afișare organizație).
- Acceptare: utilizatorul logat își creează organizația; site-ul public rămâne neschimbat.

**M3 – Profil de brand**
- Scope: `business_categories` (taxonomie extensibilă cu traduceri) și `businesses` (legate de organizație). Formular de onboarding.
- Teste: RLS, validare, izolare între organizații.

**M4 – Roluri de platformă**
- Scope: `user_roles` și `has_role`, doar după aprobarea M0.
- **Nimeni nu primește admin implicit.** Primul admin se acordă explicit, pentru un cont nominalizat de proprietar.
- Teste: un non-admin nu poate citi alte organizații prin nicio cale.

**M5 – Catalog și drepturi fără plăți**
- Scope: `products`, `prices` (monede configurabile), `entitlements`, `credit_ledger`, `generation_costs`. Acordare manuală din admin, cu audit.
- Teste: sold, expirare, imposibilitate sold negativ.

**M6 – AI text**
- Scope: `generation_jobs`. Rezervare credite → generare → decontare; restituire automată la eșec; limite pe minut și pe zi; plafon zilnic global; logare de cost.

**M7 – AI imagine + bibliotecă**
- Scope: bucket privat, tabel `assets`, descărcare prin link semnat, ștergere la expirarea perioadei de păstrare.

**M8 – i18n**
- Scope: interfața în limbile aprobate, rute cu prefix de limbă, hreflang. Blogul rămâne în RO până la traducere.

**M9 – Admin complet**
- Scope: clienți, branduri, pachete, drepturi și consum, joburi AI, fișiere, suport, statistici, setări. Toate acțiunile sunt auditate.

**M10 – Plăți**
- Precondiții: decizia de furnizor, politica de rambursare și datele legale ale firmei.
- Scope: webhook idempotent, comenzi, rambursări care retrag creditele rămase.

**M11 – Repoziționare site public + pagini legale**
- Scope: copy pentru toate industriile, SEO, pagini legale noi. Eliminarea codului Shopify/TTS/lead dacă nu mai e folosit.

**M-blog (separat, oricând)**
- Scope: moderare sau limită de cereri pentru comentarii și like-uri, fără schimbarea comportamentului vizibil.

## 6. Primul increment recomandat

**M0 – documentul de arhitectură și autorizare.**
- Zero cod, zero migrări, zero impact asupra site-ului live.

Verificări de siguranță:
- doar un fișier nou în `docs/`;
- nicio schimbare în `src/`, `supabase/`, setări sau secrete;
- nicio publicare.

Dacă preferi direct un increment tehnic, alternativa este **M1**. M1 adaugă doar tabele noi, fără UI, nu atinge blogul și se anulează printr-o singură migrare inversă.

## 7. Întrebări blocante (maximum 3)
1. Începem cu M0 (documentar) sau direct cu M1 (tabelele de organizații)?
2. Roluri în organizație: este suficient setul owner / editor / viewer pentru început?
3. Ce limbi de interfață vrei la lansare? Recomandare: EN + RO. Blochează doar M8.

## Detalii tehnice
- Fiecare tabel nou primește GRANT explicit, RLS activ și politici bazate pe `is_org_member()` (security definer, pentru a evita recursivitatea).
- Nicio cheie străină spre `auth.users`, cu excepția `user_roles`.
- Rolurile de platformă se verifică doar prin `has_role`, pe server.
- Definițiile pachetelor au o singură sursă, citită și de UI, și de MCP. MCP rămâne doar pentru conținut public.
