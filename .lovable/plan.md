# Verificare SEO (doar citire) — rezultate

Mediu: serverul local de dezvoltare (localhost:8080). Nu am modificat niciun fișier din proiect. Site-ul publicat nu a fost testat.

| Ruta | HTTP | Redirecționări | X-Robots-Tag | Titlu / descriere / canonical | Meta robots | H1 |
|---|---|---|---|---|---|---|
| / | 200 | 0 | lipsește | prezente, specifice; canonical `/` (relativ) | lipsește | 1 — „Vindem marketing pentru HoReCa” |
| /preturi | 200 | 0 | lipsește | prezente; canonical `/preturi` | lipsește | **0** |
| /blog | 200 | 0 | lipsește | prezente; canonical `/blog` | lipsește | 1 — „Idei care aduc mese pline.” |
| /blog/meniu-care-vinde | 200 | 0 | lipsește | prezente; canonical `/blog/meniu-care-vinde` | lipsește | 1 — titlul articolului |
| /nu-exista-xyz | **404** | 0 | lipsește | titlul/descrierea generală, fără canonical | lipsește | 1 — „404” |
| /robots.txt | **404** (pagină HTML) | 0 | — | — | — | — |
| /sitemap.xml | **404** (pagină HTML) | 0 | — | — | — | — |

HTML brut vs pagina randată în browser: identice pentru toate rutele (titlu, descriere, canonical, H1). Totul vine deja din server, nimic nu apare doar după JavaScript.

## Observații
1. /preturi nu are H1 (titlul secțiunii de prețuri din `src/components/sections/Pricing.tsx` nu e H1).
2. Canonical-urile sunt relative (`src/routes/index.tsx:32`, `preturi.tsx:17`, `blog.index.tsx:31`, `blog.$slug.tsx:31`) — domeniul public e dumbybeatle.com, deci pot deveni absolute.
3. Nu există `public/robots.txt` și nici sitemap (în `public/` există doar `favicon.ico`).
4. Pagina 404 folosește titlul general din `src/routes/__root.tsx` (H1 la linia 31) — e în regulă, statusul e 404 corect.
5. Niciun noindex nicăieri (nici header, nici meta).

## Dacă aprobi, pașii următori ar fi
- H1 pe /preturi, canonical-uri absolute, robots.txt și sitemap.xml.
