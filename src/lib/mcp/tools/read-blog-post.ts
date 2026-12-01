import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { getPost } from "../../blog";

export default defineTool({
  name: "read_blog_post",
  title: "Citește un articol",
  description: "Citește textul integral al unui articol public folosind slug-ul din lista de articole.",
  inputSchema: { slug: z.string().min(1).max(160).describe("Slug-ul exact al articolului." ) },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ slug }) => {
    const post = getPost(slug);
    if (!post) throw new ToolError("Articolul nu există.");
    return { content: [{ type: "text", text: `${post.title}\n${post.author} · ${post.date}\n\n${post.body}` }] };
  },
});