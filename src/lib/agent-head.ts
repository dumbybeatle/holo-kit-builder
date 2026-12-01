export function agentHead(title: string, description: string) {
  return { meta: [
    { title: `${title} — Restaurant Kit` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} — Restaurant Kit` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] };
}