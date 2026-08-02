import menu from "@/assets/blog/menu.jpg";
import social from "@/assets/blog/social.jpg";
import roi from "@/assets/blog/roi.jpg";
import ai from "@/assets/blog/ai.jpg";
import photo from "@/assets/blog/photo.jpg";
import local from "@/assets/blog/local.jpg";
import delivery from "@/assets/blog/delivery.jpg";
import reviews from "@/assets/blog/reviews.jpg";
import holidays from "@/assets/blog/holidays.jpg";
import branding from "@/assets/blog/branding.jpg";
import team from "@/assets/blog/team.jpg";
import caseCalendar from "@/assets/case-calendar.jpg";

/** Cover image per article slug. */
export const BLOG_COVERS: Record<string, string> = {
  "meniu-care-vinde": menu,
  "postari-instagram-restaurant": social,
  "roi-marketing-restaurant": roi,
  "ai-pentru-restaurante": ai,
  "fotografie-mancare-telefon": photo,
  "google-business-profile-restaurant": local,
  "meniul-zilei-pranz": caseCalendar,
  "recenzii-negative-raspuns": reviews,
  "campanie-sarbatori-horeca": holidays,
  "branding-local-mic": branding,
  "livrare-pachet-ambalaj": delivery,
  "personal-ambasador-brand": team,
};

export function coverFor(slug: string): string {
  return BLOG_COVERS[slug] ?? menu;
}
