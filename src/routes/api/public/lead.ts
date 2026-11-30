import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const schema = z.object({
  email: z.string().trim().email().max(255),
  name: z.string().trim().max(100).optional(),
  source: z.string().trim().max(60).optional(),
  honeypot: z.string().max(0).optional(),
});

export const Route = createFileRoute("/api/public/lead")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try { body = await request.json(); } catch {
          return new Response("Invalid JSON", { status: 400 });
        }
        const parsed = schema.safeParse(body);
        if (!parsed.success) return new Response("Invalid input", { status: 400 });
        const { email, name, source } = parsed.data;

        const resendKey = process.env.RESEND_API_KEY;
        const lovableKey = process.env.LOVABLE_API_KEY;

        // Try to send confirmation email via Resend (through connector gateway)
        if (resendKey && lovableKey) {
          try {
            await fetch("https://connector-gateway.lovable.dev/resend/emails", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${lovableKey}`,
                "X-Connection-Api-Key": resendKey,
              },
              body: JSON.stringify({
                from: "Restaurant Marketing Kit <onboarding@resend.dev>",
                to: [email],
                subject: "Mostrele tale gratuite sunt gata 🎨",
                html: `<div style="font-family: -apple-system, sans-serif; max-width: 560px; margin: 0 auto; padding: 32px; background: #0b0b0c; color: #f5f1e8;">
                  <h1 style="color:#d4af6a;font-family:Georgia,serif;">Mulțumim${name ? ", " + name : ""}!</h1>
                  <p>Am primit cererea ta pentru mostrele gratuite. Îți trimitem în scurt timp link-urile.</p>
                  <p>Între timp, poți vedea toate pachetele aici:</p>
                  <p><a href="https://restaurantmarketingkit.ro/preturi" style="display:inline-block;background:#d4af6a;color:#0b0b0c;padding:12px 24px;border-radius:999px;text-decoration:none;font-weight:500;">Vezi pachetele</a></p>
                  <p style="color:#8a857a;font-size:12px;margin-top:32px;">Ai primit acest email pentru că ai cerut mostre pe site-ul nostru. Dacă nu tu, poți ignora.</p>
                </div>`,
              }),
            });
          } catch (e) {
            console.error("Resend error:", e);
          }
        }

        // Try to append to Google Sheet if configured
        const sheetId = process.env.LEAD_SHEET_ID;
        const sheetsKey = process.env.GOOGLE_SHEETS_API_KEY;
        if (sheetId && sheetsKey && lovableKey) {
          try {
            await fetch(
              `https://connector-gateway.lovable.dev/google_sheets/v4/spreadsheets/${sheetId}/values/Leads!A:D:append?valueInputOption=USER_ENTERED`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${lovableKey}`,
                  "X-Connection-Api-Key": sheetsKey,
                },
                body: JSON.stringify({
                  values: [[new Date().toISOString(), email, name ?? "", source ?? ""]],
                }),
              },
            );
          } catch (e) {
            console.error("Sheets error:", e);
          }
        }

        return Response.json({ ok: true });
      },
    },
  },
});
