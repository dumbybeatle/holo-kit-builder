import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAgentAuth } from "@/components/auth/AuthProvider";
import { AuthShell } from "@/components/auth/AuthShell";
import { agentHead } from "@/lib/agent-head";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/reset-password")({ staticData: { sitemap: false }, ssr: false, head: () => agentHead("Parolă nouă", "Setează o parolă nouă pentru contul Restaurant Kit."), component: Reset });
function Reset() {
  const { user, loading } = useAgentAuth();
  const [recovery, setRecovery] = useState(false);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => { setRecovery(new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery"); }, []);
  async function submit() {
    if (busy || !recovery || !user) return;
    setBusy(true); setError("");
    try { const result = await supabase.auth.updateUser({ password }); if (result.error) throw result.error; setDone(true); }
    catch { setError("Parola nu a putut fi schimbată. Solicită un link nou și încearcă din nou."); }
    finally { setBusy(false); }
  }
  return <AuthShell><h1 className="text-3xl font-bold">Parolă nouă</h1>
    {loading ? <p role="status">Se verifică linkul…</p> : done ? <p role="status">Parola a fost schimbată.</p> : !recovery || !user ? <><p>Linkul nu este valid sau a expirat.</p><Button asChild><Link to="/login" search={{ next: "/" }}>Solicită un link nou</Link></Button></> : <form className="space-y-5" onSubmit={e => { e.preventDefault(); void submit(); }}>
      <label className="block space-y-2"><span>Parolă nouă</span><Input type="password" autoComplete="new-password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)} /></label>
      <Button type="submit" disabled={busy}>Salvează parola</Button>
    </form>}
    {error && <p role="alert" className="text-destructive">{error}</p>}
  </AuthShell>;
}