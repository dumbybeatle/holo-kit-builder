# Restaurant Kit → platformă globală de marketing AI: evaluare și plan pe faze

## 1. Ce există acum (verificat în această sesiune)

Ce merge deja:
- Stack: React 19, TanStack Start/Router, Vite, Tailwind 4 și Lovable Cloud (bază de date + autentificare).
- Site public în română, orientat pe HoReCa: `/`, `/preturi`, `/ce-include`, `/despre`, `/demo`, `/faq`, `/contact`, plus paginile legale `/termeni`, `/confidentialitate`, `/cookies`, `/retur`, `/anpc`.
- Blog: 12 articole statice în `src/lib/blog.ts`, cu like-uri și comentarii stocate în tabelele `blog_likes` și `blog_comments` și funcția `toggle_blog_like`.
- Autentificare: `/login`, `/reset-password`, `/auth/callback` și pagina de consimțământ OAuth.
- Server MCP (`src/routes/mcp.ts`, `src/lib/mcp/tools/*`): doar citire, pentru blog și planuri.
- SEO: `sitemap.xml`, `robots.txt` și canonical-uri absolute construite din `src/lib/site.ts`.

Parțial sau placeholder:
- `src/lib/marketing-plans.ts` conține prețurile vechi 399/899/1999. Nu sunt aprobate.
- `src/lib/shopify.ts` are URL-uri false. Datele firmei (`COMPANY`) sunt încă „[COMPLETEAZĂ]”.
- Paddle: în Lovable Cloud există secretele Paddle, dar în cod nu există nicio integrare (zero referințe). Nu se poate încasa nimic.
- `/api/tts` depinde de un secret ElevenLabs care nu este setat, deci răspunde 503.
- `/api/public/lead` depinde de un secret Resend care nu este setat. Este public, fără rate-limit și fără salvare în baza de date.

Lipsește complet:
- Profiluri de business, organizații/membri, roluri și admin.
- Comenzi, drepturi de folosire (entitlements), credite, joburi AI și bibliotecă de fișiere.
- Spații de stocare pentru fișiere (storage) și traducere multilingvă (i18n).
- Panoul clientului și panoul de admin.

Limite de securitate actuale:
- Tabelele de blog sunt publice la citire și scriere (INSERT) de oricine.
- Nu există roluri.
- Rutele API nu au rate-limit.

## 2. Riscuri principale

- **Izolare între clienți:** fiecare tabel are nevoie de `organization_id` și de reguli de acces (RLS) bazate pe apartenența la organizație. Altfel un client poate vedea datele altuia.
- **Admin:** roluri ținute în `user_roles` și verificate prin `has_role`, niciodată pe client. Acțiunile de admin rulează doar pe server, cu jurnal de audit.
- **Plăți:**
  - webhook semnat și idempotent, cu cheie unică pe id-ul evenimentului;
  - drepturile se acordă doar din webhook, nu din pagina de „succes”;
  - o rambursare retrage creditele rămase;
  - modul test și modul live rămân separate.
- **Politica de rambursare:** Paddle cere o fereastră de 14–90 de zile. Textul legal actual spune „fără retur”. Este un conflict care trebuie decis.
- **Cost AI și abuz:**
  - creditele se rezervă înainte de generare și se decontează după;
  - limite pe minut și pe zi;
  - mărime maximă pentru prompt;
  - moderare;
  - un plafon global zilnic de cost.
- **Imagini:** bucket privat, link-uri semnate cu expirare, perioadă de păstrare pe pachet, cote de spațiu și ștergere în cascadă.
- **Internaționalizare:** limba interfeței este separată de limba conținutului generat. Monedă, fus orar, formate locale, URL-uri cu prefix de limbă și hreflang pentru SEO.
- **GDPR:**
  - export și ștergere de cont;
  - minimizarea datelor trimise la AI;
  - un singur procesator AI (Lovable AI Gateway);
  - păstrare limitată pentru prompturi;
  - paginile legale rescrise pentru noul produs.

## 3. Arhitectura țintă

```text
Browser (UI, i18n) ──> funcții server (TanStack createServerFn, cu autentificare)
                         │
                         ├─> DB Lovable Cloud (RLS pe organizație)
                         ├─> Storage privat (fișiere generate)
                         └─> Lovable AI Gateway (text + imagine)
Furnizor de plăți ──webhook semnat──> /api/public/payments/webhook ──> comenzi + drepturi
```

- Interfața nu apelează niciodată direct AI-ul și nu scrie singură comenzi sau credite.
- Toată logica de business stă în funcții server. Baza de date validează din nou prin RLS și constrângeri.
- Creditele sunt un registru append-only (`credit_ledger`), iar soldul se calculează din el.

## 4. Propunere de pachete (DE APROBAT de proprietar)

Toate prețurile și limitele de mai jos sunt recomandări.

Plată unică, credite valabile 12 luni. Costuri orientative: 1 credit = 1 text, 1 imagine = 4 credite.

| Pachet | Preț indicativ | Credite | Branduri | Utilizatori | Păstrare fișiere | Suport | Licență |
|---|---|---|---|---|---|---|---|
| Launch | 49 USD/EUR | 300 | 1 | 1 | 6 luni | email | comercială, un singur business |
| Growth | 129 | 1.000 | 3 | 3 | 12 luni | email prioritar | comercială |
| Agency | 349 | 3.500 | 15 | 10 | 24 luni | prioritar + onboarding | comercială, pentru clienți proprii |
| Top-up | 19 / 500 credite | — | — | — | — | — | — |

Logica de preț:
- marjă de cel puțin 70% peste costul AI;
- prețuri regionale (de exemplu RON/EUR/USD) definite fix pe fiecare preț;
- fără „nelimitat”;
- fără promisiuni că fișierele se pot edita în Canva. Livrăm PNG/JPG/PDF și text.

## 5. Planul pe faze (fiecare fază poate fi verificată și anulată separat)

**F0 – Fundație de date și roluri**
- Tabele: `organizations`, `organization_members`, `user_roles` + `has_role`, `audit_log`, toate cu RLS.
- Criteriu de acceptare: un utilizator nu poate citi organizația altuia (test SQL/RLS).
- Rollback: o migrare inversă care șterge doar tabelele noi.

**F1 – Panoul clientului și profilul de business**
- Rute `/app`, `/app/brands`, `/app/brands/$id`.
- Tabele `businesses` (categorie, țară, oraș, limbă, fus orar, monedă, ton, public țintă, obiective) și `business_categories` (taxonomie extensibilă, traduceri).
- Onboarding pe categorie.
- Teste: validare, RLS, limita de branduri.

**F2 – i18n**
- Limba interfeței (EN + RO la început), rute cu prefix de limbă, hreflang.
- Blogul rămâne în RO până la traducere.
- Aprobare necesară: lista limbilor.

**F3 – Catalog și drepturi (fără plăți)**
- `products`, `product_prices`, `entitlements`, `credit_ledger`.
- Admin-ul poate acorda manual pachete.
- Teste: soldul, expirarea, imposibilitatea soldului negativ.

**F4 – AI Studio text**
- `generation_jobs`, funcție server care rezervă credite → apelează gateway-ul → decontează, cu rate-limit.
- Teste: crediteinsuficiente, rambursare automată la eșec.

**F5 – AI Studio imagine + bibliotecă de fișiere**
- Bucket privat, `assets`, descărcare prin link semnat, job de ștergere la expirarea păstrării.

**F6 – Plăți**
- Integrarea furnizorului ales (Paddle este deja activat în test), webhook idempotent, `orders`, rambursări.
- Aprobare necesară: politica de rambursare, numele legal al firmei, prețurile.

**F7 – Panoul de admin**
- Clienți, branduri, pachete, comenzi, drepturi și consum, joburi AI, fișiere, suport (`support_tickets`), statistici, setări.

**F8 – Repoziționare site public + pagini legale**
- Copy global, SEO, pagini legale noi.
- Eliminare Shopify, ElevenLabs și Resend dacă nu mai sunt folosite.
- Aprobare: textele și publicarea.

Nicio fază nu se publică fără o aprobare separată.

## 6. Primul pas recomandat

F0, limitat la:
- migrarea pentru `organizations`, `organization_members`, `user_roles`, `has_role` și `audit_log`, cu RLS;
- teste RLS;
- fără nicio schimbare vizibilă pentru vizitatori.

Este reversibil cu o singură migrare inversă.

## 7. Decizii care blochează

1. Politica de rambursare: accepți o fereastră de cel puțin 14 zile (cerință Paddle) sau alegem alt furnizor? Blochează F6.
2. Numele legal al vânzătorului. Blochează F6 și F8.
3. Limbile de start pentru interfață. Recomandare: EN + RO. Blochează F2.

Presupuneri:
- moneda de bază este EUR/USD, cu RON ca preț regional;
- blogul rămâne neschimbat;
- MCP rămâne doar pentru citirea conținutului public.

## Detalii tehnice
- Fișiere noi estimate: `src/routes/app/*`, `src/routes/admin/*`, `src/lib/server/*` (funcții server), `src/lib/i18n/*` și migrări în `supabase/migrations/`.
- Reguli de urmat:
  - GRANT explicit pe fiecare tabel nou;
  - nicio cheie străină spre `auth.users`, cu excepția `user_roles`;
  - roluri doar prin `has_role`;
  - definițiile planurilor într-o singură sursă, citită și de UI, și de MCP.
