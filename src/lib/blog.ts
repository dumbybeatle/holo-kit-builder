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
    title: "Cum arata un meniu care vinde de 2 ori mai mult",
    excerpt: "5 principii de design de meniu folosite de restaurantele de top: ancorare, ordine, spatiu alb, fotografie si povesti mici.",
    category: "Design de meniu",
    date: "12 iunie 2026",
    readTime: 6,
    body: [
      "Meniul nu e o lista de preparate. E cea mai puternica unealta de vanzare din local. Iata cinci principii care fac diferenta.",
      "1. Ancoreaza pretul. Primul pret pe care il vede clientul devine referinta. Pune preparatul cel mai scump sus si restul par mici.",
      "2. Ordinea conteaza. Ochiul se opreste in coltul dreapta-sus pe pagina din dreapta. Pune acolo felurile cu marja mare.",
      "3. Spatiu alb. Nu ingramadi. Un meniu aerisit se citeste mai usor si lasa impresia de premium.",
      "4. Foto doar la starul zilei. Daca pui poze la toate preparatele, arata ca un fast-food. O poza buna pe pagina e suficienta.",
      "5. Povesti scurte. O propozitie despre origine sau tehnica creste valoarea perceputa. Vita Angus maturata 21 de zile bate friptura de vita.",
    ].join("\n\n"),
  },
  {
    slug: "postari-instagram-restaurant",
    title: "Ce postezi in fiecare zi din saptamana (fara sa ramai fara idei)",
    excerpt: "Un calendar simplu de postari pentru restaurante: luni motivatie, marti poveste, miercuri promo, joi behind-the-scenes.",
    category: "Social media",
    date: "3 iunie 2026",
    readTime: 5,
    body: [
      "Cea mai mare frica a proprietarilor de restaurante: ce postez azi? Rezolvam cu un calendar simplu, verificat pe zeci de locatii.",
      "Luni — motivatie / start de saptamana. O poza cu preparatul iconic al saptamanii plus text scurt.",
      "Marti — poveste. Cine e bucatarul, de unde vine reteta, un ingredient special.",
      "Miercuri — promo / meniul zilei. Oferta clara, pret vizibil, CTA la comanda.",
      "Joi — behind the scenes. Echipa, prepararea, atmosfera. Video scurt functioneaza cel mai bine.",
      "Vineri — social si rezervari. Weekendul e aici. Invita la rezervari, evenimente, muzica live.",
      "Sambata — user generated content. Reposteaza clienti, storyuri cu tag.",
      "Duminica — recomandare / gratitudine. Multumire, feedback, un preparat al saptamanii viitoare.",
    ].join("\n\n"),
  },
  {
    slug: "roi-marketing-restaurant",
    title: "Cat ar trebui sa investesti lunar in marketing (calcul real)",
    excerpt: "Formula simpla: 3-5% din cifra de afaceri. Detalii, praguri si exemple concrete pentru localuri mici si medii.",
    category: "Finante",
    date: "22 mai 2026",
    readTime: 7,
    body: [
      "Regula generala in HoReCa e 3-5% din cifra de afaceri pentru marketing. La un local cu 100.000 lei pe luna inseamna 3.000-5.000 lei.",
      "Nu conteaza suma, conteaza unde o pui.",
      "40% conținut si design (postari, meniuri, flyere). 30% reclame platite (Meta, Google Local). 20% evenimente si parteneriate. 10% surprize, cadouri, teste.",
      "Un pachet de sabloane ca al nostru inlocuieste exact partea de 40% pentru un an intreg, la o singura plata. Restul de buget ramane pentru distributie.",
    ].join("\n\n"),
  },
  {
    slug: "ai-pentru-restaurante",
    title: "Cum folosesti AI (ChatGPT, Gemini) in restaurantul tau",
    excerpt: "5 utilizari concrete: descrieri de preparate, raspunsuri la recenzii, texte de reclame, meniuri sezoniere si analiza feedback.",
    category: "AI si tehnologie",
    date: "10 mai 2026",
    readTime: 6,
    body: [
      "AI nu iti gateste. Dar iti poate scrie texte, poate raspunde la recenzii si poate crea idei de meniu.",
      "1. Descrieri de preparate. Cere: scrie o descriere apetisanta de 20 de cuvinte pentru [preparat] in stil bistro modern.",
      "2. Raspunsuri la recenzii. Da contextul recenziei, cere un raspuns politicos, personalizat, care nu suna robotic.",
      "3. Texte de reclame. Descrii oferta plus audienta plus tonul. Primesti 5 variante in 10 secunde.",
      "4. Idei de meniu sezonier. Cere 5 preparate de toamna cu ingrediente disponibile in Romania.",
      "5. Analiza feedback. Copiezi 50 de recenzii, ceri sa identifice teme recurente. Vezi rapid ce trebuie imbunatatit.",
      "Pachetul nostru include un AI Prompt Pack cu formulari gata testate pentru fiecare din aceste cazuri.",
    ].join("\n\n"),
  },
];
