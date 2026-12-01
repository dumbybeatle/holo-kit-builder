import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { BLOG_POSTS } from "../../blog";

export default defineTool({
  name: "list_blog_posts",
  title: "Articole HoReCa",
  description: "Listează articolele publice de marketing HoReCa, opțional după categorie sau căutare.",
  inputSchema: {
    query: z.string().max(200).optional().describe("Text căutat în titlu și rezumat."),
    category: z.string().max(100).optional().describe("Categoria exactă; omite pentru toate categoriile."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ query, category }) => {
    const posts = BLOG_POSTS.filter(p => (!category || p.category === category) && (!query || `${p.title} ${p.excerpt}`.toLocaleLowerCase("ro").includes(query.toLocaleLowerCase("ro"))));
    return { content: [{ type: "text", text: posts.length ? posts.map(p => `${p.slug} — ${p.title} (${p.category}, ${p.readTime} min)\n${p.excerpt}\n/blog/${p.slug}`).join("\n\n") : "Nu există articole pentru această căutare." }] };
  },
});