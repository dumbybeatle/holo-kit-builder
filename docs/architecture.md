# Arhitectură țintă: platformă internațională de marketing AI

Status: document M0, strict documentar. Nu descrie cod existent decât acolo unde este marcat „confirmat”.

## 1. Decizii confirmate de proprietar
- Model de business: doar achiziții one-time, fără abonamente.
- Public țintă: toate categoriile de business, la nivel internațional.
- AI: generare de text și de imagini.
- Multilingv de la început. Limba interfeței (UI locale) este distinctă de limba conținutului generat.
- Admin complet, cu roluri și permisiuni.
- Pachetele sunt propuse de echipă și aprobate de proprietar. Prețurile și pachetele vechi (Starter/Pro/Studio) nu sunt fapte aprobate.
- Nu integrăm acum servicii externe: plăți, Shopify, Resend, ElevenLabs, Canva sau altele. Folosim întâi Lovable Cloud.
- Nu promitem editabilitate nativă în Canva.
- Lucrăm în pași mici. Nicio publicare fără aprobare separată.

## 2. Ipoteze neaprobate
- Furnizorul de plăți și politica de rambursare: se decid după analiza opțiunilor și verificarea condițiilor actuale.
- Structura pachetelor, prețurile, monedele și prețurile regionale.
- Valabilitatea creditelor și costul în credite pe text și pe imagine.
- Rolurile din organizație (propunere: owner / editor / viewer).
- Limbile de interfață la lansare (propunere: EN + RO).
- Perioadele de păstrare a fișierelor pe pachet.

## 3. Starea actuală (confirmată prin audit, M0)
- **Stack:** React 19, TanStack Start/Router, Vite, Tailwind 4, Lovable Cloud (bază de date + autentificare).
- **Site public:** în română, orientat pe HoReCa, cu blog de 12 articole statice.
- **Baza de date:** doar `blog_likes`, `blog_comments` și funcția `toggle_blog_like` (security definer). Nu există tabele pentru clienți, comenzi, credite, joburi sau fișiere și nici spațiu de stocare.
- **Autentificare:** `/login`, `/reset-password`, `/auth/callback` și consimțământ OAuth. Nu există panou de client.
- **MCP:** doar citire de conținut public (blog și planuri).
- **Placeholder-uri:** în `src/lib/shopify.ts` (URL-uri și datele firmei `COMPANY`) și în `src/lib/marketing-plans.ts` (prețuri vechi).
- **Cod de plată:** nu există.
- **`/api/tts`:** neconfigurat, răspunde 503.
- **`/api/public/lead`:** public, fără limită de cereri și fără salvare.

## 4. Arhitectura țintă

```text
Browser (UI în limba interfeței)
   │  apeluri autentificate
   ▼
Funcții server (createServerFn): validare, autorizare, limite, audit
   ├─> DB Lovable Cloud: RLS pe organizație, ca a doua barieră
   ├─> Storage privat Lovable Cloud: fișiere generate, link-uri semnate
   └─> Lovable AI Gateway: text + imagine, singurul procesator AI

Mai târziu (nedecis): furnizor de plăți ──webhook semnat──> comenzi → drepturi
```

Principii:
- Clientul nu scrie niciodată direct credite, comenzi, drepturi sau roluri.
- Logica de business rulează pe server. Baza de date o reverifică prin RLS și constrângeri.
- Plata este doar o sursă de drepturi (entitlements). Până la plăți, drepturile se acordă manual, din admin, cu audit.

## 5. Modelul multi-tenant
- `organizations`: tenantul. Are un `owner_id`.
- `organization_members`: legătura dintre `user_id`, `organization_id` și rolul în organizație.
- `businesses`: profil de brand, aparține unei organizații. Câmpuri:
  - categoria;
  - țara și orașul;
  - limba conținutului;
  - fusul orar;
  - moneda;
  - identitatea vizuală;
  - publicul țintă;
  - tonul;
  - ofertele;
  - obiectivele.
- `business_categories`: taxonomie extensibilă, cu traduceri.
- Toate datele clientului poartă `organization_id`.

Ordinea sigură de implementare:
1. Organizații și membri.
2. Funcția `is_org_member`.
3. Teste de izolare.
4. Branduri.
5. Roluri de platformă.
6. Drepturi și credite.

## 6. Roluri și permisiuni

Rolurile în organizație (ipoteză):

| Acțiune | owner | editor | viewer |
|---|---|---|---|
| Vede brandurile și fișierele | da | da | da |
| Creează sau editează branduri | da | da | nu |
| Rulează generări AI (consumă credite) | da | da | nu |
| Șterge fișiere | da | da | nu |
| Invită sau elimină membri | da | nu | nu |
| Vede comenzile și drepturile | da | nu | nu |
| Șterge organizația | da | nu | nu |

Roluri de platformă: tabelul separat `user_roles` și funcția `has_role` (security definer).

- **admin:** toate operațiunile, inclusiv acordarea de drepturi, rambursările viitoare și setările.
- **support:** citește conturile, branduri și joburi pentru suport. Nu modifică drepturi sau roluri.
- Fiecare acțiune de platformă scrie în `audit_log`.

Reguli:
- Nimeni nu primește admin implicit, nici utilizatorii existenți.
- Primul admin se acordă explicit, pentru un cont nominalizat de proprietar.
- Rolurile nu stau niciodată în profil sau în metadatele utilizatorului.
- Rolurile nu se verifică niciodată pe client.

## 7. Principii RLS
- Fiecare tabel nou are GRANT explicit, RLS activ și politici scrise înainte de folosire.
- Accesul se decide prin `is_org_member(org_id)` sau `org_role(org_id)` (security definer, ca să evităm recursivitatea politicilor).
- Utilizatorii anonimi nu au acces la datele clienților.
- Nicio cheie străină spre `auth.users`, cu excepția `user_roles`.
- Scrierile sensibile (credite, drepturi, comenzi, roluri) sunt permise doar de pe server, cu rolul `service_role` și verificări explicite.

## 8. Drepturi și registrul de credite
- `products` și `prices`: monedele sunt configurabile, fără o listă fixă.
- `entitlements`: drepturile unei organizații.
  - Câmpuri: produsul, sursa (manual / test / plată), credite incluse, limita de branduri, limita de utilizatori, păstrarea fișierelor, licența, `expires_at` (opțional).
- `credit_ledger`: registru append-only.
  - Tipuri de intrări: `grant`, `reserve`, `settle`, `release`, `revoke`, `adjust`.
  - Soldul este suma intrărilor.
  - Nu se permite sold negativ.
  - O cheie de idempotență previne dublarea.
- `generation_costs`: costul în credite pe tip, model și rezoluție. Se configurează din admin, fără modificări de cod.

## 9. Fluxul AI
1. Funcția server verifică autentificarea, apartenența la organizație și rolul.
2. Verifică limitele: pe minut și pe zi pentru fiecare utilizator și organizație, plafonul global zilnic și mărimea promptului.
3. Rezervă creditele (`reserve`) și creează un `generation_job` cu status `pending`.
4. Apelează Lovable AI Gateway cu contextul brandului. Trimite doar datele minime necesare.
5. La succes: salvează rezultatul (text, sau imagine în storage privat), apoi face `settle` și loghează costul estimat.
6. La eșec: face `release` și marchează jobul `failed`.
7. Fișierele se descarcă prin link-uri semnate cu expirare și se șterg la finalul perioadei de păstrare.

## 10. Internaționalizare
- Limba interfeței vine din preferința utilizatorului sau din prefixul rutei.
- Limba conținutului se ia din profilul brandului și poate fi suprascrisă pe fiecare generare.
- Formatele de dată, număr și monedă se aleg după localizare. Programările se fac în fusul orar al brandului.
- SEO: hreflang și canonical-uri pe fiecare limbă. Blogul rămâne în RO până la traducere.

## 11. Blogul
- Tabelele de blog sunt independente de schema nouă. Schema nouă nu le modifică.
- Riscuri cunoscute, care nu se schimbă acum:
  - comentarii fără moderare și fără limită de cereri;
  - like-uri care se pot umfla generând identificatori noi.
- Se remediază într-o micro-etapă separată (M-blog).

## 12. Riscuri și criterii de test

| Risc | Test de acceptare |
|---|---|
| Scurgere de date între clienți | Utilizatorul A nu citește sau modifică datele organizației B, prin nicio cale; anonimul nu vede nimic |
| Escaladare de privilegii | Un non-admin nu își poate acorda un rol; un non-membru nu se poate adăuga singur într-o organizație |
| Credite dublate sau negative | Aceeași cheie de idempotență acordă o singură dată; sold insuficient → generare refuzată |
| Cost AI scăpat de sub control | Peste limita de cereri → refuz; plafonul global oprește generările; restituire de credite la eșec |
| Fișiere expuse | Fără link semnat → acces refuzat; link expirat → refuzat; după expirarea păstrării, fișierul nu mai există |
| Plăți (viitor) | Webhook nesemnat → refuzat; eveniment duplicat → fără efect; rambursare → credite retrase |
| GDPR | Exportul și ștergerea contului acoperă toate tabelele organizației; prompturile se păstrează limitat |

## 13. Validarea costurilor înainte de prețuri
1. Logăm costul estimat pe fiecare job: modelul, volumul și durata.
2. Rulăm un set de referință cu texte și imagini pe mai multe categorii de business și calculăm costul mediu și p95.
3. Derivăm costul unui credit și prețul pachetelor pentru marja țintă.
4. Ajustăm doar tabelul `generation_costs` și prețurile, după aprobarea proprietarului.

## 14. Micro-etape
M0 docs → M1 tenancy → M2 UI organizație → M3 branduri → M4 roluri de platformă → M5 drepturi fără plăți → M6 AI text → M7 AI imagine + bibliotecă → M8 i18n → M9 admin complet → M10 plăți (după decizii) → M11 site public + pagini legale. M-blog este separat și se poate face oricând.

Fiecare micro-etapă are criterii de acceptare, teste și rollback proprii. Rollback-ul pentru schimbările de bază de date este o migrare inversă care afectează doar tabelele noi.
