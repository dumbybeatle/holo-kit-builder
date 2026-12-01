import { defineTool } from "@lovable.dev/mcp-js";
import { MARKETING_PLANS } from "../../marketing-plans";

export default defineTool({
  name: "list_marketing_plans",
  title: "Pachete și prețuri",
  description: "Compară pachetele Starter, Pro și Studio cu prețurile și conținutul afișate pe site, fără a iniția plăți.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({ content: [{ type: "text", text: MARKETING_PLANS.map(p => `${p.name}: ${p.price} lei, plată unică. ${p.tagline}.\n${p.features.join("; ")}`).join("\n\n") }] }),
});