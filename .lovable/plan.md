
# Plan: Site vânzare "Restaurant Marketing Kit România" (v2)

Doar site-ul (vitrina). Shopify se ocupă de plată + livrare fișier.

## 1. Direcție vizuală — Premium HoReCa (dark + gold, editorial)

- Fundal: negru profund `#0B0B0C` cu straturi carbon `#141416`; grain SVG subtil peste hero.
- Accent auriu: `#D4AF6A` (primar) + `#F0D9A8` (hover/glow) + degrade `linear-gradient(135deg,#D4AF6A,#F0D9A8,#B8894A)`.
- Text: alb cald `#F5F1E8`, muted `#8A857A`.
- Tipografie: **Fraunces** (display serif, italic pentru accente) + **Inter** (body) + **Space Grotesk** (numere/cifre).
- Hairlines aurii 1px ca separatoare, glow radial în spatele CTA, chenar auriu pe cardul Premium.

## 2. Animații luxoase (Motion for React + CSS)

Bibliotecă: **motion** (framer-motion successor) + **@studio-freight/lenis** pentru smooth scroll.

- **Preloader** 1s: logo auriu care se desenează (SVG stroke-dashoffset), apoi fade-out cu mask care se ridică ca o cortină.
- **Hero**: 
  - Titlu split pe cuvinte (custom, fără lib), stagger fade+blur (`filter: blur(12px)→0`, `y: 40→0`, delay per cuvânt 80ms).
  - Cuvântul cheie ("marketing") cu underline auriu care se desenează stânga→dreapta după titlu.
  - Sub-CTA glow pulsant subtil pe butonul principal.
  - Parallax pe imaginea mockup (translateY pe scroll, 0.3x).
  - Grain animat (opacitate 0.04, keyframe translate 8s infinite).
- **Scroll reveal** peste tot: `whileInView` cu `y: 32→0`, `opacity: 0→1`, ease `[0.22,1,0.36,1]`, durată 800ms, stagger 100ms per copil.
- **Cifre**: count-up când intră în viewport ("1.000+", "365", "50+") — 1.5s ease-out.
- **Bento "Ce conține"**: la hover, card se ridică 6px + shadow gold soft + border auriu care se aprinde; iconița face micro-rotate 6°.
- **Galerie mockup**: carusel infinit (marquee) cu hover pause; imagini scale-in la 1.03.
- **Testimoniale audio**: waveform 24 bare care pulsează pe redare (CSS animation, height sinusoidal); butonul play morphs în pause (SVG path).
- **Pricing**: card Premium cu shimmer auriu (gradient sweep 3s), toggle "lunar/anual" cu spring.
- **Cursor**: dot auriu 8px + ring 32px care urmărește cu lag (spring, damping 30) — doar desktop.
- **Tranziții între rute**: fade + slight-scale (0.98→1) 400ms.
- **Buton hover**: fill sweep auriu de la stânga; text schimbă culoarea în negru odată cu umplerea.
- **Smooth scroll** global via Lenis (dezactivat pe mobil).

Toate animațiile respectă `prefers-reduced-motion`.

## 3. Inspirație de încredere (trust)

- **Bara logo social proof** sub hero: 6-8 logo-uri restaurante (grayscale, hover color).
- **Cifre proeminente**: "500+ restaurante", "1.000+ fișiere", "4.9★ / 187 recenzii" cu icoane aurii.
- **Testimoniale audio** cu voce ElevenLabs — auzi clientul, nu doar citești.
- **Recenzii scrise** cu foto (avatar mockup), nume, oraș, tip restaurant.
- **Badge-uri**: "Plată securizată Shopify", "Livrare instant", "Garanție 14 zile — banii înapoi", "Facturare cu TVA".
- **Secțiune "Cine suntem"** scurtă cu foto echipă / fondator.
- **FAQ transparent** despre licență, actualizări, refund, suport.
- **Live counter** discret: "23 de restaurante au cumpărat săptămâna asta" (data statică sau din Google Sheet).
- **Contact vizibil**: telefon RO, email, formular, adresă legală în footer.
- **CUI/înregistrare fiscală** în footer.
- **SSL + Shopify badge** la checkout.

## 4. Structură (landing lung + pagini separate + blog + legal)

Rute TanStack:
- `/` — landing lung
- `/ce-include` — breakdown 9 secțiuni pachet
- `/preturi` — Basic 199 / Pro 349 / Premium 499
- `/demo` — galerie mockup-uri + testimoniale audio
- `/faq`
- `/contact`
- `/despre` — cine suntem, misiune
- `/blog`, `/blog/$slug`
- **Legal (obligatoriu RO/EU):**
  - `/termeni` — Termeni și condiții
  - `/confidentialitate` — Politica de confidențialitate (GDPR)
  - `/cookies` — Politica de cookies
  - `/retur` — Politica de retur (14 zile, drept renunțare produs digital + excepții conform OUG 34/2014)
  - `/anpc` — Info ANPC + link SOL/SAL
- API:
  - `/api/public/lead` — captură lead (Resend + Sheets)
  - `/api/elevenlabs/testimonial` — stream mp3
  - `/api/public/newsletter`

### Landing (`/`)
1. Preloader → Hero
2. Bara social proof (logo-uri)
3. Cifre cheie (count-up)
4. Problemă → soluție (3 coloane vs stack)
5. Bento "Ce conține" (9 carduri)
6. Galerie mostre (marquee)
7. Cum funcționează (3 pași: Alegi → Plătești → Descarci)
8. Testimoniale audio (ElevenLabs, 4-6 voci)
9. Recenzii scrise cu stele
10. Comparație pachete
11. Calculator ROI (slider)
12. Trust bar (badge-uri garanție/securitate)
13. FAQ
14. CTA final + captură email (lead magnet)
15. Footer complet cu link-uri legale, contact, CUI

## 5. Cookies + GDPR (implementare)

**Banner cookies** (custom, fără librărie externă):
- Apare la primul vizit, jos, stil dark cu accent auriu.
- 3 butoane: "Acceptă toate" / "Doar necesare" / "Personalizează".
- Modal personalizare cu 4 categorii toggle:
  - **Necesare** (mereu on) — sesiune, cookie de consent
  - **Analytics** — Google Analytics 4
  - **Marketing** — Meta Pixel / TikTok Pixel (opțional viitor)
  - **Funcționale** — preferințe (temă etc.)
- Consent stocat în `localStorage` (`cookie-consent-v1`, JSON cu timestamp).
- GA4 și orice tracking se încarcă **doar după** accept (guard în `__root.tsx`).
- Buton "Setări cookies" în footer redeschide modalul (obligatoriu GDPR — retragere consent la fel de ușor ca acordarea).
- Pagina `/cookies` listează fiecare cookie: nume, scop, durată, furnizor.

**GDPR — Politica de confidențialitate** include:
- Operator date + date contact + DPO (dacă e cazul)
- Ce date colectăm (nume, email, IP, cookies analytics)
- Temeiul legal (consimțământ, contract, interes legitim)
- Scop, destinatari (Shopify, Resend, Google, ElevenLabs — subîmputerniciți)
- Transferuri în afara UE (Google/Shopify — cu clauze SCC)
- Perioada păstrare
- Drepturile persoanei vizate (acces, rectificare, ștergere, portabilitate, opoziție, retragere consent)
- Cum îți exerciți drepturile (email dedicat + formular)
- Dreptul de plângere la ANSPDCP
- Data ultimei actualizări

**Retur produs digital**: mențiune expresă că prin bifarea "sunt de acord cu începerea livrării imediate" clientul pierde dreptul de retragere (art. 16 lit. m Directiva 2011/83/UE / OUG 34/2014).

**ANPC**: link SAL + platforma SOL Comisia Europeană + text obligatoriu.

Notă: paginile legale vor fi generate cu placeholder-uri clar marcate `[COMPLETEAZĂ]` pentru date firmă (denumire, CUI, adresă, email, telefon) — le vei înlocui după.

## 6. Integrări

- **Shopify** — 3 URL-uri de checkout (Basic/Pro/Premium) în `src/config/shopify.ts`. Fără cart custom.
- **ElevenLabs** — server fn `tts.functions.ts`, model `eleven_multilingual_v2` (RO), 4-6 voci diferite pentru testimoniale. Cache mp3 în memorie.
- **Lovable AI Gateway** — chat widget flotant, `google/gemini-2.5-flash`, system prompt cu descrierea pachetului.
- **Resend** — email confirmare lead + livrare mini-lead-magnet.
- **Google Sheets** — append lead în spreadsheet.
- **Google Analytics 4** — încărcat condiționat pe consent, ID din `VITE_GA_ID`.

## 7. SEO

- `head()` unic per rută în română, keywords HoReCa.
- JSON-LD: `Product` (pe /preturi), `FAQPage` (pe /faq), `Article` (blog), `Organization` + `BreadcrumbList`.
- Sitemap dinamic `/sitemap.xml`, `robots.txt`.
- OG image dedicat pe fiecare rută leaf.

## 8. Structura de fișiere

```
src/
  routes/
    __root.tsx, index.tsx, ce-include.tsx, preturi.tsx,
    demo.tsx, faq.tsx, contact.tsx, despre.tsx,
    blog.tsx, blog.$slug.tsx,
    termeni.tsx, confidentialitate.tsx, cookies.tsx,
    retur.tsx, anpc.tsx,
    sitemap[.]xml.tsx,
    api/public/{lead,newsletter}.ts,
    api/elevenlabs/testimonial.ts
  components/
    layout/{nav,footer,preloader,cursor,smooth-scroll}
    hero/, bento/, marquee-gallery/, pricing-table/,
    testimonials-audio/, reviews/, roi-calculator/,
    faq-accordion/, chat-widget/, trust-badges/,
    cookie-banner/, cookie-modal/
    motion/{fade-up, split-text, count-up, shimmer}
  lib/
    tts.functions.ts, chat.functions.ts, lead.functions.ts,
    shopify.ts, consent.ts (get/set/hook)
  content/blog/*.md
  styles.css
```

## 9. Ordinea de build

1. Design system (tokens dark+gold, fonturi Fraunces/Inter/Space Grotesk, grain, hairlines).
2. Layout shell: nav (glass sticky, gold underline), footer complet cu link-uri legale, preloader, smooth scroll, cursor custom.
3. Landing complet cu toate animațiile + placeholder-uri imagini generate.
4. Rute secundare (Ce include, Prețuri, Demo, FAQ, Contact, Despre).
5. Cookie banner + modal + hook `useConsent` + guard GA4.
6. Pagini legale complete (Termeni, Confidențialitate, Cookies, Retur, ANPC) cu placeholder-uri firmă.
7. Blog + JSON-LD + sitemap.
8. ElevenLabs testimoniale (după conectare).
9. Chat AI widget.
10. Lead form + Resend + Google Sheets (după conectare).
11. GA4 conditional load + verificare Playwright.

## 10. Conectori pe care ți-i cer la momentul potrivit

- ElevenLabs (pentru testimoniale audio)
- Resend (email lead)
- Google Sheets (log lead-uri) + spreadsheet ID
- Shopify (când ai magazinul gata — pentru URL-urile de checkout)
- `VITE_GA_ID` (Google Analytics)

Confirmă și încep cu design system + shell + landing (animațiile luxoase incluse din prima).
