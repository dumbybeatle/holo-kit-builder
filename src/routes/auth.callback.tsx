import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAgentAuth } from "@/components/auth/AuthProvider";
import { AuthShell } from "@/components/auth/AuthShell";
import { oauthReturnPath } from "@/lib/oauth-return-path";
import { agentHead } from "@/lib/agent-head";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/auth/callback")({
  staticData: { sitemap: false }, ssr: false,
  validateSearch: (s: Record<string, unknown>) => ({ next: oauthReturnPath(s['next']) }),
  head: () => agentHead("Confirmarea autentificării", "Continuă conectarea sigură la Restaurant Kit."),
  component: Callback,
});
function Callback() {
  const { next } = Route.useSearch();
  const { user, loading } = useAgentAuth();
  useEffect(() => { if (!loading && user) window.location.assign(next); }, [loading, user, next]);
  return <AuthShell><h1 className="text-3xl font-bold">Confirmarea autentificării</h1>
    <p role="status">{loading || user ? "Se continuă conectarea…" : "Autentificarea nu a fost finalizată."}</p>
    {!loading && !user && <Button asChild><Link to="/login" search={{ next }}>Încearcă din nou</Link></Button>}
  </AuthShell>;
}