export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: number;
  body: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "meniu-care-vinde",
    title: "Cum arată un meniu care vinde de 2 ori mai mult",
    excerpt: "5 principii de design de meniu folosite de restaurantele de top: ancorare, ordine, spațiu alb, fotografie și povești mici.",
    category: "Design de meniu",
    date: "12 iunie 2026",
    readTime: 6,
    body: "Meniul nu e o listă de preparate. E cea mai puternică unealtă de vânzare din local. Iată cinci principii care fac diferența...\n\n1. Ancorează prețul.\nPrimul preț pe care îl vede clientul devine referință. Pune preparatul cel mai scump sus și restul par mici.\n\n2. Ordinea contează.\nOchiul se oprește în colțul dreapta-sus pe pagina din dreapta. Pune acolo felurile cu marjă mare.\n\n3. Spațiu alb.\nNu îngrămădi. Un meniu aerisit se citește mai ușor și lasă impresia de premium.\n\n4. Foto — doar la starul zilei.\nDacă pui poze la toate preparatele, arată ca un fast-food. O poză bună pe pagină e suficientă.\n\n5. Povești scurte.\nO propoziție despre origine sau tehnică crește valoarea percepută. „Vită Angus maturată 21 de zile" bate „friptură de vită".",
  },
  {
    slug: "postari-instagram-restaurant",
    title: "Ce postezi în fiecare zi din săptămână (fără să rămâi fără idei)",
    excerpt: "Un calendar simplu de postări pentru restaurante: luni motivație, marți poveste, miercuri promo, joi behind-the-scenes.",
    category: "Social media",
    date: "3 iunie 2026",
    readTime: 5,
    body: "Cea mai mare frică a proprietarilor de restaurante: „ce postez azi?". Rezolvăm cu un calendar simplu, verificat pe zeci de locații.\n\nLuni — motivație / start de săptămână.\nO poză cu preparatul iconic al săptămânii + text scurt.\n\nMarți — poveste.\nCine e bucătarul, de unde vine rețeta, un ingredient special.\n\nMiercuri — promo / meniul zilei.\nOferta clară, preț vizibil, CTA la comandă.\n\nJoi — behind the scenes.\nEchipa, prepararea, atmosfera. Video scurt funcționează cel mai bine.\n\nVineri — social + rezervări.\nWeekend-ul e aici. Invită la rezervări, evenimente, muzică live.\n\nSâmbătă — user generated content.\nRepostează clienți, storyuri cu tag.\n\nDuminică — recomandare / gratitudine.\nMulțumire, feedback, un preparat al săptămânii viitoare.",
  },
  {
    slug: "roi-marketing-restaurant",
    title: "Cât ar trebui să investești lunar în marketing (calcul real)",
    excerpt: "Formula simplă: 3-5% din cifra de afaceri. Detalii, praguri și exemple concrete pentru localuri mici și medii.",
    category: "Finanțe",
    date: "22 mai 2026",
    readTime: 7,
    body: "Regula generală în HoReCa e 3-5% din cifra de afaceri pentru marketing. La un local cu 100.000 lei / lună înseamnă 3.000-5.000 lei.\n\nDar nu contează suma, contează unde o pui.\n\n40% — conținut și design (postări, meniuri, flyere)\n30% — reclame plătite (Meta, Google Local)\n20% — evenimente și parteneriate\n10% — surprize, cadouri, teste\n\nUn pachet de șabloane ca al nostru înlocuiește exact partea de 40% pentru un an întreg, la o singură plată. Rest of budget rămâne pentru distribuție.",
  },
  {
    slug: "ai-pentru-restaurante",
    title: "Cum folosești AI (ChatGPT, Gemini) în restaurantul tău",
    excerpt: "5 utilizări concrete: descrieri de preparate, răspunsuri la recenzii, texte de reclame, meniuri sezoniere și analiză feedback.",
    category: "AI & tehnologie",
    date: "10 mai 2026",
    readTime: 6,
    body: "AI nu îți gătește. Dar îți poate scrie texte, poate răspunde la recenzii și poate crea idei de meniu.\n\n1. Descrieri de preparate\n„Scrie o descriere apetisantă de 20 de cuvinte pentru [preparat] în stil bistro modern."\n\n2. Răspunsuri la recenzii\nDă contextul recenziei, cere un răspuns politicos, personalizat, care nu sună robotic.\n\n3. Texte de reclame\nDescrii oferta + audiența + tonul. Primești 5 variante în 10 secunde.\n\n4. Idei de meniu sezonier\n„Propune-mi 5 preparate de toamnă cu ingrediente disponibile în România."\n\n5. Analiză feedback\nCopiezi 50 de recenzii, ceri să identifice teme recurente. Vezi rapid ce trebuie îmbunătățit.\n\nPachetul nostru include un AI Prompt Pack cu formulări gata testate pentru fiecare din aceste cazuri.",
  },
];
