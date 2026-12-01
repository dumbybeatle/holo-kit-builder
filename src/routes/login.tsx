import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { oauthReturnPath } from "@/lib/oauth-return-path";
import { agentHead } from "@/lib/agent-head";
import { AuthShell } from "@/components/auth/AuthShell";
import { useAgentAuth } from "@/components/auth/AuthProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/login")({
  staticData: { sitemap: false },
  ssr: false,
  validateSearch: (s: Record<string, unknown>) => ({ next: oauthReturnPath(s['next']) }),
  head: () => agentHead("Autentificare", "Autentifică-te pentru a conecta un asistent AI la Restaurant Kit."),
  component: Login,
});

function Login() {
  const { next } = Route.useSearch();
  const { user, loading } = useAgentAuth();
  const [mode, setMode] = useState<"login" | "signup" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => { if (!loading && user) window.location.assign(next); }, [user, loading, next]);

  async function submit() {
    if (pending.current) return;
    pending.current = true; setBusy(true); setError(""); setNotice("");
    try {
      if (mode === "forgot") {
        const result = await supabase.auth.resetPasswordForEmail(email, { redirectTo: new URL("/reset-password", window.location.origin).href });
        if (result.error) throw result.error;
        setNotice("Dacă adresa are un cont, vei primi un link pentru resetarea parolei.");
      } else if (mode === "signup") {
        const result = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: new URL(next, window.location.origin).href } });
        if (result.error) throw result.error;
        if (result.data.session) window.location.assign(next);
        else setNotice("Verifică emailul și confirmă contul pentru a continua conectarea.");
      } else {
        const result = await supabase.auth.signInWithPassword({ email, password });
        if (result.error) throw result.error;
        window.location.assign(next);
      }
    } catch { setError("Autentificarea nu a reușit. Verifică datele sau încearcă din nou."); }
    finally { pending.current = false; setBusy(false); }
  }

  async function social() {
    if (pending.current) return;
    pending.current = true; setBusy(true); setError("");
    try {
      const callback = new URL("/auth/callback", window.location.origin);
      callback.searchParams.set("next", next);
      const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: callback.href });
      if (result.error) throw result.error;
      if (!result.redirected) window.location.assign(next);
    } catch { setError("Conectarea cu Google nu a reușit. Încearcă din nou sau folosește emailul."); }
    finally { pending.current = false; setBusy(false); }
  }

  return <AuthShell>
    <h1 className="text-3xl font-bold">{mode === "signup" ? "Creează un cont" : mode === "forgot" ? "Resetează parola" : "Intră în cont"}</h1>
    {loading ? <p role="status">Se verifică autentificarea…</p> : <>
      {mode !== "forgot" && <Button variant="outline" className="w-full" disabled={busy} onClick={social}>Continuă cu Google</Button>}
      <form className="space-y-5" onSubmit={e => { e.preventDefault(); void submit(); }}>
        <label className="block space-y-2"><span>Email</span><Input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
        {mode !== "forgot" && <label className="block space-y-2"><span>Parolă</span><Input type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} minLength={mode === "signup" ? 8 : undefined} required value={password} onChange={e => setPassword(e.target.value)} /></label>}
        <Button className="w-full" disabled={busy} type="submit">{busy ? "Se procesează…" : mode === "signup" ? "Creează contul" : mode === "forgot" ? "Trimite linkul" : "Autentifică-te"}</Button>
      </form>
      {error && <p role="alert" className="text-destructive">{error}</p>}
      {notice && <p role="status">{notice}</p>}
      <div className="flex flex-wrap gap-2">
        <Button variant="link" disabled={busy} onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); setNotice(""); }}>{mode === "login" ? "Nu ai cont? Înregistrează-te" : "Ai cont? Autentifică-te"}</Button>
        {mode === "login" && <Button variant="link" disabled={busy} onClick={() => { setMode("forgot"); setError(""); setNotice(""); }}>Ai uitat parola?</Button>}
      </div>
    </>}
  </AuthShell>;
}