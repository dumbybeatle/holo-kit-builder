import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { oauth, authorizationRedirect } from "@/lib/oauth-consent";
import { agentHead } from "@/lib/agent-head";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/.lovable/oauth/consent")({
  staticData: { sitemap: false }, ssr: false,
  validateSearch: (s: Record<string, unknown>) => ({ authorization_id: typeof s['authorization_id'] === "string" ? s['authorization_id'] : "" }),
  loaderDeps: ({ search }) => ({ authorization_id: search.authorization_id }),
  head: () => agentHead("Acord pentru conectare", "Aprobă sau refuză conectarea unui asistent AI la Restaurant Kit."),
  beforeLoad: async ({ search, location }) => {
    if (!search.authorization_id) throw new Error("Lipsește cererea de autorizare. Reia conectarea din asistent.");
    const { data, error } = await supabase.auth.getUser();
    const next = location.pathname + location.searchStr + (location.hash ? `#${location.hash}` : "");
    if (error || !data.user) throw redirect({ to: "/login", search: { next } });
    return { accountEmail: data.user.email ?? "Cont autentificat" };
  },
  loader: async ({ context, deps }) => {
    const { data, error } = await oauth.getAuthorizationDetails(deps.authorization_id);
    if (error || !data) throw new Error("Cererea a expirat, nu este validă sau serviciul nu răspunde. Reia conectarea din asistent.");
    const immediate = authorizationRedirect(data);
    if (immediate && !data.client) throw redirect({ href: immediate });
    if (!data.client) throw new Error("Serviciul nu a trimis o cerere de autorizare validă.");
    return { details: data, email: context.accountEmail };
  },
  component: Consent,
  pendingComponent: () => <AuthShell><p role="status">Se încarcă cererea de conectare…</p></AuthShell>,
  errorComponent: () => <AuthShell><h1 className="text-3xl font-bold">Conectarea nu poate continua</h1><p role="alert">Cererea lipsește, a expirat sau serviciul de autorizare nu răspunde. Reia conectarea din asistent.</p><Button asChild variant="outline"><Link to="/">Înapoi la site</Link></Button></AuthShell>,
});

function Consent() {
  const { details, email } = Route.useLoaderData();
  const { authorization_id } = Route.useSearch();
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const [error, setError] = useState("");
  const clientName = details.client?.name ?? details.client?.client_name ?? "Asistentul AI";
  const scopes = (details.scope ?? "").split(/\s+/).filter(Boolean);
  async function decide(approve: boolean) {
    if (lock.current) return;
    lock.current = true; setBusy(true); setError("");
    try {
      const result = approve ? await oauth.approveAuthorization(authorization_id) : await oauth.denyAuthorization(authorization_id);
      if (result.error) throw result.error;
      const target = authorizationRedirect(result.data);
      if (!target) throw new Error("Missing redirect");
      window.location.assign(target);
    } catch { setError(approve ? "Aprobarea nu a reușit. Încearcă din nou sau anulează conectarea." : "Anularea nu a reușit. Încearcă din nou; nu am confirmat anularea."); }
    finally { lock.current = false; setBusy(false); }
  }
  return <AuthShell>
    <h1 className="break-words text-3xl font-bold">Conectează {clientName} la Restaurant Kit</h1>
    <p className="break-words text-muted-foreground">Cont: {email}</p>
    <p>{clientName} va putea folosi instrumentele activate ale site-ului în numele tău.</p>
    <div className="space-y-3 border-y border-border py-5">
      <p className="break-all text-sm">Adresă de revenire: {details.redirect_uri ?? details.client?.redirect_uri ?? "Verificată de serviciul de autorizare"}</p>
      {scopes.length > 0 && <ul className="list-inside list-disc space-y-2">{scopes.map(scope => <li key={scope}>{({ openid: "Confirmă identitatea contului", email: "Partajează adresa de email", profile: "Partajează profilul de bază" } as Record<string, string>)[scope] ?? `Permisiune suplimentară solicitată: ${scope}`}</li>)}</ul>}
      <p>Acces pentru citire: articolele publice și pachetele de marketing. Fără plăți, comentarii sau date despre clienți.</p>
    </div>
    <p className="text-sm text-muted-foreground">Conectarea nu ocolește permisiunile site-ului sau regulile de acces la date.</p>
    {error && <p role="alert" className="text-destructive">{error}</p>}
    <div className="flex flex-wrap gap-3"><Button disabled={busy} onClick={() => void decide(true)}>Aprobă conectarea</Button><Button disabled={busy} variant="outline" onClick={() => void decide(false)}>Anulează conectarea</Button></div>
  </AuthShell>;
}