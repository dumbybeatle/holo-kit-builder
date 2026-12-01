<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep agent server logic in `src/lib/mcp/` and use the SDK Vite plugin for generated transport routes; this preserves OAuth verification independently of browser sessions.
- MCP tools read only static public blog and shared pricing content; never expose customer, payment, comment or lead data without a caller-scoped authorized data path.
- Keep the pricing UI and agent readers on the same plan definitions to prevent conflicting offers.
- Auth accounts have no separate profiles; consent return paths are sanitized once and preserved through password, registration and social callback flows.
- Register browser tools in their owning screens using `useWebMCP` and the shared fail-open telemetry helper; this limits tools to currently visible content.
